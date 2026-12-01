// PSA stores: one interface, a Memory adapter (tests, preview) and a D1 adapter over migration 0036. Every method carries account_id
// in its WHERE clause (tenant isolation rule of 0003_enterprise.sql). The sealed credentials never leave the connection row.
import type { D1Like } from "../env.ts";
import { EMPTY_MAPPING, type PsaConnection, type PsaMapping, type TicketLink, type LinkState } from "./types.ts";

export type LinkPatch = Partial<Pick<TicketLink, "ticketRef" | "lastKnownState" | "lastEventId" | "updatedAt">>;
export type ConnPatch = Partial<Pick<PsaConnection, "mapping" | "status" | "lastOkAt" | "lastError" | "name" | "baseUrl" | "configSealed" | "updatedAt">>;
export interface PsaStore {
  listConnections(accountId: string): Promise<PsaConnection[]>;
  getConnection(accountId: string, id: string): Promise<PsaConnection | null>;
  putConnection(c: PsaConnection): Promise<void>;
  updateConnection(accountId: string, id: string, p: ConnPatch): Promise<boolean>;
  deleteConnection(accountId: string, id: string): Promise<boolean>;
  getLink(accountId: string, connectionId: string, findingId: string): Promise<TicketLink | null>;
  claimLink(l: TicketLink): Promise<boolean>;                                                  // INSERT OR IGNORE: true when this call created the row
  casLink(accountId: string, connectionId: string, findingId: string, expectUpdatedAt: number, p: LinkPatch): Promise<boolean>;
  listLinks(accountId: string, limit: number): Promise<TicketLink[]>;
}
const parseMapping = (s: string): PsaMapping => { try { const j = JSON.parse(s); return { ...EMPTY_MAPPING, ...(j && typeof j === "object" ? j : {}) }; } catch { return { ...EMPTY_MAPPING }; } };

export class MemoryPsaStore implements PsaStore {
  conns = new Map<string, PsaConnection>(); links = new Map<string, TicketLink>();
  private k = (c: string, f: string) => `${c}\u0000${f}`;
  async listConnections(a: string) { return [...this.conns.values()].filter((c) => c.accountId === a).sort((x, y) => x.createdAt - y.createdAt).map((c) => structuredClone(c)); }
  async getConnection(a: string, id: string) { const c = this.conns.get(id); return c && c.accountId === a ? structuredClone(c) : null; }
  async putConnection(c: PsaConnection) { this.conns.set(c.id, structuredClone(c)); }
  async updateConnection(a: string, id: string, p: ConnPatch) { const c = this.conns.get(id); if (!c || c.accountId !== a) return false; Object.assign(c, structuredClone(p)); return true; }
  async deleteConnection(a: string, id: string) {
    const c = this.conns.get(id); if (!c || c.accountId !== a) return false;
    this.conns.delete(id); for (const [k, l] of this.links) if (l.connectionId === id) this.links.delete(k); return true;
  }
  async getLink(a: string, c: string, f: string) { const l = this.links.get(this.k(c, f)); return l && l.accountId === a ? structuredClone(l) : null; }
  async claimLink(l: TicketLink) { const key = this.k(l.connectionId, l.findingId); if (this.links.has(key)) return false; this.links.set(key, structuredClone(l)); return true; }
  async casLink(a: string, c: string, f: string, exp: number, p: LinkPatch) { const l = this.links.get(this.k(c, f)); if (!l || l.accountId !== a || l.updatedAt !== exp) return false; Object.assign(l, p); return true; }
  async listLinks(a: string, limit: number) { return [...this.links.values()].filter((l) => l.accountId === a).sort((x, y) => y.updatedAt - x.updatedAt).slice(0, limit).map((l) => structuredClone(l)); }
}

const connRow = (r: any): PsaConnection => ({ id: r.id, accountId: r.account_id, tenantId: r.tenant_id ?? null, kind: r.kind, name: r.name, baseUrl: r.base_url, configSealed: r.config_sealed, mapping: parseMapping(r.mapping_json), status: r.status, lastOkAt: r.last_ok_at ?? null, lastError: r.last_error ?? null, createdAt: Number(r.created_at), updatedAt: Number(r.updated_at) });
const linkRow = (r: any): TicketLink => ({ connectionId: r.connection_id, accountId: r.account_id, findingId: r.finding_id, domain: r.domain, ticketRef: r.ticket_ref ?? null, lastKnownState: r.last_known_state as LinkState, lastEventId: r.last_event_id ?? null, createdAt: Number(r.created_at), updatedAt: Number(r.updated_at) });
const changes = (r: unknown) => Number((r as { meta?: { changes?: number } })?.meta?.changes ?? 0);

export class D1PsaStore implements PsaStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async listConnections(a: string) { return (await this.db.prepare("SELECT * FROM psa_connection WHERE account_id = ? ORDER BY created_at").bind(a).all<any>()).results.map(connRow); }
  async getConnection(a: string, id: string) { const r = await this.db.prepare("SELECT * FROM psa_connection WHERE account_id = ? AND id = ?").bind(a, id).first<any>(); return r ? connRow(r) : null; }
  async putConnection(c: PsaConnection) {
    await this.db.prepare("INSERT INTO psa_connection (id, account_id, tenant_id, kind, name, base_url, config_sealed, mapping_json, status, last_ok_at, last_error, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(c.id, c.accountId, c.tenantId, c.kind, c.name, c.baseUrl, c.configSealed, JSON.stringify(c.mapping), c.status, c.lastOkAt, c.lastError, c.createdAt, c.updatedAt).run();
  }
  async updateConnection(a: string, id: string, p: ConnPatch) {
    const cols: string[] = [], vals: unknown[] = [];
    const set = (c: string, v: unknown) => { cols.push(`${c} = ?`); vals.push(v); };
    if (p.mapping !== undefined) set("mapping_json", JSON.stringify(p.mapping));
    if (p.status !== undefined) set("status", p.status);
    if (p.lastOkAt !== undefined) set("last_ok_at", p.lastOkAt);
    if (p.lastError !== undefined) set("last_error", p.lastError);
    if (p.name !== undefined) set("name", p.name);
    if (p.baseUrl !== undefined) set("base_url", p.baseUrl);
    if (p.configSealed !== undefined) set("config_sealed", p.configSealed);
    if (p.updatedAt !== undefined) set("updated_at", p.updatedAt);
    if (!cols.length) return !!(await this.getConnection(a, id));
    return changes(await this.db.prepare(`UPDATE psa_connection SET ${cols.join(", ")} WHERE account_id = ? AND id = ?`).bind(...vals, a, id).run()) > 0;
  }
  async deleteConnection(a: string, id: string) {
    const r = await this.db.prepare("DELETE FROM psa_connection WHERE account_id = ? AND id = ?").bind(a, id).run();
    if (changes(r) > 0) { await this.db.prepare("DELETE FROM psa_ticket_link WHERE account_id = ? AND connection_id = ?").bind(a, id).run(); return true; }
    return false;
  }
  async getLink(a: string, c: string, f: string) { const r = await this.db.prepare("SELECT * FROM psa_ticket_link WHERE account_id = ? AND connection_id = ? AND finding_id = ?").bind(a, c, f).first<any>(); return r ? linkRow(r) : null; }
  async claimLink(l: TicketLink) {
    const r = await this.db.prepare("INSERT OR IGNORE INTO psa_ticket_link (connection_id, account_id, finding_id, domain, ticket_ref, last_known_state, last_event_id, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(l.connectionId, l.accountId, l.findingId, l.domain, l.ticketRef, l.lastKnownState, l.lastEventId, l.createdAt, l.updatedAt).run();
    return changes(r) > 0;
  }
  async casLink(a: string, c: string, f: string, exp: number, p: LinkPatch) {
    const cols: string[] = [], vals: unknown[] = [];
    if (p.ticketRef !== undefined) { cols.push("ticket_ref = ?"); vals.push(p.ticketRef); }
    if (p.lastKnownState !== undefined) { cols.push("last_known_state = ?"); vals.push(p.lastKnownState); }
    if (p.lastEventId !== undefined) { cols.push("last_event_id = ?"); vals.push(p.lastEventId); }
    if (p.updatedAt !== undefined) { cols.push("updated_at = ?"); vals.push(p.updatedAt); }
    if (!cols.length) return false;
    return changes(await this.db.prepare(`UPDATE psa_ticket_link SET ${cols.join(", ")} WHERE account_id = ? AND connection_id = ? AND finding_id = ? AND updated_at = ?`).bind(...vals, a, c, f, exp).run()) > 0;
  }
  async listLinks(a: string, limit: number) { return (await this.db.prepare("SELECT * FROM psa_ticket_link WHERE account_id = ? ORDER BY updated_at DESC LIMIT ?").bind(a, limit).all<any>()).results.map(linkRow); }
}
