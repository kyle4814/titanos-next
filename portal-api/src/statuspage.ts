// Public status page for an owner domain, opt-in only. The owner switches it on per verified domain and gets /status?s=<slug>.
// The public answer carries FIVE fields and nothing else: domain, Business Level, last scan date and grade. No findings, no evidence,
// no account id, no domain id. A disabled, unknown, malformed or no-longer-verified slug returns the same 404 (never says which).
// Reads stored scan state only: no scan, no network call, no model call.
import type { D1Like } from "./env.ts";
import { HttpError } from "./util.ts";
import type { Deps } from "./service.ts";
import type { Account } from "./store.ts";

export interface StatusPageRow { slug: string; domainId: string; accountId: string; enabled: boolean; createdAt: number }
export interface StatusPageStore {
  byDomain(accountId: string, domainId: string): Promise<StatusPageRow | null>;
  bySlug(slug: string): Promise<StatusPageRow | null>;
  // Turn the page on with this slug (a fresh row, or a disabled row re-keyed to the new slug). Never keeps an old slug alive.
  enable(accountId: string, domainId: string, slug: string, now: number): Promise<StatusPageRow>;
  disable(accountId: string, domainId: string): Promise<void>;
}
export interface StatusPageDeps { store: StatusPageStore }

const ALPHABET = "abcdefghijklmnopqrstuvwxyz234567";   // 32 symbols, so one random byte & 31 is unbiased
export const SLUG_RE = /^[a-z2-7]{16}$/;
export function newSlug(): string {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  let s = "";
  for (const x of b) s += ALPHABET[x & 31];
  return s;
}

type Raw = { slug: string; domain_id: string; account_id: string; enabled: number; created_at: number };
const fromRaw = (r: Raw): StatusPageRow => ({ slug: r.slug, domainId: r.domain_id, accountId: r.account_id, enabled: r.enabled === 1, createdAt: r.created_at });
export class D1StatusPageStore implements StatusPageStore {
  private db: D1Like;
  constructor(db: D1Like) { this.db = db; }
  async byDomain(accountId: string, domainId: string) {
    const r = await this.db.prepare("SELECT * FROM status_pages WHERE account_id = ? AND domain_id = ?").bind(accountId, domainId).first<Raw>();
    return r ? fromRaw(r) : null;
  }
  async bySlug(slug: string) {
    const r = await this.db.prepare("SELECT * FROM status_pages WHERE slug = ?").bind(slug).first<Raw>();
    return r ? fromRaw(r) : null;
  }
  async enable(accountId: string, domainId: string, slug: string, now: number) {
    // One statement: insert, or on the (account, domain) conflict re-key the row with the new slug and switch it on.
    await this.db.prepare("INSERT INTO status_pages (slug, domain_id, account_id, enabled, created_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT (account_id, domain_id) DO UPDATE SET slug = excluded.slug, enabled = 1, created_at = excluded.created_at WHERE status_pages.enabled = 0")
      .bind(slug, domainId, accountId, now).run();
    return (await this.byDomain(accountId, domainId))!;
  }
  async disable(accountId: string, domainId: string) {
    await this.db.prepare("UPDATE status_pages SET enabled = 0 WHERE account_id = ? AND domain_id = ?").bind(accountId, domainId).run();
  }
}

// In-memory reference store (tests). Same contract as the D1 store.
export class MemoryStatusPageStore implements StatusPageStore {
  rows: StatusPageRow[] = [];
  async byDomain(a: string, d: string) { const r = this.rows.find((x) => x.accountId === a && x.domainId === d); return r ? { ...r } : null; }
  async bySlug(s: string) { const r = this.rows.find((x) => x.slug === s); return r ? { ...r } : null; }
  async enable(a: string, d: string, slug: string, now: number) {
    const cur = this.rows.find((x) => x.accountId === a && x.domainId === d);
    if (!cur) this.rows.push({ slug, domainId: d, accountId: a, enabled: true, createdAt: now });
    else if (!cur.enabled) { cur.slug = slug; cur.enabled = true; cur.createdAt = now; }
    return (await this.byDomain(a, d))!;
  }
  async disable(a: string, d: string) { const r = this.rows.find((x) => x.accountId === a && x.domainId === d); if (r) r.enabled = false; }
}

const need = (d: Deps) => { if (!d.statusPages) throw new HttpError(503, "status_pages_unavailable"); return d.statusPages.store; };
const view = (domain: string, domainId: string, r: StatusPageRow | null) => ({
  domainId, domain, enabled: !!r?.enabled, slug: r?.enabled ? r.slug : null, path: r?.enabled ? `/status?s=${r.slug}` : null,
});

// Owner: every VERIFIED domain with its switch. Off for every domain until the owner turns it on.
export async function listStatusPages(d: Deps, a: Account) {
  const store = need(d);
  const rows = (await d.store.domainsFor(a.id)).filter((x) => x.verifiedAt);
  return { pages: await Promise.all(rows.map(async (x) => view(x.domain, x.id, await store.byDomain(a.id, x.id)))) };
}

// Owner: switch the page for one verified domain on or off. Idempotent: on when already on keeps the same slug.
export async function setStatusPage(d: Deps, a: Account, b: Record<string, unknown>) {
  const store = need(d);
  if (typeof b.domainId !== "string" || !b.domainId) throw new HttpError(400, "invalid_domain");
  if (typeof b.enabled !== "boolean") throw new HttpError(400, "invalid_enabled");
  const row = await d.store.domainById(b.domainId);
  if (!row || row.accountId !== a.id) throw new HttpError(404, "not_found");
  if (!row.verifiedAt) throw new HttpError(403, "domain_not_verified");
  const cur = await store.byDomain(a.id, row.id);
  if (b.enabled) { if (!cur?.enabled) await store.enable(a.id, row.id, newSlug(), d.now()); }
  else if (cur?.enabled) await store.disable(a.id, row.id);
  return view(row.domain, row.id, await store.byDomain(a.id, row.id));
}

// Public, no session. The ONLY fields that leave: domain, level, levelName, lastScanAt, grade.
export interface PublicStatus { domain: string; level: number | null; levelName: string | null; lastScanAt: number | null; grade: string | null }
export async function publicStatus(d: Deps, slug: string): Promise<PublicStatus> {
  const notFound = new HttpError(404, "not_found");
  if (!d.statusPages || !SLUG_RE.test(slug)) throw notFound;   // not configured looks like an unknown slug: nothing is revealed
  const r = await d.statusPages.store.bySlug(slug);
  if (!r || !r.enabled) throw notFound;
  const row = await d.store.domainById(r.domainId);
  if (!row || row.accountId !== r.accountId || !row.verifiedAt) throw notFound;   // a domain that lost its verification or left the account stops answering
  const s = await d.owner?.store.get(row.id);
  return {
    domain: row.domain,
    level: s && s.lastScan ? s.level : null,   // a level is only shown once a scan stands behind it
    levelName: s && s.lastScan ? s.levelName : null,
    lastScanAt: s?.lastScan?.at ?? null,
    grade: s?.lastScan?.grade ?? null,
  };
}
