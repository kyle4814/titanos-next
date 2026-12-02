// Partner and MSP multi-client view: group the account's VERIFIED domains under client names it chose, with a roll-up per client.
// Everything is read from the stored scan state (the same state the owner pages use): no scan runs here, no network call, no model call.
// A label is a name only. It never changes a domain, a plan or a charge.
import { HttpError } from "./util.ts";
import type { Deps } from "./service.ts";
import type { Account } from "./store.ts";
import type { D1Like } from "./env.ts";
import { loadOrInit, questsOf, type Ctx, type DomainState } from "./owner/engine.ts";

export const CLIENT_NAME_MAX = 60;
export interface LabelRow { domainId: string; accountId: string; clientName: string; updatedAt: number }
export interface ClientStore {
  listFor(accountId: string): Promise<LabelRow[]>;
  set(row: LabelRow): Promise<void>;                     // upsert by domain id
  clear(accountId: string, domainId: string): Promise<void>;
}
export interface ClientsDeps { store: ClientStore }

type Raw = { domain_id: string; account_id: string; client_name: string; updated_at: number };
export class D1ClientStore implements ClientStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async listFor(accountId: string) {
    return (await this.db.prepare("SELECT domain_id, account_id, client_name, updated_at FROM client_labels WHERE account_id = ? ORDER BY domain_id").bind(accountId).all<Raw>()).results
      .map((r) => ({ domainId: r.domain_id, accountId: r.account_id, clientName: r.client_name, updatedAt: r.updated_at }));
  }
  // The WHERE keeps a label that belongs to another account untouched: an upsert never moves a row between accounts.
  async set(b: LabelRow) {
    await this.db.prepare("INSERT INTO client_labels (domain_id, account_id, client_name, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(domain_id) DO UPDATE SET client_name = excluded.client_name, updated_at = excluded.updated_at WHERE client_labels.account_id = excluded.account_id")
      .bind(b.domainId, b.accountId, b.clientName, b.updatedAt).run();
  }
  async clear(accountId: string, domainId: string) { await this.db.prepare("DELETE FROM client_labels WHERE domain_id = ? AND account_id = ?").bind(domainId, accountId).run(); }
}

const storeOf = (d: Deps): ClientStore => { if (!d.clients) throw new HttpError(503, "clients_unavailable"); return d.clients.store; };
const ctxOf = (d: Deps): Ctx => {
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  return { store: d.owner.store, doh: d.owner.doh, zones: d.owner.zones, now: d.now };
};

// Collapse runs of whitespace, trim, refuse control characters and over-long names. Empty (or null) means "remove the label".
export function cleanName(v: unknown): string | null {
  if (v === undefined || v === null) return null;
  if (typeof v !== "string") throw new HttpError(400, "invalid_client_name");
  const n = v.replace(/\s+/g, " ").trim();
  if (n === "") return null;
  if (/[\u0000-\u001f\u007f<>]/.test(n)) throw new HttpError(400, "invalid_client_name");
  if (n.length > CLIENT_NAME_MAX) throw new HttpError(400, "client_name_too_long");
  return n;
}

// Rows one domain contributes. level is null until a scan has run: an unscanned domain is never counted as Level 1.
export function domainRow(s: DomainState) {
  const scanned = s.scans > 0 && !!s.lastScan;
  return {
    domainId: s.domainId, domain: s.domain,
    level: scanned ? s.level : null, levelName: scanned ? s.levelName : null,
    openQuests: questsOf(s).open.length,
    faultsReturned: Object.values(s.findings).filter((f) => f.state === "REGRESSED").length,
    lastScanAt: s.lastScan?.at ?? null,
  };
}
type DRow = ReturnType<typeof domainRow>;
export function rollup(rows: DRow[]) {
  const scanned = rows.filter((r) => r.level !== null);
  const worst = scanned.length ? scanned.reduce((m, r) => (r.level! < m.level! ? r : m)) : null;
  return {
    domains: rows.length, unscanned: rows.length - scanned.length,
    worstLevel: worst ? worst.level : null, worstLevelName: worst ? worst.levelName : null,
    openQuests: rows.reduce((n, r) => n + r.openQuests, 0), faultsReturned: rows.reduce((n, r) => n + r.faultsReturned, 0),
  };
}

// Named clients A to Z (case-insensitive), then one unlabelled bucket last. Domains inside a client are A to Z.
export async function listClients(d: Deps, a: Account) {
  const store = storeOf(d), c = ctxOf(d);
  const verified = (await d.store.domainsFor(a.id)).filter((x) => x.verifiedAt);
  const labels = new Map((await store.listFor(a.id)).map((l) => [l.domainId, l.clientName]));
  const groups = new Map<string, { name: string; rows: DRow[] }>();
  const unlabelled: DRow[] = [];
  for (const row of verified) {
    const s = (await c.store.get(row.id)) ?? (await loadOrInit(c, row.id, row.domain, a.id, true));
    const r = domainRow(s), name = labels.get(row.id);
    if (!name) { unlabelled.push(r); continue; }
    const key = name.toLowerCase(), g = groups.get(key);
    if (g) g.rows.push(r); else groups.set(key, { name, rows: [r] });
  }
  const byDomain = (x: DRow, y: DRow) => x.domain.localeCompare(y.domain);
  const clients = [...groups.entries()].sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)).map(([, g]) => ({ name: g.name, unlabelled: false, domains: g.rows.sort(byDomain), rollup: rollup(g.rows) }));
  if (unlabelled.length) clients.push({ name: "", unlabelled: true, domains: unlabelled.sort(byDomain), rollup: rollup(unlabelled) });
  return { clients, totalDomains: verified.length, nameMax: CLIENT_NAME_MAX, note: "Read from the latest stored scan of each verified domain. Nothing is scanned when you open this page." };
}

// Set or clear the client name for one of this account's verified domains. A domain that is not the caller's answers 404, never 403.
export async function setLabel(d: Deps, a: Account, domainId: unknown, b: Record<string, unknown>) {
  const store = storeOf(d);
  if (typeof domainId !== "string" || !domainId) throw new HttpError(400, "invalid_domain");
  const row = await d.store.domainById(domainId);
  if (!row || row.accountId !== a.id) throw new HttpError(404, "not_found");
  if (!row.verifiedAt) throw new HttpError(403, "domain_not_verified");
  const name = cleanName(b.name);
  if (name === null) await store.clear(a.id, row.id); else await store.set({ domainId: row.id, accountId: a.id, clientName: name, updatedAt: d.now() });
  return { domainId: row.id, domain: row.domain, name };
}

// One door for index.ts: GET /app/clients, PUT /app/clients/:domainId. Returns undefined for any other shape so the router carries on.
export async function clientsRoute(d: Deps, a: Account, m: string, seg: string[], body: () => Promise<Record<string, unknown>>) {
  if (seg.length === 2 && m === "GET") return listClients(d, a);
  if (seg.length === 3 && m === "PUT") return setLabel(d, a, seg[2], await body());
  return undefined;
}
