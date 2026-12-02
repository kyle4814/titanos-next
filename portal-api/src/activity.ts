// GET /app/activity: the stored owner events of every VERIFIED domain of the signed-in account, merged newest first.
// Read only: no scan runs, no network call, no model call, no migration. The store keeps the latest 500 events per domain
// (all kinds together), so older events are not kept and this feed cannot show them.
import { HttpError, type Deps } from "./service.ts";
import type { Account } from "./store.ts";
import { loadOrInit, type Ctx } from "./owner/engine.ts";

export const ACTIVITY_DEFAULT_LIMIT = 100, ACTIVITY_MAX_LIMIT = 500;
export const ACTIVITY_NOTE = "Each domain keeps its latest 500 events. Older events are not kept.";

export function parseLimit(raw: string | null | undefined): number {
  if (raw === null || raw === undefined || raw === "") return ACTIVITY_DEFAULT_LIMIT;
  if (!/^\d{1,6}$/.test(raw) || Number(raw) < 1) throw new HttpError(400, "invalid_limit");
  return Math.min(Number(raw), ACTIVITY_MAX_LIMIT);
}

export async function listActivity(d: Deps, a: Account, rawLimit?: string | null) {
  const limit = parseLimit(rawLimit);
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  const c: Ctx = { store: d.owner.store, doh: d.owner.doh, zones: d.owner.zones, now: d.now };
  const all: { domainId: string; domain: string; at: number; kind: string; check: string | null; detail: string; scanId: string | null; ord: number }[] = [];
  const domains: { id: string; domain: string }[] = [];
  for (const row of (await d.store.domainsFor(a.id)).filter((x) => x.verifiedAt)) {
    const s = (await c.store.get(row.id)) ?? (await loadOrInit(c, row.id, row.domain, a.id, true));
    domains.push({ id: s.domainId, domain: s.domain });
    s.events.forEach((e, i) => all.push({ domainId: s.domainId, domain: s.domain, at: e.at, kind: e.kind, check: e.check ?? null, detail: e.detail, scanId: e.scanId ?? null, ord: i }));
  }
  // newest first; ties: later stored event first within a domain, then domain name so the order is stable
  all.sort((x, y) => y.at - x.at || x.domain.localeCompare(y.domain) || y.ord - x.ord);
  const events = all.slice(0, limit).map(({ ord: _o, ...e }) => e);
  return { events, total: all.length, shown: events.length, limit, domains, note: ACTIVITY_NOTE };
}
