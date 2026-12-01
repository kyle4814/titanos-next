// D1 persistence for the DNS connector (migration 0031). Every read is scoped by account_id in the WHERE, so one account never reaches another's rows.
import type { D1Like } from "../env.ts";
import type { Rule } from "./consent.ts";

export type ConnStatus = "active" | "invalid" | "deleted";
export interface Conn { id: string; accountId: string; provider: "cloudflare"; tokenSealed: string; status: ConnStatus; verifiedAt?: number; createdAt: number }
export interface ConsentRow { id: string; accountId: string; domainId: string; connectionId: string; allowed: Rule[]; consentSha256: string; grantedAt: number; expiresAt: number; revokedAt?: number }
export type ChangeResult = "applied" | "rolled_back" | "failed" | "reverted";
export interface ChangeRow { id: string; accountId: string; domainId: string; connectionId: string; consentId: string; check: string; planHash: string; before: unknown; after: unknown; appliedAt: number; revertedAt?: number; result: ChangeResult }

const n = (v: unknown) => (v === null || v === undefined ? undefined : Number(v));
const conn = (r: any): Conn => ({ id: r.id, accountId: r.account_id, provider: r.provider, tokenSealed: r.token_sealed, status: r.status, verifiedAt: n(r.verified_at), createdAt: Number(r.created_at) });
const consent = (r: any): ConsentRow => ({ id: r.id, accountId: r.account_id, domainId: r.domain_id, connectionId: r.connection_id, allowed: JSON.parse(r.allowed), consentSha256: r.consent_sha256, grantedAt: Number(r.granted_at), expiresAt: Number(r.expires_at), revokedAt: n(r.revoked_at) });
const change = (r: any): ChangeRow => ({ id: r.id, accountId: r.account_id, domainId: r.domain_id, connectionId: r.connection_id, consentId: r.consent_id, check: r.check_code, planHash: r.plan_hash, before: JSON.parse(r.before_json), after: JSON.parse(r.after_json), appliedAt: Number(r.applied_at), revertedAt: n(r.reverted_at), result: r.result });

export class DnsStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async putConn(c: Conn) {
    await this.db.prepare("INSERT INTO dns_connection (id, account_id, provider, token_sealed, status, verified_at, created_at) VALUES (?,?,?,?,?,?,?)").bind(c.id, c.accountId, c.provider, c.tokenSealed, c.status, c.verifiedAt ?? null, c.createdAt).run();
  }
  async conn(accountId: string, id: string): Promise<Conn | undefined> {
    const r = await this.db.prepare("SELECT * FROM dns_connection WHERE id = ? AND account_id = ?").bind(id, accountId).first(); return r ? conn(r) : undefined;
  }
  async conns(accountId: string): Promise<Conn[]> {
    return ((await this.db.prepare("SELECT * FROM dns_connection WHERE account_id = ? AND status != 'deleted' ORDER BY created_at").bind(accountId).all()).results as any[]).map(conn);
  }
  async countConns(accountId: string): Promise<number> {
    const r = await this.db.prepare("SELECT COUNT(*) AS c FROM dns_connection WHERE account_id = ? AND status != 'deleted'").bind(accountId).first<{ c: number }>(); return Number(r?.c ?? 0);
  }
  async setConnStatus(accountId: string, id: string, status: ConnStatus) {
    await this.db.prepare("UPDATE dns_connection SET status = ? WHERE id = ? AND account_id = ?").bind(status, id, accountId).run();
  }
  /** Erases the sealed token and marks the connection deleted. The row stays so the change log keeps its reference. */
  async purgeConn(accountId: string, id: string) {
    await this.db.prepare("UPDATE dns_connection SET token_sealed = '', status = 'deleted' WHERE id = ? AND account_id = ?").bind(id, accountId).run();
  }
  async putConsent(c: ConsentRow) {
    await this.db.prepare("INSERT INTO dns_consent (id, account_id, domain_id, connection_id, allowed, consent_sha256, granted_at, expires_at, revoked_at) VALUES (?,?,?,?,?,?,?,?,NULL)").bind(c.id, c.accountId, c.domainId, c.connectionId, JSON.stringify(c.allowed), c.consentSha256, c.grantedAt, c.expiresAt).run();
  }
  async latestConsent(accountId: string, domainId: string): Promise<ConsentRow | undefined> {
    const r = await this.db.prepare("SELECT * FROM dns_consent WHERE account_id = ? AND domain_id = ? ORDER BY granted_at DESC, rowid DESC LIMIT 1").bind(accountId, domainId).first(); return r ? consent(r) : undefined;
  }
  async revokeConsents(accountId: string, at: number, where: { domainId?: string; connectionId?: string }) {
    const q = ["UPDATE dns_consent SET revoked_at = ? WHERE account_id = ? AND revoked_at IS NULL"]; const a: unknown[] = [at, accountId];
    if (where.domainId) { q.push("AND domain_id = ?"); a.push(where.domainId); }
    if (where.connectionId) { q.push("AND connection_id = ?"); a.push(where.connectionId); }
    await this.db.prepare(q.join(" ")).bind(...a).run();
  }
  async putChange(c: ChangeRow) {
    await this.db.prepare("INSERT INTO dns_change_log (id, account_id, domain_id, connection_id, consent_id, check_code, plan_hash, before_json, after_json, applied_at, reverted_at, result) VALUES (?,?,?,?,?,?,?,?,?,?,NULL,?)").bind(c.id, c.accountId, c.domainId, c.connectionId, c.consentId, c.check, c.planHash, JSON.stringify(c.before), JSON.stringify(c.after), c.appliedAt, c.result).run();
  }
  async change(accountId: string, domainId: string, id: string): Promise<ChangeRow | undefined> {
    const r = await this.db.prepare("SELECT * FROM dns_change_log WHERE id = ? AND account_id = ? AND domain_id = ?").bind(id, accountId, domainId).first(); return r ? change(r) : undefined;
  }
  async changes(accountId: string, domainId: string): Promise<ChangeRow[]> {
    return ((await this.db.prepare("SELECT * FROM dns_change_log WHERE account_id = ? AND domain_id = ? ORDER BY applied_at DESC, rowid DESC LIMIT 100").bind(accountId, domainId).all()).results as any[]).map(change);
  }
  async lastAppliedAt(accountId: string, domainId: string): Promise<number | undefined> {
    const r = await this.db.prepare("SELECT MAX(applied_at) AS t FROM dns_change_log WHERE account_id = ? AND domain_id = ?").bind(accountId, domainId).first<{ t: number | null }>(); return n(r?.t);
  }
  /** Compare-and-set revert: true only for the one caller that flips an applied change to reverted. */
  async markReverted(accountId: string, id: string, at: number): Promise<boolean> {
    const r = (await this.db.prepare("UPDATE dns_change_log SET reverted_at = ?, result = 'reverted' WHERE id = ? AND account_id = ? AND result = 'applied' AND reverted_at IS NULL").bind(at, id, accountId).run()) as { meta?: { changes?: number } };
    return (r.meta?.changes ?? 0) > 0;
  }
}
