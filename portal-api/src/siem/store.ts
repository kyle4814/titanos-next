// SiemStore: a Memory adapter (tests, and a Worker with no D1) and a D1 adapter over migration 0031_siem.sql.
// Every query carries account_id. Compare and set on cursor_seq and lease_until makes overlapping ticks safe.
import type { D1Like } from "../env.ts";
import type { DestRow, EventReader, EventRow, SiemStore } from "./types.ts";

export class MemorySiemStore implements SiemStore {
  rows = new Map<string, DestRow>();
  async list(a: string) { return [...this.rows.values()].filter((r) => r.accountId === a).sort((x, y) => x.createdAt - y.createdAt || (x.id < y.id ? -1 : 1)).map((r) => ({ ...r })); }
  async get(a: string, id: string) { const r = this.rows.get(id); return r && r.accountId === a ? { ...r } : undefined; }
  async count(a: string) { return (await this.list(a)).length; }
  async put(r: DestRow) { this.rows.set(r.id, { ...r }); }
  async patch(a: string, id: string, f: { label?: string; status?: DestRow["status"] }) { const r = this.rows.get(id); if (!r || r.accountId !== a) return false; if (f.label !== undefined) r.label = f.label; if (f.status !== undefined) { r.status = f.status; if (f.status === "active") { r.failures = 0; r.nextAttemptAt = 0; } } return true; }
  async remove(a: string, id: string) { const r = this.rows.get(id); if (!r || r.accountId !== a) return false; return this.rows.delete(id); }
  async due(now: number, limit: number) { return [...this.rows.values()].filter((r) => r.status !== "paused" && r.nextAttemptAt <= now && r.leaseUntil <= now).sort((x, y) => x.nextAttemptAt - y.nextAttemptAt).slice(0, limit).map((r) => ({ ...r })); }
  async claim(id: string, now: number, leaseUntil: number) { const r = this.rows.get(id); if (!r || r.leaseUntil > now) return false; r.leaseUntil = leaseUntil; return true; }
  async advance(id: string, from: number, to: number, now: number) { const r = this.rows.get(id); if (!r || r.cursorSeq !== from) return false; r.cursorSeq = to; r.failures = 0; r.nextAttemptAt = 0; r.lastError = null; r.lastOkAt = now; r.status = r.status === "failing" ? "active" : r.status; return true; }
  async fail(id: string, err: string, _now: number, next: number, failures: number) { const r = this.rows.get(id); if (!r) return; r.lastError = err; r.nextAttemptAt = next; r.failures = failures; if (r.status === "active") r.status = "failing"; }
  async release(id: string) { const r = this.rows.get(id); if (r) r.leaseUntil = 0; }
}

export class MemoryEventLog implements EventReader {
  rows: EventRow[] = []; private n = 0;
  add(e: Omit<EventRow, "seq" | "api_version" | "data_json"> & { data?: unknown; api_version?: string }): EventRow {
    const row: EventRow = { seq: ++this.n, api_version: e.api_version ?? "2026-12-01", data_json: JSON.stringify(e.data ?? {}), id: e.id, account_id: e.account_id, tenant_id: e.tenant_id ?? null, domain_id: e.domain_id ?? null, domain: e.domain ?? null, type: e.type, occurred_at: e.occurred_at };
    this.rows.push(row); return row;
  }
  async after(a: string, seq: number, limit: number) { return this.rows.filter((r) => r.account_id === a && r.seq > seq).slice(0, limit).map((r) => ({ ...r })); }
  async maxSeq(a: string) { return this.rows.filter((r) => r.account_id === a).reduce((m, r) => Math.max(m, r.seq), 0); }
}

// Reads the spine's event_log (lane L01, architecture 2.3). Read-only: this lane never writes events.
export class D1EventLog implements EventReader {
  constructor(private db: D1Like) {}
  async after(a: string, seq: number, limit: number) {
    return (await this.db.prepare("SELECT seq,id,account_id,tenant_id,domain_id,domain,type,api_version,occurred_at,data_json FROM event_log WHERE account_id=? AND seq>? ORDER BY seq ASC LIMIT ?").bind(a, seq, limit).all<EventRow>()).results;
  }
  async maxSeq(a: string) { return (await this.db.prepare("SELECT COALESCE(MAX(seq),0) AS m FROM event_log WHERE account_id=?").bind(a).first<{ m: number }>())?.m ?? 0; }
}

type Raw = { id: string; account_id: string; label: string; kind: DestRow["kind"]; format: DestRow["format"]; config_sealed: string; public_json: string; cursor_seq: number; status: DestRow["status"]; failures: number; next_attempt_at: number; lease_until: number; last_ok_at: number | null; last_error: string | null; created_at: number };
const fromRaw = (r: Raw): DestRow => ({ id: r.id, accountId: r.account_id, label: r.label, kind: r.kind, format: r.format, configSealed: r.config_sealed, publicJson: r.public_json, cursorSeq: r.cursor_seq, status: r.status, failures: r.failures, nextAttemptAt: r.next_attempt_at, leaseUntil: r.lease_until, lastOkAt: r.last_ok_at, lastError: r.last_error, createdAt: r.created_at });
const COLS = "id,account_id,label,kind,format,config_sealed,public_json,cursor_seq,status,failures,next_attempt_at,lease_until,last_ok_at,last_error,created_at";
const changed = (r: unknown) => ((r as { meta?: { changes?: number } })?.meta?.changes ?? 0) > 0;

export class D1SiemStore implements SiemStore {
  constructor(private db: D1Like) {}
  async list(a: string) { return (await this.db.prepare(`SELECT ${COLS} FROM siem_destination WHERE account_id=? ORDER BY created_at ASC, id ASC`).bind(a).all<Raw>()).results.map(fromRaw); }
  async get(a: string, id: string) { const r = await this.db.prepare(`SELECT ${COLS} FROM siem_destination WHERE account_id=? AND id=?`).bind(a, id).first<Raw>(); return r ? fromRaw(r) : undefined; }
  async count(a: string) { return (await this.db.prepare("SELECT COUNT(*) AS n FROM siem_destination WHERE account_id=?").bind(a).first<{ n: number }>())?.n ?? 0; }
  async put(r: DestRow) {
    await this.db.prepare(`INSERT OR REPLACE INTO siem_destination (${COLS}) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(r.id, r.accountId, r.label, r.kind, r.format, r.configSealed, r.publicJson, r.cursorSeq, r.status, r.failures, r.nextAttemptAt, r.leaseUntil, r.lastOkAt, r.lastError, r.createdAt).run();
  }
  async patch(a: string, id: string, f: { label?: string; status?: DestRow["status"] }) {
    const sets: string[] = [], args: unknown[] = [];
    if (f.label !== undefined) { sets.push("label=?"); args.push(f.label); }
    if (f.status !== undefined) { sets.push("status=?"); args.push(f.status); if (f.status === "active") sets.push("failures=0", "next_attempt_at=0"); }
    if (!sets.length) return !!(await this.get(a, id));
    return changed(await this.db.prepare(`UPDATE siem_destination SET ${sets.join(",")} WHERE account_id=? AND id=?`).bind(...args, a, id).run());
  }
  async remove(a: string, id: string) { return changed(await this.db.prepare("DELETE FROM siem_destination WHERE account_id=? AND id=?").bind(a, id).run()); }
  async due(now: number, limit: number) { return (await this.db.prepare(`SELECT ${COLS} FROM siem_destination WHERE status<>'paused' AND next_attempt_at<=? AND lease_until<=? ORDER BY next_attempt_at ASC LIMIT ?`).bind(now, now, limit).all<Raw>()).results.map(fromRaw); }
  async claim(id: string, now: number, leaseUntil: number) { return changed(await this.db.prepare("UPDATE siem_destination SET lease_until=? WHERE id=? AND lease_until<=?").bind(leaseUntil, id, now).run()); }
  async advance(id: string, from: number, to: number, now: number) {
    return changed(await this.db.prepare("UPDATE siem_destination SET cursor_seq=?, failures=0, next_attempt_at=0, last_error=NULL, last_ok_at=?, status=CASE WHEN status='failing' THEN 'active' ELSE status END WHERE id=? AND cursor_seq=?").bind(to, now, id, from).run());
  }
  async fail(id: string, err: string, _now: number, next: number, failures: number) {
    await this.db.prepare("UPDATE siem_destination SET last_error=?, next_attempt_at=?, failures=?, status=CASE WHEN status='active' THEN 'failing' ELSE status END WHERE id=?").bind(err, next, failures, id).run();
  }
  async release(id: string) { await this.db.prepare("UPDATE siem_destination SET lease_until=0 WHERE id=?").bind(id).run(); }
}
