// Outbox stores. MemoryEventStore (tests, local) and D1EventStore (migration 0032) share one contract; the parity test runs both.
// Every read that serves a customer carries account_id in its WHERE clause (tenant isolation); listAfter is the internal consumer cursor
// (delivery, notifier and SIEM pumps) and is never exposed on a route.
import type { D1Like } from "../enterprise/store_d1.ts";
import { API_VERSION, EVENT_TYPES, MAX_DATA_BYTES, type EventRow, type EventType, type NewEvent } from "./types.ts";

export interface ListOpts { type?: string; domainId?: string }
export interface EventStore {
  /** INSERT OR IGNORE on the deterministic id. true = a new row was written, false = already there (a replay). */
  append(e: NewEvent): Promise<boolean>;
  byId(id: string): Promise<EventRow | undefined>;
  /** Customer-facing pull: one account, `seq > afterSeq`, ascending. */
  list(accountId: string, afterSeq: number, limit: number, o?: ListOpts): Promise<EventRow[]>;
  /** Consumer cursor across all accounts: `seq > afterSeq`, ascending. */
  listAfter(afterSeq: number, limit: number): Promise<EventRow[]>;
  cursor(domainId: string): Promise<number | undefined>;
  setCursor(domainId: string, accountId: string, emittedAt: number): Promise<void>;
  /** Delete rows older than `before` in a bounded batch; returns how many went. */
  prune(before: number, limit: number): Promise<number>;
  /** Erase an account's events and cursors (DSR / account deletion). */
  eraseAccount(accountId: string): Promise<number>;
}
const clampLimit = (n: number) => Math.max(1, Math.min(500, Math.floor(n) || 1));

// ---- redaction and size cap: applied by BOTH stores through prepare(), so a store can never hold a token ----
const SECRET_RX = /\b(?:tk_[0-9a-f]{8,}|whsec_[A-Za-z0-9+/=_-]{8,}|tsl1\.[A-Za-z0-9._-]+|sk_(?:live|test)_[A-Za-z0-9]+|rk_(?:live|test)_[A-Za-z0-9]+|ss_[0-9a-f]{16,}|ll_[0-9a-f]{16,})/g;
export function redact<T>(v: T): T {
  if (typeof v === "string") return v.replace(SECRET_RX, "[redacted]") as unknown as T;
  if (Array.isArray(v)) return v.map(redact) as unknown as T;
  if (v && typeof v === "object") { const o: Record<string, unknown> = {}; for (const [k, x] of Object.entries(v)) o[k] = redact(x); return o as T; }
  return v;
}
export function prepare(e: NewEvent): NewEvent {
  if (!(EVENT_TYPES as readonly string[]).includes(e.type)) throw new Error("event_type_not_in_catalogue:" + e.type);
  let data = redact(e.data);
  if (new TextEncoder().encode(JSON.stringify(data)).length > MAX_DATA_BYTES) data = { truncated: true, note: "payload too large; fetch the resource by id" };
  return { ...e, data };
}

export class MemoryEventStore implements EventStore {
  rows: EventRow[] = []; cursors = new Map<string, { accountId: string; emittedAt: number }>(); private n = 0;
  async append(e0: NewEvent) { const e = prepare(e0); if (this.rows.some((r) => r.id === e.id)) return false; this.rows.push({ ...structuredClone(e), seq: ++this.n, apiVersion: API_VERSION }); return true; }
  async byId(id: string) { const r = this.rows.find((x) => x.id === id); return r && structuredClone(r); }
  async list(accountId: string, afterSeq: number, limit: number, o: ListOpts = {}) {
    return this.rows.filter((r) => r.accountId === accountId && r.seq > afterSeq && (!o.type || r.type === o.type) && (!o.domainId || r.domainId === o.domainId)).slice(0, clampLimit(limit)).map((r) => structuredClone(r));
  }
  async listAfter(afterSeq: number, limit: number) { return this.rows.filter((r) => r.seq > afterSeq).slice(0, clampLimit(limit)).map((r) => structuredClone(r)); }
  async cursor(domainId: string) { return this.cursors.get(domainId)?.emittedAt; }
  async setCursor(domainId: string, accountId: string, emittedAt: number) { const c = this.cursors.get(domainId); if (c && c.accountId !== accountId) return; this.cursors.set(domainId, { accountId, emittedAt }); }
  async prune(before: number, limit: number) { const gone = this.rows.filter((r) => r.occurredAt < before).slice(0, Math.max(0, limit)); const ids = new Set(gone.map((r) => r.id)); this.rows = this.rows.filter((r) => !ids.has(r.id)); return gone.length; }
  async eraseAccount(accountId: string) { const n = this.rows.filter((r) => r.accountId === accountId).length; this.rows = this.rows.filter((r) => r.accountId !== accountId); for (const [k, c] of this.cursors) if (c.accountId === accountId) this.cursors.delete(k); return n; }
}

type Row = { seq: number; id: string; account_id: string; tenant_id: string | null; domain_id: string | null; domain: string | null; type: string; api_version: string; occurred_at: number; data_json: string };
const fromRow = (r: Row): EventRow => ({ seq: Number(r.seq), id: r.id, accountId: r.account_id, ...(r.tenant_id ? { tenantId: r.tenant_id } : {}), ...(r.domain_id ? { domainId: r.domain_id } : {}), ...(r.domain ? { domain: r.domain } : {}), type: r.type as EventType, apiVersion: r.api_version, occurredAt: Number(r.occurred_at), data: JSON.parse(r.data_json) });
export class D1EventStore implements EventStore {
  db: D1Like; constructor(db: D1Like) { this.db = db; }
  async append(e0: NewEvent) {
    const e = prepare(e0);
    const r = await this.db.prepare("INSERT OR IGNORE INTO event_log (id, account_id, tenant_id, domain_id, domain, type, api_version, occurred_at, data_json) VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(e.id, e.accountId, e.tenantId ?? null, e.domainId ?? null, e.domain ?? null, e.type, API_VERSION, e.occurredAt, JSON.stringify(e.data)).run();
    return (r.meta.changes ?? 0) > 0;
  }
  async byId(id: string) { const r = await this.db.prepare("SELECT * FROM event_log WHERE id = ?").bind(id).first<Row>(); return r ? fromRow(r) : undefined; }
  async list(accountId: string, afterSeq: number, limit: number, o: ListOpts = {}) {
    const w = ["account_id = ?", "seq > ?"], p: unknown[] = [accountId, afterSeq];
    if (o.type) { w.push("type = ?"); p.push(o.type); }
    if (o.domainId) { w.push("domain_id = ?"); p.push(o.domainId); }
    const { results } = await this.db.prepare(`SELECT * FROM event_log WHERE ${w.join(" AND ")} ORDER BY seq ASC LIMIT ?`).bind(...p, clampLimit(limit)).all<Row>();
    return results.map(fromRow);
  }
  async listAfter(afterSeq: number, limit: number) { const { results } = await this.db.prepare("SELECT * FROM event_log WHERE seq > ? ORDER BY seq ASC LIMIT ?").bind(afterSeq, clampLimit(limit)).all<Row>(); return results.map(fromRow); }
  async cursor(domainId: string) { const r = await this.db.prepare("SELECT emitted_at FROM domain_emit_cursor WHERE domain_id = ?").bind(domainId).first<{ emitted_at: number }>(); return r ? Number(r.emitted_at) : undefined; }
  async setCursor(domainId: string, accountId: string, emittedAt: number) {
    await this.db.prepare("INSERT INTO domain_emit_cursor (domain_id, account_id, emitted_at) VALUES (?,?,?) ON CONFLICT(domain_id) DO UPDATE SET emitted_at = excluded.emitted_at WHERE domain_emit_cursor.account_id = excluded.account_id").bind(domainId, accountId, emittedAt).run();
  }
  async prune(before: number, limit: number) { const r = await this.db.prepare("DELETE FROM event_log WHERE seq IN (SELECT seq FROM event_log WHERE occurred_at < ? ORDER BY seq ASC LIMIT ?)").bind(before, Math.max(0, Math.floor(limit))).run(); return r.meta.changes ?? 0; }
  async eraseAccount(accountId: string) { const r = await this.db.prepare("DELETE FROM event_log WHERE account_id = ?").bind(accountId).run(); await this.db.prepare("DELETE FROM domain_emit_cursor WHERE account_id = ?").bind(accountId).run(); return r.meta.changes ?? 0; }
}
