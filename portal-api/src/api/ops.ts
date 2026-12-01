// The operation table: the ONE source of truth for /v1. spec.ts renders it as OpenAPI 3.1, router.ts dispatches it, and
// test/api_v1_*.test.ts checks every operation against both. Every business rule lives in the existing service functions
// (service.ts, owner/service.ts, owner/pages.ts); a handler here only maps a request in and a view out.
import { addDomain, verifyDomain, type Deps } from "../service.ts";
import { HttpError } from "../util.ts";
import * as own from "../owner/service.ts";
import * as ownp from "../owner/pages.ts";
import { verifyRecordName, verifyRecordValue } from "../dns.ts";
import type { DomainRow } from "../store.ts";
import type { Principal } from "./principal.ts";
import type { RateClass } from "./ratelimit.ts";
import { peek } from "./ratelimit.ts";
import type { Schema } from "./validate.ts";

export interface Param { name: string; in: "path" | "query"; required?: boolean; description: string; schema: Schema }
export interface Reply { status?: number; data?: unknown; text?: { body: string; ct: string }; extraHeaders?: Record<string, string> }
export interface Call { d: Deps; p: Principal; req: Request; params: Record<string, string>; query: URLSearchParams; body: any }
export interface Op {
  id: string; method: "GET" | "POST"; path: string; tag: string; summary: string; description: string;
  scope: string; rate: RateClass; plan: "free" | "paid"; params: Param[]; body?: string; ok: number; response: Schema | { text: string };
  idempotent?: boolean; errors: number[]; handler: (c: Call) => Promise<Reply>;
}

// ---------- shared helpers ----------
const STATES = ["OPEN", "PROVEN_FIXED", "REGRESSED", "UNKNOWN", "MONITORING"];
export const ID = (what: string): Param => ({ name: "id", in: "path", required: true, description: `The ${what} id, as returned by GET /v1/domains.`, schema: { type: "string", minLength: 1, maxLength: 64 } });
const LIMIT: Param = { name: "limit", in: "query", description: "Page size, 1 to 100. Default 25.", schema: { type: "integer", minimum: 1, maximum: 100 } };
const CURSOR: Param = { name: "cursor", in: "query", description: "Opaque cursor from the previous page's next_cursor.", schema: { type: "string", maxLength: 200 } };
const PAGED = [LIMIT, CURSOR];

export function paginate<T>(items: T[], q: URLSearchParams): { data: T[]; next_cursor: string | null } {
  const lim = q.get("limit");
  const limit = lim === null ? 25 : Number(lim);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new HttpError(400, "invalid_limit");
  let off = 0;
  const cur = q.get("cursor");
  if (cur !== null) {
    try { const o = JSON.parse(atob(cur.replace(/-/g, "+").replace(/_/g, "/"))); if (!Number.isInteger(o?.o) || o.o < 0) throw 0; off = o.o; } catch { throw new HttpError(400, "invalid_cursor"); }
  }
  const next = off + limit < items.length ? btoa(JSON.stringify({ o: off + limit })).replace(/\+/g, "-").replace(/\//g, "_") : null;
  return { data: items.slice(off, off + limit), next_cursor: next };
}
const allowed = (p: Principal, id: string) => !p.domainIds || p.domainIds.has(id);
async function ownedRow(d: Deps, p: Principal, id: string): Promise<DomainRow> {
  const row = await d.store.domainById(id);
  if (!row || row.accountId !== p.accountId) throw new HttpError(404, "not_found");
  return row;
}
const verifiedRow = async (d: Deps, p: Principal, id: string) => { const r = await ownedRow(d, p, id); if (!r.verifiedAt) throw new HttpError(403, "domain_not_verified"); return r; };
const record = (r: DomainRow) => ({ type: "TXT" as const, name: verifyRecordName(r.domain), value: verifyRecordValue(r.token) });
const openCount = (fs: { state: string }[]) => fs.filter((f) => f.state === "OPEN" || f.state === "REGRESSED").length;
const domainView = (r: DomainRow, s?: { level: number; levelName: string; lastScanAt: number | null; openFindings: number }) => ({
  id: r.id, domain: r.domain, verified: !!r.verifiedAt, verifiedAt: r.verifiedAt ?? null, record: record(r),
  level: s?.level ?? null, levelName: s?.levelName ?? null, lastScanAt: s?.lastScanAt ?? null, openFindings: s?.openFindings ?? null,
});
// The owner engine is optional on a half-wired deploy; its absence (503) leaves the owner-derived fields null instead of failing the listing.
async function ownerSummaries(d: Deps, p: Principal) {
  try { const l = await own.listDomains(d, p.account); return new Map(l.domains.map((x) => [x.id, { level: x.level, levelName: x.levelName, lastScanAt: x.lastScanAt, openFindings: x.openQuests }])); }
  catch (e) { if (e instanceof HttpError && e.status === 503) return new Map<string, { level: number; levelName: string; lastScanAt: number | null; openFindings: number }>(); throw e; }
}
const viewFinding = (domainId: string, domain: string, f: any) => ({
  domainId, domain, check: f.check, state: f.state, status: f.status, detail: f.detail, unreadable: !!f.unreadable,
  firstSeenAt: f.firstSeenAt, provenAt: f.provenAt ?? null, regressedAt: f.regressedAt ?? null, proof: f.proof ?? null,
});
const stateFilter = (q: URLSearchParams): Set<string> | undefined => {
  const v = q.get("state"); if (v === null) return undefined;
  const set = new Set(v.split(",").map((x) => x.trim()).filter(Boolean));
  if (!set.size || [...set].some((x) => !STATES.includes(x))) throw new HttpError(400, "invalid_state");
  return set;
};
const STATE_PARAM: Param = { name: "state", in: "query", description: `Comma separated proof states to keep: ${STATES.join(", ")}.`, schema: { type: "string", maxLength: 80 } };

// ---------- the operations ----------
export const OPS: Op[] = [
  { id: "getMe", method: "GET", path: "/v1/me", tag: "Account", summary: "Who this credential is", scope: "account:read", rate: "read", plan: "free", params: [], ok: 200, errors: [401, 403, 429],
    description: "Returns the account and how you are authenticated: session or key, the key's scopes, domain allow-list and expiry.",
    response: { $ref: "#/components/schemas/Me" } as Schema,
    handler: async ({ p }) => ({ data: { id: p.account.id, email: p.account.email, seat: p.account.seat, auth: { via: p.via, keyId: p.keyId ?? null, keyName: p.keyName ?? null, scopes: [...p.scopes].sort(), domainIds: p.domainIds ? [...p.domainIds] : null, expiresAt: p.expiresAt ?? null } } }) },
  { id: "getUsage", method: "GET", path: "/v1/usage", tag: "Account", summary: "Your rate limit windows", scope: "account:read", rate: "read", plan: "free", params: [], ok: 200, errors: [401, 403, 429],
    description: "Shows the limit, what is left and when the current 60 second window resets, per rate class. The window is counted per Worker instance, so treat it as a floor, not a promise.",
    response: { $ref: "#/components/schemas/Usage" } as Schema,
    handler: async ({ d, p }) => {
      const who = p.keyId ?? `acct:${p.accountId}`, now = d.now();
      const w = (c: RateClass) => { const r = peek(who, c, now); return { limit: r.limit, remaining: r.remaining, resetSeconds: r.resetSec }; };
      return { data: { window: "60s", rate: { read: w("read"), write: w("write"), scan: w("scan"), export: w("export") } } };
    } },
  { id: "listDomains", method: "GET", path: "/v1/domains", tag: "Domains", summary: "List domains", scope: "domains:read", rate: "read", plan: "free", params: PAGED, ok: 200, errors: [400, 401, 403, 429],
    description: "Every domain on the account, newest last. A key with a domain allow-list sees only those domains.",
    response: { $ref: "#/components/schemas/DomainList" } as Schema,
    handler: async ({ d, p, query }) => {
      const rows = (await d.store.domainsFor(p.accountId)).filter((r) => allowed(p, r.id)).sort((a, b) => a.domain.localeCompare(b.domain) || a.id.localeCompare(b.id));
      const sums = rows.some((r) => r.verifiedAt) ? await ownerSummaries(d, p) : new Map();
      const page = paginate(rows, query);
      return { data: { data: page.data.map((r) => domainView(r, sums.get(r.id))), next_cursor: page.next_cursor } };
    } },
  { id: "addDomain", method: "POST", path: "/v1/domains", tag: "Domains", summary: "Add a domain", scope: "domains:write", rate: "write", plan: "free", params: [], body: "AddDomainRequest", ok: 201, idempotent: true, errors: [400, 401, 403, 409, 422, 429],
    description: "Adds a domain and returns the TXT record that proves you control it. The domain is not verified until that record is read from public DNS. A key with a domain allow-list cannot add domains.",
    response: { $ref: "#/components/schemas/Domain" } as Schema,
    handler: async ({ d, p, body }) => {
      if (p.domainIds) throw new HttpError(403, "domain_not_allowed");
      const r = await addDomain(d, p.account, body.domain);
      const row = await ownedRow(d, p, r.id);
      return { status: 201, data: domainView(row) };
    } },
  { id: "getDomain", method: "GET", path: "/v1/domains/{id}", tag: "Domains", summary: "Get a domain", scope: "domains:read", rate: "read", plan: "free", params: [ID("domain")], ok: 200, errors: [401, 403, 404, 429],
    description: "One domain with its verification record and, once verified and scanned, its level and open finding count.",
    response: { $ref: "#/components/schemas/Domain" } as Schema,
    handler: async ({ d, p, params }) => {
      const row = await ownedRow(d, p, params.id);
      let sum;
      if (row.verifiedAt) { try { const ov = await own.getOverview(d, p.account, row.id); sum = { level: ov.level, levelName: ov.levelName, lastScanAt: ov.lastScan?.at ?? null, openFindings: openCount(ov.findings) }; } catch (e) { if (!(e instanceof HttpError && e.status === 503)) throw e; } }
      return { data: domainView(row, sum) };
    } },
  { id: "verifyDomain", method: "POST", path: "/v1/domains/{id}/verify", tag: "Domains", summary: "Check the verification record", scope: "domains:write", rate: "write", plan: "free", params: [ID("domain")], ok: 200, idempotent: true, errors: [401, 403, 404, 409, 422, 429, 502],
    description: "Looks up the TXT record in public DNS. 422 txt_record_not_found until it is there. A domain is never marked verified without that record.",
    response: { $ref: "#/components/schemas/Domain" } as Schema,
    handler: async ({ d, p, params }) => { await verifyDomain(d, p.account, params.id); return { data: domainView(await ownedRow(d, p, params.id)) }; } },
  { id: "runScan", method: "POST", path: "/v1/domains/{id}/scans", tag: "Scans", summary: "Run a scan now", scope: "scans:run", rate: "scan", plan: "free", params: [ID("domain")], ok: 200, idempotent: true, errors: [401, 403, 404, 409, 429],
    description: "Reads public DNS for the domain and updates every finding. Synchronous. One manual scan per domain per minute (429 scan_too_soon). The domain must be verified.",
    response: { $ref: "#/components/schemas/Scan" } as Schema,
    handler: async ({ d, p, params }) => {
      const row = await verifiedRow(d, p, params.id);
      const ov = await own.scan(d, p.account, row.id);
      return { data: { domainId: row.id, domain: row.domain, scannedAt: ov.lastScan?.at ?? null, grade: ov.lastScan?.grade ?? null, score: ov.lastScan?.score ?? null, level: ov.level, levelName: ov.levelName, openFindings: openCount(ov.findings), findings: ov.findings.map((f: any) => viewFinding(row.id, row.domain, f)) } };
    } },
  { id: "listScans", method: "GET", path: "/v1/domains/{id}/scans", tag: "Scans", summary: "Scan history", scope: "scans:read", rate: "read", plan: "free", params: [ID("domain"), ...PAGED], ok: 200, errors: [400, 401, 403, 404, 429],
    description: "The scans kept for the domain, newest first. The store keeps the latest events only, so very old scans may be absent.",
    response: { $ref: "#/components/schemas/ScanSummaryList" } as Schema,
    handler: async ({ d, p, params, query }) => {
      const row = await verifiedRow(d, p, params.id);
      const h = await ownp.scanHistory(d, p.account, row.id);
      const page = paginate(h.scans, query);
      return { data: { data: page.data.map((s) => ({ at: s.at, scanId: s.scanId, cause: s.cause, grade: s.grade, score: s.score, detail: s.detail })), next_cursor: page.next_cursor } };
    } },
  { id: "listDomainFindings", method: "GET", path: "/v1/domains/{id}/findings", tag: "Findings", summary: "Findings for one domain", scope: "findings:read", rate: "read", plan: "free", params: [ID("domain"), STATE_PARAM, ...PAGED], ok: 200, errors: [400, 401, 403, 404, 429],
    description: "Every finding on the domain, worst first, with the proof that moved it between states.",
    response: { $ref: "#/components/schemas/FindingList" } as Schema,
    handler: async ({ d, p, params, query }) => {
      const row = await verifiedRow(d, p, params.id), want = stateFilter(query);
      const all = (await ownp.listFindings(d, p.account)).findings.filter((f) => f.domainId === row.id && (!want || want.has(f.state)));
      const page = paginate(all, query);
      return { data: { data: page.data.map((f) => viewFinding(f.domainId, f.domain, f)), next_cursor: page.next_cursor } };
    } },
  { id: "listFindings", method: "GET", path: "/v1/findings", tag: "Findings", summary: "Findings across all domains", scope: "findings:read", rate: "read", plan: "free", params: [STATE_PARAM, ...PAGED], ok: 200, errors: [400, 401, 403, 429],
    description: "Every finding on every verified domain the credential may see, worst first.",
    response: { $ref: "#/components/schemas/FindingList" } as Schema,
    handler: async ({ d, p, query }) => {
      const want = stateFilter(query);
      const all = (await ownp.listFindings(d, p.account)).findings.filter((f) => allowed(p, f.domainId) && (!want || want.has(f.state)));
      const page = paginate(all, query);
      return { data: { data: page.data.map((f) => viewFinding(f.domainId, f.domain, f)), next_cursor: page.next_cursor } };
    } },
  { id: "fixFinding", method: "POST", path: "/v1/domains/{id}/findings/{check}/fix", tag: "Findings", summary: "Apply the fix for a finding", scope: "fixes:apply", rate: "write", plan: "free", idempotent: true, ok: 200, errors: [400, 401, 403, 404, 409, 429],
    params: [ID("domain"), { name: "check", in: "path", required: true, description: "The check id from a finding, for example SPF.", schema: { type: "string", pattern: "^[A-Z-]{2,8}$" } }],
    description: "Applies the one-tap fix through a DNS connector the owner has consented to, then re-scans to prove it. Destructive: it changes a DNS record. 409 no_zone (with the guided steps in `plan`) when no connector is connected, 409 finding_not_open when there is nothing to fix. Undo with the undo operation.",
    response: { $ref: "#/components/schemas/FixResult" } as Schema,
    handler: async ({ d, p, params }) => {
      const row = await verifiedRow(d, p, params.id);
      const r = await own.fix(d, p.account, row.id, params.check);
      if (r.result === "unknown_check") throw new HttpError(404, "finding_not_found");
      const ov = r.overview;
      const extra = { detail: r.detail, plan: r.plan };
      if (r.result === "no_zone") throw new ApiProblem(409, "no_zone", extra);
      if (r.result === "not_open") throw new ApiProblem(409, "finding_not_open", extra);
      const f = ov.findings.find((x: any) => x.check === params.check);
      return { data: { result: r.result, detail: r.detail ?? "", fixId: r.fixId, plan: r.plan, finding: f ? viewFinding(row.id, row.domain, f) : null, level: ov.level, levelName: ov.levelName } };
    } },
  { id: "undoFix", method: "POST", path: "/v1/domains/{id}/fixes/{fixId}/undo", tag: "Findings", summary: "Undo a fix", scope: "fixes:apply", rate: "write", plan: "free", idempotent: true, ok: 200, errors: [401, 403, 404, 409, 429],
    params: [ID("domain"), { name: "fixId", in: "path", required: true, description: "The fixId returned by the fix operation.", schema: { type: "string", minLength: 1, maxLength: 64 } }],
    description: "Restores the record the fix replaced. The finding goes back to REGRESSED. 409 when it was already undone or the record changed since.",
    response: { $ref: "#/components/schemas/UndoResult" } as Schema,
    handler: async ({ d, p, params }) => {
      const row = await verifiedRow(d, p, params.id);
      const ov = await own.undo(d, p.account, row.id, params.fixId);
      return { data: { domainId: row.id, domain: row.domain, level: ov.level, levelName: ov.levelName, findings: ov.findings.map((f: any) => viewFinding(row.id, row.domain, f)) } };
    } },
  { id: "getReport", method: "GET", path: "/v1/domains/{id}/report", tag: "Reports", summary: "Domain report", scope: "reports:read", rate: "read", plan: "free", ok: 200, errors: [400, 401, 403, 404, 429],
    params: [ID("domain"), { name: "format", in: "query", description: "json (default) or md for the Markdown report. PDF is not offered.", schema: { type: "string", enum: ["json", "md"] } }],
    description: "The report the app shows, built from the latest scan: findings and their proof, fixes made, hours given back.",
    response: { $ref: "#/components/schemas/ReportJson" } as Schema,
    handler: async ({ d, p, params, query }) => {
      const row = await verifiedRow(d, p, params.id);
      const f = query.get("format") ?? "json";
      if (f !== "json" && f !== "md") throw new HttpError(400, "invalid_format");
      const r = await own.getReport(d, p.account, row.id);
      return f === "md" ? { text: { body: r.markdown, ct: "text/markdown; charset=utf-8" } } : { data: r.json };
    } },
];

// A refusal that carries a body (the guided plan) and not only a code.
export class ApiProblem extends HttpError { extra: Record<string, unknown>; constructor(status: number, code: string, extra: Record<string, unknown>) { super(status, code); this.extra = extra; } }
