// /psa/* routes (session auth, account scoped). ONE registration line in index.ts: `if (seg[0] === "psa") return psaRoute(req, path, d, env, a);`
//   GET  /psa/connections                      list (no credentials ever)
//   POST /psa/connections                      {kind, name, baseUrl?, credentials, tenantId?}  (3 per account)
//   DELETE /psa/connections/:id
//   PUT  /psa/connections/:id/mapping          domain -> company, board or queue, type, source; priority map; status ids; settings
//   POST /psa/connections/:id/test             test connection (clears or sets the failed flag)
//   POST /psa/connections/:id/preview          dry run: {event?} -> the ticket and the exact requests, nothing sent
//   GET  /psa/tickets                          ticket links (finding -> ticket reference)
import { randomToken } from "../util.ts";
import { HttpError } from "../util.ts";
import { json } from "../http.ts";
import type { Env } from "../env.ts";
import type { Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { parseSealKeys, sealSecret, type SealKeyring } from "../enterprise/seal.ts";
import { checkBaseUrl, dohAddresses, makeCall, vetHost, type Resolve } from "./guard.ts";
import { DRIVERS, preview, sealContext, testConnection, type PsaDeps } from "./engine.ts";
import { ZONE_DISCOVERY } from "./autotask.ts";
import { D1PsaStore, type PsaStore } from "./store.ts";
import { EMPTY_MAPPING, MAX_CONNECTIONS, PSA_KINDS, type PsaConnection, type PsaEvent, type PsaKind, type PsaMapping, type PsaTarget, type Severity } from "./types.ts";

export interface PsaRouteOpts { deps?: PsaDeps; resolve?: Resolve }
const ID = /^[A-Za-z0-9_-]{1,40}$/;
const DOMAIN = /^(\*|(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})$/;
const PSA_ID = /^\d{1,12}$/;

async function readBody(req: Request): Promise<Record<string, any>> {
  const t = await req.text();
  if (t.length > 64 * 1024) throw new HttpError(413, "body_too_large");
  if (!t) return {};
  try { const j = JSON.parse(t); return j && typeof j === "object" && !Array.isArray(j) ? j : {}; } catch { throw new HttpError(400, "invalid_json"); }
}
export function psaDepsFor(env: Env, d: Deps, o: PsaRouteOpts = {}): PsaDeps {
  if (o.deps) return o.deps;
  if (!env.DB) throw new HttpError(503, "psa_unavailable");
  let ring: SealKeyring | undefined;
  try { ring = parseSealKeys((env as { INTEGRATION_SEAL_KEYS?: string }).INTEGRATION_SEAL_KEYS); } catch { ring = undefined; }   // absent = credentials cannot be saved (503), never plaintext
  return { store: new D1PsaStore(env.DB), sealKeys: ring, call: makeCall(fetch, o.resolve ?? dohAddresses(fetch)), now: d.now };
}
const view = (c: PsaConnection) => ({ id: c.id, kind: c.kind, name: c.name, baseUrl: c.baseUrl, tenantId: c.tenantId, status: c.status, lastOkAt: c.lastOkAt, lastError: c.lastError, mapping: c.mapping, credentialsSet: true, createdAt: c.createdAt });

export function validateMapping(kind: PsaKind, raw: any): PsaMapping | string {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return "invalid_mapping";
  const drv = DRIVERS[kind], m: PsaMapping = structuredClone(EMPTY_MAPPING);
  const entries = Object.entries(raw.domains ?? {});
  if (entries.length > 200) return "too_many_domains";
  for (const [k, v] of entries) {
    const dom = k.toLowerCase();
    if (!DOMAIN.test(dom)) return "invalid_domain";
    const t = v as Record<string, unknown>;
    if (!t || typeof t !== "object") return "invalid_target";
    const out: PsaTarget = { companyId: String(t.companyId ?? "") };
    for (const f of ["boardId", "queueId", "ticketTypeId", "sourceId"] as const) {
      if (t[f] === undefined || t[f] === null || t[f] === "") continue;
      if (!PSA_ID.test(String(t[f]))) return `invalid_${f}`;
      out[f] = String(t[f]);
    }
    if (t.tenantId !== undefined && t.tenantId !== null && t.tenantId !== "") { if (!ID.test(String(t.tenantId))) return "invalid_tenantId"; out.tenantId = String(t.tenantId); }
    const bad = drv.validateTarget(out);
    if (bad) return bad;
    m.domains[dom] = out;
  }
  for (const s of ["critical", "high", "medium", "low"] as Severity[]) {
    const v = raw.priorityMap?.[s];
    if (v === undefined || v === null || v === "") continue;
    if (!PSA_ID.test(String(v))) return "invalid_priorityMap";
    m.priorityMap[s] = String(v);
  }
  for (const f of ["open", "resolved"] as const) {
    const v = raw.statusIds?.[f];
    if (v === undefined || v === null || v === "") continue;
    if (!PSA_ID.test(String(v))) return "invalid_statusIds";
    m.statusIds[f] = String(v);
  }
  m.resolveOnFixed = raw.resolveOnFixed === undefined ? true : raw.resolveOnFixed === true;
  m.reopenOnRegressed = raw.reopenOnRegressed === undefined ? true : raw.reopenOnRegressed === true;
  if (kind === "connectwise" && m.resolveOnFixed && !m.statusIds.resolved) return "resolved_status_required";
  if (kind === "connectwise" && m.reopenOnRegressed && !m.statusIds.open) return "open_status_required";
  return m;
}

const SAMPLE = (account: string, domain: string, type: string): PsaEvent => ({
  id: "evt_preview", type, api_version: "1", account_id: account, domain: { id: "dom_preview", name: domain },
  data: { finding_id: "fnd_dom_preview_dmarc", check: "dmarc", severity: "high", detail: "No DMARC record found at _dmarc." + domain, fix_available: true, fix_kind: "guided", proof_url: "https://titanos.tech/app/findings", proof: { scan_id: "scn_preview", at: "2026-01-01T00:00:00Z", detail: "DMARC record found with p=quarantine" }, minutes_given_back: 45, episodes: 2 },
});

export async function psaRoute(req: Request, path: string, d: Deps, env: Env, a: Account, o: PsaRouteOpts = {}): Promise<Response> {
  const m = req.method, seg = path.split("/").filter(Boolean);
  const pd = psaDepsFor(env, d, o), store: PsaStore = pd.store;
  if (path === "/psa/connections" && m === "GET") return json({ connections: (await store.listConnections(a.id)).map(view) });
  if (path === "/psa/tickets" && m === "GET") return json({ tickets: (await store.listLinks(a.id, 200)).map((l) => ({ connectionId: l.connectionId, findingId: l.findingId, domain: l.domain, ticketRef: l.ticketRef, state: l.lastKnownState, updatedAt: l.updatedAt })) });
  if (path === "/psa/connections" && m === "POST") {
    const b = await readBody(req);
    const kind = b.kind as PsaKind;
    if (!PSA_KINDS.includes(kind)) throw new HttpError(400, "invalid_kind");
    const name = String(b.name ?? "").trim().slice(0, 80) || kind;
    const creds = DRIVERS[kind].validateCreds(b.credentials);
    if (typeof creds === "string") throw new HttpError(400, creds);
    if ((await store.listConnections(a.id)).length >= MAX_CONNECTIONS) throw new HttpError(409, "connection_limit");
    if (!pd.sealKeys) throw new HttpError(503, "seal_unavailable");
    let base = b.baseUrl;
    if (kind === "autotask" && !base) {   // zone discovery: the host is a constant, the answer is vetted like any customer URL
      const z = await pd.call({ method: "GET", url: `${ZONE_DISCOVERY}?user=${encodeURIComponent(creds.username)}`, headers: { accept: "application/json" } });
      if (!z.ok || typeof z.json?.url !== "string") throw new HttpError(400, "zone_discovery_failed");
      base = z.json.url;
    }
    const c = checkBaseUrl(base);
    if (!c.ok) throw new HttpError(400, c.code);
    const bad = await vetHost(c.url, o.resolve ?? (o.deps ? undefined : dohAddresses(fetch)));
    if (bad) throw new HttpError(400, bad);
    if (b.tenantId !== undefined && b.tenantId !== null && !ID.test(String(b.tenantId))) throw new HttpError(400, "invalid_tenantId");
    const id = randomToken("psa", 12), now = pd.now();
    const conn: PsaConnection = { id, accountId: a.id, tenantId: b.tenantId ? String(b.tenantId) : null, kind, name, baseUrl: c.url.origin + c.url.pathname.replace(/\/+$/, ""), configSealed: await sealSecret(pd.sealKeys, JSON.stringify(creds), sealContext(a.id, id)), mapping: structuredClone(EMPTY_MAPPING), status: "active", lastOkAt: null, lastError: null, createdAt: now, updatedAt: now };
    await store.putConnection(conn);
    return json(view(conn), 201);
  }
  if (seg[0] === "psa" && seg[1] === "connections" && ID.test(seg[2] ?? "")) {
    const conn = await store.getConnection(a.id, seg[2]);
    if (!conn) throw new HttpError(404, "not_found");
    if (seg.length === 3 && m === "GET") return json(view(conn));
    if (seg.length === 3 && m === "DELETE") { await store.deleteConnection(a.id, conn.id); return json({ ok: true }); }
    if (seg[3] === "mapping" && seg.length === 4 && m === "PUT") {
      const mp = validateMapping(conn.kind, await readBody(req));
      if (typeof mp === "string") throw new HttpError(400, mp);
      await store.updateConnection(a.id, conn.id, { mapping: mp, updatedAt: pd.now() });
      return json(view({ ...conn, mapping: mp }));
    }
    if (seg[3] === "test" && seg.length === 4 && m === "POST") { const r = await testConnection(pd, conn); return json({ ok: r.ok, status: r.status, error: r.error ?? null }, r.ok ? 200 : 502); }
    if (seg[3] === "preview" && seg.length === 4 && m === "POST") {
      const b = await readBody(req);
      const type = ["finding.opened", "finding.fixed", "finding.regressed"].includes(String(b.type)) ? String(b.type) : "finding.opened";
      const dom = String(b.domain ?? Object.keys(conn.mapping.domains).find((k) => k !== "*") ?? "example.com.au").toLowerCase();
      if (!DOMAIN.test(dom) || dom === "*") throw new HttpError(400, "invalid_domain");
      return json(await preview(conn, SAMPLE(a.id, dom, type)));
    }
  }
  throw new HttpError(404, "not_found");
}
