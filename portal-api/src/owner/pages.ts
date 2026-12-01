// Read endpoints and the hire request for the owner plan pages. Everything is scoped to the signed-in account's VERIFIED domains and is
// derived from the stored scan state: no scan runs here, no network call, no model call. Reuses the owner engine's own views.
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { randomToken } from "../util.ts";
import { loadOrInit, questsOf, type Ctx, type DomainState } from "./engine.ts";
import { hireAlertText, type HireRow } from "./hire.ts";

const MAX_OPEN_HIRES = 20, MAX_NOTE = 1000;
const ctxOf = (d: Deps): Ctx => {
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  return { store: d.owner.store, doh: d.owner.doh, zones: d.owner.zones, now: d.now };
};
async function states(d: Deps, a: Account): Promise<DomainState[]> {
  const c = ctxOf(d), out: DomainState[] = [];
  for (const row of (await d.store.domainsFor(a.id)).filter((x) => x.verifiedAt)) out.push((await c.store.get(row.id)) ?? (await loadOrInit(c, row.id, row.domain, a.id, true)));
  return out;
}
async function mine(d: Deps, a: Account, id: unknown) {
  if (typeof id !== "string" || !id) throw new HttpError(400, "invalid_domain");
  const row = await d.store.domainById(id);
  if (!row || row.accountId !== a.id) throw new HttpError(404, "not_found");
  if (!row.verifiedAt) throw new HttpError(403, "domain_not_verified");
  return row;
}
const RANK: Record<string, number> = { REGRESSED: 0, OPEN: 1, UNKNOWN: 2, MONITORING: 3, PROVEN_FIXED: 4 };

// Every finding across every verified domain, worst first. state is the proof state (PROVEN_FIXED only after a re-scan said so).
export async function listFindings(d: Deps, a: Account) {
  const findings = (await states(d, a)).flatMap((s) => Object.values(s.findings).map((f) => ({
    domainId: s.domainId, domain: s.domain, check: f.check, state: f.state, status: f.status, detail: f.detail, unreadable: !!f.unreadable,
    firstSeenAt: f.firstSeenAt, provenAt: f.provenAt ?? null, regressedAt: f.regressedAt ?? null, proof: f.proof ?? null,
  })));
  findings.sort((x, y) => (RANK[x.state] ?? 9) - (RANK[y.state] ?? 9) || x.domain.localeCompare(y.domain) || x.check.localeCompare(y.check));
  const counts = { total: findings.length, open: 0, regressed: 0, proven: 0, unknown: 0, monitoring: 0 };
  for (const f of findings) { if (f.state === "OPEN") counts.open++; else if (f.state === "REGRESSED") counts.regressed++; else if (f.state === "PROVEN_FIXED") counts.proven++; else if (f.state === "UNKNOWN") counts.unknown++; else counts.monitoring++; }
  return { findings, counts };
}

// The actionable next steps across all domains (open and regressed), and the ones a re-scan proved done.
export async function listQuests(d: Deps, a: Account) {
  const open: unknown[] = [], done: unknown[] = [];
  for (const s of await states(d, a)) {
    const q = questsOf(s);
    for (const x of q.open) open.push({ ...x, domainId: s.domainId, domain: s.domain });
    for (const x of q.done) done.push({ ...x, domainId: s.domainId, domain: s.domain });
  }
  return { open, done };
}

// Reports are rendered on demand from the latest stored scan, not archived: one entry per verified domain, with its download paths.
export async function listReports(d: Deps, a: Account) {
  const reports = (await states(d, a)).map((s) => ({
    domainId: s.domainId, domain: s.domain, level: s.level, levelName: s.levelName, lastScanAt: s.lastScan?.at ?? null, grade: s.lastScan?.grade ?? null, score: s.lastScan?.score ?? null,
    markdownPath: `/app/domains/${s.domainId}/report?format=md`, jsonPath: `/app/domains/${s.domainId}/report`,
  }));
  return { reports, archived: false, note: "Reports are built from the latest scan each time you open them. Past versions are not kept; the scan history shows every scan." };
}

// Scan history per domain: the scan events kept in the domain's state (newest first, the store keeps the latest 500 events of all kinds).
const SCAN_DETAIL = /^(.*): grade (\S+), score (-?\d+(?:\.\d+)?)$/;
export async function scanHistory(d: Deps, a: Account, id: string) {
  const row = await mine(d, a, id), c = ctxOf(d);
  const s = (await c.store.get(row.id)) ?? (await loadOrInit(c, row.id, row.domain, a.id, true));
  const scans = s.events.filter((e) => e.kind === "scan").map((e) => {
    const m = SCAN_DETAIL.exec(e.detail);
    return { at: e.at, scanId: e.scanId ?? null, cause: m ? m[1] : null, grade: m ? m[2] : null, score: m ? Number(m[3]) : null, detail: e.detail };
  }).reverse();
  return { domainId: s.domainId, domain: s.domain, totalScans: s.scans, shown: scans.length, scans, lastScan: s.lastScan ?? null };
}

const viewHire = (r: HireRow) => ({ id: r.id, domainId: r.domainId, domain: r.domain, check: r.check || null, note: r.note, status: r.status, createdAt: r.createdAt, alerted: r.notifiedAt !== null });
export async function listHires(d: Deps, a: Account) {
  if (!d.hire) throw new HttpError(503, "hire_unavailable");
  return { requests: (await d.hire.store.listFor(a.id, 100)).map(viewHire) };
}
// An ask only: no price, no charge, nothing on the domain changes. One open request per (domain, check); asking again returns it.
export async function requestHire(d: Deps, a: Account, b: Record<string, unknown>) {
  if (!d.hire) throw new HttpError(503, "hire_unavailable");
  const row = await mine(d, a, b.domainId);
  const check = b.check === undefined || b.check === null || b.check === "" ? "" : b.check;
  if (typeof check !== "string" || (check !== "" && !/^[A-Z-]{2,8}$/.test(check))) throw new HttpError(400, "invalid_check");
  if (b.note !== undefined && b.note !== null && typeof b.note !== "string") throw new HttpError(400, "invalid_note");
  const note = ((b.note as string | undefined) ?? "").trim();
  if (note.length > MAX_NOTE) throw new HttpError(400, "note_too_long");
  const existing = await d.hire.store.findOpen(a.id, row.id, check);
  if (existing) return { duplicate: true, request: viewHire(existing) };
  if ((await d.hire.store.countOpen(a.id)) >= MAX_OPEN_HIRES) throw new HttpError(429, "too_many_open_requests");
  const r: HireRow = { id: randomToken("hire", 12), accountId: a.id, domainId: row.id, domain: row.domain, check, note, status: "open", createdAt: d.now(), notifiedAt: null };
  if (!(await d.hire.store.insert(r))) { const again = await d.hire.store.findOpen(a.id, row.id, check); if (again) return { duplicate: true, request: viewHire(again) }; throw new HttpError(409, "state_conflict_retry"); }
  if (d.hire.notify) {
    try { await d.hire.notify(hireAlertText(r, a.email)); await d.hire.store.markNotified(r.id, d.now()); r.notifiedAt = d.now(); }
    catch (e) { d.hire.log?.(`hire alert failed id=${r.id} reason=${e instanceof Error ? e.message : "unknown"}`); }   // the request stands; alerted stays false
  }
  return { duplicate: false, request: viewHire(r) };
}
