// D1 access for webhook endpoints, deliveries and attempts. EVERY statement carries account_id (or is keyed by a row whose id is random and
// was loaded under an account_id filter first), so one account can never read or touch another's rows. No secret leaves here unsealed.
import type { D1Like } from "../env.ts";

export type WebhookEndpointStatus = "active" | "paused" | "disabled";
export type DeliveryState = "pending" | "inflight" | "success" | "dead";
export type DeliveryTargetKind = "webhook" | "notifier" | "psa";

export interface EndpointRow {
  id: string; accountId: string; tenantId: string | null; url: string; description: string; eventTypes: string[]; domainFilter: string[];
  secretSealed: string; prevSecretSealed: string | null; prevExpiresAt: number | null; status: WebhookEndpointStatus; disabledReason: string | null;
  firstFailAt: number | null; lastSuccessAt: number | null; apiVersion: string; createdAt: number; updatedAt: number;
}
export interface DeliveryRow {
  id: string; accountId: string; targetKind: DeliveryTargetKind; targetId: string; eventId: string; eventType: string; eventSeq: number | null;
  payloadJson: string; thin: boolean; state: DeliveryState; attempt: number; nextAttemptAt: number; leaseUntil: number | null;
  lastStatus: number | null; lastError: string | null; replayOf: string | null; createdAt: number; deliveredAt: number | null;
}
export interface AttemptRow { deliveryId: string; n: number; at: number; status: number | null; durationMs: number; error: string | null; snippet: string }

const arr = (s: unknown): string[] => { try { const v = JSON.parse(String(s)); return Array.isArray(v) ? v.map(String) : []; } catch { return []; } };
const num = (v: unknown): number | null => (v === null || v === undefined ? null : Number(v));
const ep = (r: any): EndpointRow => ({
  id: r.id, accountId: r.account_id, tenantId: r.tenant_id ?? null, url: r.url, description: r.description ?? "", eventTypes: arr(r.event_types), domainFilter: arr(r.domain_filter),
  secretSealed: r.secret_sealed, prevSecretSealed: r.prev_secret_sealed ?? null, prevExpiresAt: num(r.prev_expires_at), status: r.status, disabledReason: r.disabled_reason ?? null,
  firstFailAt: num(r.first_fail_at), lastSuccessAt: num(r.last_success_at), apiVersion: r.api_version, createdAt: Number(r.created_at), updatedAt: Number(r.updated_at),
});
const dl = (r: any): DeliveryRow => ({
  id: r.id, accountId: r.account_id, targetKind: r.target_kind, targetId: r.target_id, eventId: r.event_id, eventType: r.event_type, eventSeq: num(r.event_seq),
  payloadJson: r.payload_json, thin: !!r.thin, state: r.state, attempt: Number(r.attempt), nextAttemptAt: Number(r.next_attempt_at), leaseUntil: num(r.lease_until),
  lastStatus: num(r.last_status), lastError: r.last_error ?? null, replayOf: r.replay_of ?? null, createdAt: Number(r.created_at), deliveredAt: num(r.delivered_at),
});
const changes = (r: unknown): number => Number((r as { meta?: { changes?: number } } | undefined)?.meta?.changes ?? 0);

export class WebhookStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }

  // ---- endpoints
  async insertEndpoint(e: EndpointRow): Promise<void> {
    await this.db.prepare("INSERT INTO webhook_endpoint (id, account_id, tenant_id, url, description, event_types, domain_filter, secret_sealed, prev_secret_sealed, prev_expires_at, status, disabled_reason, first_fail_at, last_success_at, api_version, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(e.id, e.accountId, e.tenantId, e.url, e.description, JSON.stringify(e.eventTypes), JSON.stringify(e.domainFilter), e.secretSealed, e.prevSecretSealed, e.prevExpiresAt, e.status, e.disabledReason, e.firstFailAt, e.lastSuccessAt, e.apiVersion, e.createdAt, e.updatedAt).run();
  }
  async endpoint(accountId: string, id: string): Promise<EndpointRow | null> {
    const r = await this.db.prepare("SELECT * FROM webhook_endpoint WHERE account_id = ? AND id = ?").bind(accountId, id).first();
    return r ? ep(r) : null;
  }
  async endpoints(accountId: string): Promise<EndpointRow[]> {
    return (await this.db.prepare("SELECT * FROM webhook_endpoint WHERE account_id = ? ORDER BY created_at, id").bind(accountId).all<any>()).results.map(ep);
  }
  async activeEndpoints(accountId: string): Promise<EndpointRow[]> {
    return (await this.db.prepare("SELECT * FROM webhook_endpoint WHERE account_id = ? AND status = 'active' ORDER BY created_at, id").bind(accountId).all<any>()).results.map(ep);
  }
  async countEndpoints(accountId: string): Promise<number> {
    return Number((await this.db.prepare("SELECT COUNT(*) AS n FROM webhook_endpoint WHERE account_id = ?").bind(accountId).first<{ n: number }>())?.n ?? 0);
  }
  async updateEndpoint(accountId: string, id: string, p: Partial<Pick<EndpointRow, "url" | "description" | "eventTypes" | "domainFilter" | "status" | "disabledReason" | "firstFailAt" | "lastSuccessAt" | "secretSealed" | "prevSecretSealed" | "prevExpiresAt">>, now: number): Promise<boolean> {
    const sets: string[] = ["updated_at = ?"]; const vals: unknown[] = [now];
    const col: Record<string, string> = { url: "url", description: "description", status: "status", disabledReason: "disabled_reason", firstFailAt: "first_fail_at", lastSuccessAt: "last_success_at", secretSealed: "secret_sealed", prevSecretSealed: "prev_secret_sealed", prevExpiresAt: "prev_expires_at" };
    for (const [k, v] of Object.entries(p)) {
      if (k === "eventTypes") { sets.push("event_types = ?"); vals.push(JSON.stringify(v)); }
      else if (k === "domainFilter") { sets.push("domain_filter = ?"); vals.push(JSON.stringify(v)); }
      else if (col[k]) { sets.push(`${col[k]} = ?`); vals.push(v ?? null); }
    }
    return changes(await this.db.prepare(`UPDATE webhook_endpoint SET ${sets.join(", ")} WHERE account_id = ? AND id = ?`).bind(...vals, accountId, id).run()) === 1;
  }
  async deleteEndpoint(accountId: string, id: string): Promise<boolean> {
    await this.db.prepare("DELETE FROM delivery_attempt WHERE account_id = ? AND delivery_id IN (SELECT id FROM outbound_delivery WHERE account_id = ? AND target_kind = 'webhook' AND target_id = ?)").bind(accountId, accountId, id).run();
    await this.db.prepare("DELETE FROM outbound_delivery WHERE account_id = ? AND target_kind = 'webhook' AND target_id = ?").bind(accountId, id).run();
    return changes(await this.db.prepare("DELETE FROM webhook_endpoint WHERE account_id = ? AND id = ?").bind(accountId, id).run()) === 1;
  }
  async activeEndpointIds(): Promise<{ id: string; accountId: string }[]> {
    return (await this.db.prepare("SELECT id, account_id FROM webhook_endpoint WHERE status = 'active' AND first_fail_at IS NOT NULL").all<any>()).results.map((r) => ({ id: r.id, accountId: r.account_id }));
  }

  // ---- deliveries
  insertDeliveryStmt(d: DeliveryRow, ignoreDup = false) {
    return this.db.prepare(`INSERT ${ignoreDup ? "OR IGNORE " : ""}INTO outbound_delivery (id, account_id, target_kind, target_id, event_id, event_type, event_seq, payload_json, thin, state, attempt, next_attempt_at, lease_until, last_status, last_error, replay_of, created_at, delivered_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(d.id, d.accountId, d.targetKind, d.targetId, d.eventId, d.eventType, d.eventSeq, d.payloadJson, d.thin ? 1 : 0, d.state, d.attempt, d.nextAttemptAt, d.leaseUntil, d.lastStatus, d.lastError, d.replayOf, d.createdAt, d.deliveredAt);
  }
  // D1 batch is one implicit transaction. Without it (a test double) the statements run in order.
  async insertDeliveries(rows: DeliveryRow[], ignoreDup = false): Promise<void> {
    if (rows.length === 0) return;
    const stmts = rows.map((r) => this.insertDeliveryStmt(r, ignoreDup));
    if (this.db.batch) await this.db.batch(stmts); else for (const s of stmts) await s.run();
  }
  async existingIds(accountId: string, ids: string[]): Promise<string[]> {
    if (ids.length === 0) return [];
    return (await this.db.prepare(`SELECT id FROM outbound_delivery WHERE account_id = ? AND id IN (${ids.map(() => "?").join(",")})`).bind(accountId, ...ids).all<{ id: string }>()).results.map((r) => r.id);
  }
  async delivery(accountId: string, id: string): Promise<DeliveryRow | null> {
    const r = await this.db.prepare("SELECT * FROM outbound_delivery WHERE account_id = ? AND id = ?").bind(accountId, id).first();
    return r ? dl(r) : null;
  }
  async deliveriesFor(accountId: string, targetId: string, limit: number, before?: { createdAt: number; id: string }, state?: DeliveryState): Promise<DeliveryRow[]> {
    const where = ["account_id = ?", "target_id = ?"]; const vals: unknown[] = [accountId, targetId];
    if (state) { where.push("state = ?"); vals.push(state); }
    if (before) { where.push("(created_at < ? OR (created_at = ? AND id < ?))"); vals.push(before.createdAt, before.createdAt, before.id); }
    return (await this.db.prepare(`SELECT * FROM outbound_delivery WHERE ${where.join(" AND ")} ORDER BY created_at DESC, id DESC LIMIT ?`).bind(...vals, limit).all<any>()).results.map(dl);
  }
  async deliveriesInRange(accountId: string, targetId: string, from: number, to: number, state: DeliveryState | undefined, limit: number): Promise<DeliveryRow[]> {
    const where = ["account_id = ?", "target_id = ?", "created_at >= ?", "created_at <= ?"]; const vals: unknown[] = [accountId, targetId, from, to];
    if (state) { where.push("state = ?"); vals.push(state); }
    return (await this.db.prepare(`SELECT * FROM outbound_delivery WHERE ${where.join(" AND ")} ORDER BY created_at, id LIMIT ?`).bind(...vals, limit).all<any>()).results.map(dl);
  }
  // Claim: pending and due, or inflight with an expired lease. One winner: the UPDATE only matches while the row is still claimable.
  async claim(accountId: string, id: string, now: number, leaseMs: number): Promise<boolean> {
    return changes(await this.db.prepare("UPDATE outbound_delivery SET state = 'inflight', lease_until = ? WHERE account_id = ? AND id = ? AND ((state = 'pending' AND next_attempt_at <= ?) OR (state = 'inflight' AND lease_until IS NOT NULL AND lease_until < ?))").bind(now + leaseMs, accountId, id, now, now).run()) === 1;
  }
  async finishAttempt(accountId: string, id: string, p: { state: DeliveryState; attempt: number; nextAttemptAt: number; status: number | null; error: string | null; deliveredAt: number | null }): Promise<void> {
    await this.db.prepare("UPDATE outbound_delivery SET state = ?, attempt = ?, next_attempt_at = ?, lease_until = NULL, last_status = ?, last_error = ?, delivered_at = ? WHERE account_id = ? AND id = ?")
      .bind(p.state, p.attempt, p.nextAttemptAt, p.status, p.error, p.deliveredAt, accountId, id).run();
  }
  async setState(accountId: string, id: string, state: DeliveryState, error: string | null): Promise<void> {
    await this.db.prepare("UPDATE outbound_delivery SET state = ?, last_error = ?, lease_until = NULL WHERE account_id = ? AND id = ?").bind(state, error, accountId, id).run();
  }
  async addAttempt(accountId: string, a: AttemptRow): Promise<void> {
    await this.db.prepare("INSERT OR REPLACE INTO delivery_attempt (delivery_id, account_id, n, at, status, duration_ms, error, snippet) VALUES (?,?,?,?,?,?,?,?)").bind(a.deliveryId, accountId, a.n, a.at, a.status, a.durationMs, a.error, a.snippet).run();
  }
  async attempts(accountId: string, deliveryId: string): Promise<AttemptRow[]> {
    return (await this.db.prepare("SELECT * FROM delivery_attempt WHERE account_id = ? AND delivery_id = ? ORDER BY n").bind(accountId, deliveryId).all<any>()).results
      .map((r) => ({ deliveryId: r.delivery_id, n: Number(r.n), at: Number(r.at), status: num(r.status), durationMs: Number(r.duration_ms), error: r.error ?? null, snippet: r.snippet ?? "" }));
  }
  // Due rows across accounts for the tick, oldest first.
  async due(now: number, limit: number): Promise<DeliveryRow[]> {
    return (await this.db.prepare("SELECT * FROM outbound_delivery WHERE target_kind = 'webhook' AND ((state = 'pending' AND next_attempt_at <= ?) OR (state = 'inflight' AND lease_until IS NOT NULL AND lease_until < ?)) ORDER BY next_attempt_at, id LIMIT ?").bind(now, now, limit).all<any>()).results.map(dl);
  }
  async deadenPending(accountId: string, targetId: string, reason: string): Promise<void> {
    await this.db.prepare("UPDATE outbound_delivery SET state = 'dead', last_error = ?, lease_until = NULL WHERE account_id = ? AND target_id = ? AND state = 'pending'").bind(reason, accountId, targetId).run();
  }
  async deadFor(accountId: string, targetId: string, limit: number): Promise<DeliveryRow[]> {
    return (await this.db.prepare("SELECT * FROM outbound_delivery WHERE account_id = ? AND target_id = ? AND state = 'dead' ORDER BY created_at LIMIT ?").bind(accountId, targetId, limit).all<any>()).results.map(dl);
  }
  async purgeOlderThan(cutoff: number): Promise<void> {
    await this.db.prepare("DELETE FROM delivery_attempt WHERE at < ?").bind(cutoff).run();
    await this.db.prepare("DELETE FROM outbound_delivery WHERE state IN ('success','dead') AND created_at < ?").bind(cutoff).run();
  }
}
