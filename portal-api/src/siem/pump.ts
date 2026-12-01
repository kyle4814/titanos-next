// The cursor pump (architecture 3.6): one siem_destination row = one cursor over event_log. A batch is up to 500 events or 1 MB.
// The cursor moves ONLY after a 2xx, so a failed batch is simply sent again; 413 splits the batch in half and retries.
// Delivery is at-least-once: every line carries the event id (externalId in CEF, "id" in the envelope) for the receiver to dedupe.
import type { SealKeyring } from "../enterprise/seal.ts";
import { openConfig, type AnyCfg, type GenericCfg, type SentinelCfg, type SplunkCfg } from "./dest.ts";
import { toEnvelope } from "./format.ts";
import { pushGeneric, pushSentinel, pushSplunk, type PushResult } from "./push.ts";
import { LIMITS, type DestRow, type Envelope, type EventReader, type SiemHttp, type SiemStore } from "./types.ts";
import type { HostResolver } from "./urlguard.ts";

export interface SiemDeps {
  store: SiemStore; events: EventReader; http: SiemHttp; now: () => number;
  seal: () => SealKeyring;                    // throws when INTEGRATION_SEAL_KEYS is absent: callers fail closed
  resolve?: HostResolver;                     // DoH resolver; absent = literal-host checks only (stated in the docs)
  feedRate?: Map<string, number>;             // per-key last feed hit (per isolate, best effort)
}

export const backoffMs = (failures: number): number => Math.min(LIMITS.backoffBaseMs * 2 ** Math.max(0, failures - 1), LIMITS.backoffMaxMs);

export function sendBatch(d: SiemDeps, row: DestRow, cfg: AnyCfg, batch: Envelope[]): Promise<PushResult> {
  const pd = { http: d.http, resolve: d.resolve };
  if (row.kind === "splunk_hec") return pushSplunk(pd, cfg as SplunkCfg, batch);
  if (row.kind === "sentinel") return pushSentinel(pd, cfg as SentinelCfg, batch);
  return pushGeneric(pd, cfg as GenericCfg, row.format, batch);
}

export interface PumpResult { sent: number; cursor: number; error?: string }

export async function pumpDestination(d: SiemDeps, row: DestRow): Promise<PumpResult> {
  const now = d.now();
  if (!(await d.store.claim(row.id, now, now + LIMITS.leaseMs))) return { sent: 0, cursor: row.cursorSeq, error: "leased" };
  let cursor = row.cursorSeq, sent = 0;
  try {
    let cfg: AnyCfg;
    try { cfg = await openConfig(d.seal(), row); }
    catch { await d.store.fail(row.id, "config cannot be opened (seal key missing or rotated away)", now, now + backoffMs(row.failures + 1), row.failures + 1); return { sent, cursor, error: "seal" }; }
    for (let i = 0; i < LIMITS.pushMaxBatchesPerTick; i++) {
      const rows = await d.events.after(row.accountId, cursor, LIMITS.pushBatchEvents);
      if (!rows.length) break;
      const batch: Envelope[] = []; let bytes = 0;
      for (const r of rows) { const e = toEnvelope(r); const n = JSON.stringify(e).length + 1; if (batch.length && bytes + n > LIMITS.pushBatchBytes) break; batch.push(e); bytes += n; }
      const out = await sendSplit(d, row, cfg, batch, cursor);
      sent += out.sent; cursor = out.cursor;
      if (out.error) { const f = row.failures + 1; await d.store.fail(row.id, out.error, d.now(), d.now() + backoffMs(f), f); return { sent, cursor, error: out.error }; }
      if (rows.length < LIMITS.pushBatchEvents && batch.length === rows.length) break;
    }
    if (sent === 0 && row.status === "failing") await d.store.advance(row.id, cursor, cursor, d.now());   // nothing to send but the last attempt worked: clear the failure state
    return { sent, cursor };
  } finally { await d.store.release(row.id); }
}

async function sendSplit(d: SiemDeps, row: DestRow, cfg: AnyCfg, batch: Envelope[], cursor: number): Promise<PumpResult> {
  const r = await sendBatch(d, row, cfg, batch);
  if (r.ok) {
    const to = batch[batch.length - 1].seq;
    if (!(await d.store.advance(row.id, cursor, to, d.now()))) return { sent: 0, cursor, error: "cursor moved by another worker" };
    return { sent: batch.length, cursor: to };
  }
  if (r.tooLarge && batch.length > 1) {
    const mid = Math.ceil(batch.length / 2);
    const a = await sendSplit(d, row, cfg, batch.slice(0, mid), cursor);
    if (a.error) return a;
    const b = await sendSplit(d, row, cfg, batch.slice(mid), a.cursor);
    return { sent: a.sent + b.sent, cursor: b.cursor, error: b.error };
  }
  return { sent: 0, cursor, error: r.error };
}

// The integrations tick (lane L01 calls this once a minute). Bounded: at most `limit` destinations per call.
export async function siemTick(d: SiemDeps, limit = 25): Promise<{ destinations: number; sent: number; failed: number }> {
  const due = await d.store.due(d.now(), limit);
  let sent = 0, failed = 0;
  for (const row of due) { const r = await pumpDestination(d, row); sent += r.sent; if (r.error && r.error !== "leased") failed++; }
  return { destinations: due.length, sent, failed };
}
