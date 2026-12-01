// In-process fake PSA servers for the psa suites. There is no sandbox we may sign up for, so the response shapes follow each vendor's
// documented examples (docs/psa/*.md) and the catalogue says the connectors are tested against fakes only. SYNTHETIC.
import { newSealKey, type SealKeyring } from "../src/enterprise/seal.ts";
import { MemoryPsaStore } from "../src/psa/store.ts";
import { makeCall } from "../src/psa/guard.ts";
import { sealContext, type PsaDeps } from "../src/psa/engine.ts";
import { sealSecret } from "../src/enterprise/seal.ts";
import { EMPTY_MAPPING, type PsaConnection, type PsaEvent, type PsaKind, type PsaMapping } from "../src/psa/types.ts";

export const HOSTS: Record<PsaKind, string> = { connectwise: "na.myconnectwise.net", autotask: "webservices5.autotask.net", halopsa: "acme.halopsa.com" };
export const BASES: Record<PsaKind, string> = { connectwise: "https://na.myconnectwise.net", autotask: "https://webservices5.autotask.net/ATServicesRest/V1.0", halopsa: "https://acme.halopsa.com" };
export const CREDS: Record<PsaKind, Record<string, string>> = {
  connectwise: { companyId: "acme", publicKey: "PUBKEY1", privateKey: "PRIVSECRET9", clientId: "11111111-2222-3333-4444-555555555555" },
  autotask: { username: "api@msp.example", secret: "ATSECRET77", integrationCode: "INTCODE88" },
  halopsa: { clientId: "halo-client-id", clientSecret: "HALOSECRET66" },
};
export const SECRET_STRINGS = ["PRIVSECRET9", "ATSECRET77", "HALOSECRET66", "INTCODE88"];
export const CLOSED: Record<PsaKind, string> = { connectwise: "5", autotask: "5", halopsa: "9" };
export const OPEN: Record<PsaKind, string> = { connectwise: "1", autotask: "1", halopsa: "1" };

export interface Ticket { id: number; status: string; notes: string[]; body: any }
export interface FakeCall { method: string; url: string; headers: Record<string, string>; body: any }
export function fakePsa(kind: PsaKind) {
  const tickets = new Map<number, Ticket>(); const calls: FakeCall[] = []; let next = 100;
  const st = { failNext: [] as { status: number; headers?: Record<string, string> }[], failAll: 0 as number, redirect: false, creates: 0 };
  const res = (status: number, body?: unknown, headers: Record<string, string> = {}) => new Response(body === undefined ? null : JSON.stringify(body), { status, headers });
  const fetchFn: typeof fetch = async (input, init) => {
    const url = new URL(String(input)); const headers: Record<string, string> = {};
    new Headers(init?.headers as HeadersInit).forEach((v, k) => { headers[k] = v; });
    const raw = typeof init?.body === "string" ? init.body : "";
    let body: any = raw; try { body = raw ? JSON.parse(raw) : undefined; } catch { /* form body */ }
    const method = init?.method ?? "GET";
    calls.push({ method, url: url.toString(), headers, body });
    if (init?.redirect !== "manual") throw new Error("redirect must be manual");
    if (st.redirect) return res(302, undefined, { location: "http://169.254.169.254/latest" });
    const f = st.failNext.shift(); if (f) return res(f.status, { message: "injected" }, f.headers);
    if (st.failAll) return res(st.failAll, { message: "injected" });
    if (url.hostname !== HOSTS[kind]) return res(404, { message: "wrong host" });
    const p = url.pathname;
    if (kind === "connectwise") {
      const want = "Basic " + btoa(`${CREDS.connectwise.companyId}+${CREDS.connectwise.publicKey}:${CREDS.connectwise.privateKey}`);
      if (headers.authorization !== want || headers.clientid !== CREDS.connectwise.clientId) return res(401, { code: "Unauthorized" });
      const api = "/v4_6_release/apis/3.0";
      if (p === `${api}/system/info` && method === "GET") return res(200, { version: "v2026.1" });
      if (p === `${api}/service/tickets` && method === "POST") { const id = next++; st.creates++; tickets.set(id, { id, status: String(body.status?.id ?? 1), notes: [], body }); return res(201, { id }); }
      const m = /^\/v4_6_release\/apis\/3\.0\/service\/tickets\/(\d+)(\/notes)?$/.exec(p);
      if (m) {
        const t = tickets.get(Number(m[1])); if (!t) return res(404, { code: "NotFound" });
        if (m[2] && method === "POST") { t.notes.push(body.text); return res(201, { id: t.notes.length }); }
        if (method === "GET") return res(200, { id: t.id, status: { id: Number(t.status) }, closedFlag: t.status === CLOSED.connectwise });
        if (method === "PATCH") { for (const op of body) if (op.path === "status") t.status = String(op.value.id); return res(200, { id: t.id }); }
      }
    }
    if (kind === "autotask") {
      if (headers.username !== CREDS.autotask.username || headers.secret !== CREDS.autotask.secret || headers.apiintegrationcode !== CREDS.autotask.integrationCode) return res(401, { errors: ["Unauthorized"] });
      const b = "/ATServicesRest/V1.0";
      if (p === `${b}/Version` && method === "GET") return res(200, { apiVersions: ["1.0"] });
      if (p === `${b}/Tickets` && method === "POST") { const id = next++; st.creates++; tickets.set(id, { id, status: String(body.status), notes: [], body }); return res(200, { itemId: id }); }
      if (p === `${b}/Tickets` && method === "PATCH") { const t = tickets.get(body.id); if (!t) return res(404, {}); t.status = String(body.status); return res(200, { itemId: t.id }); }
      const m = /^\/ATServicesRest\/V1\.0\/Tickets\/(\d+)(\/Notes)?$/.exec(p);
      if (m) {
        const t = tickets.get(Number(m[1])); if (!t) return res(404, {});
        if (m[2] && method === "POST") { t.notes.push(body.description); return res(200, { itemId: t.notes.length }); }
        if (method === "GET") return res(200, { item: { id: t.id, status: Number(t.status) } });
      }
    }
    if (kind === "halopsa") {
      if (p === "/auth/token" && method === "POST") {
        const f2 = new URLSearchParams(raw);
        if (f2.get("grant_type") !== "client_credentials" || f2.get("client_id") !== CREDS.halopsa.clientId || f2.get("client_secret") !== CREDS.halopsa.clientSecret) return res(401, { error: "invalid_client" });
        return res(200, { access_token: "halo_tok_1", token_type: "Bearer", expires_in: 3600 });
      }
      if (headers.authorization !== "Bearer halo_tok_1") return res(401, {});
      if (p === "/api/Tickets" && method === "GET") return res(200, { record_count: tickets.size, tickets: [] });
      if (p === "/api/Tickets" && method === "POST") {
        const t0 = body[0];
        if (t0.id) { const t = tickets.get(t0.id); if (!t) return res(404, {}); t.status = String(t0.status_id); return res(201, { id: t.id }); }
        const id = next++; st.creates++; tickets.set(id, { id, status: String(t0.status_id ?? 1), notes: [], body: t0 }); return res(201, { id, summary: t0.summary });
      }
      if (p === "/api/Actions" && method === "POST") { const t = tickets.get(body[0].ticket_id); if (!t) return res(404, {}); t.notes.push(body[0].note); return res(201, { id: t.notes.length }); }
      const m = /^\/api\/Tickets\/(\d+)$/.exec(p);
      if (m && method === "GET") { const t = tickets.get(Number(m[1])); return t ? res(200, { id: t.id, status_id: Number(t.status) }) : res(404, {}); }
    }
    return res(404, { message: "no route", p, method });
  };
  return { fetchFn, tickets, calls, st, last: () => calls[calls.length - 1] };
}

export const newRing = (): SealKeyring => ({ current: "k1", keys: { k1: newSealKey() } });
export const mapping = (kind: PsaKind, over: Partial<PsaMapping> = {}): PsaMapping => ({
  ...EMPTY_MAPPING,
  domains: { "client.com.au": { companyId: "42", boardId: "7", queueId: "8", ticketTypeId: "3", sourceId: "2" } },
  priorityMap: { critical: "1", high: "2", medium: "3", low: "4" },
  statusIds: { open: OPEN[kind], resolved: CLOSED[kind] },
  ...over,
});
export async function rig(kind: PsaKind, o: { map?: Partial<PsaMapping>; accountId?: string; resolve?: (h: string) => Promise<string[] | null> } = {}) {
  const fake = fakePsa(kind), store = new MemoryPsaStore(), clock = { t: 1_800_000_000_000 }, ring = newRing(), failed: { id: string; reason: string }[] = [];
  const deps: PsaDeps = { store, sealKeys: ring, call: makeCall(fake.fetchFn, o.resolve), now: () => clock.t, onConnectionFailed: (c, reason) => { failed.push({ id: c.id, reason }); } };
  const accountId = o.accountId ?? "acc_A", id = "psa_" + kind;
  const conn: PsaConnection = { id, accountId, tenantId: null, kind, name: kind, baseUrl: BASES[kind], configSealed: await sealSecret(ring, JSON.stringify(CREDS[kind]), sealContext(accountId, id)), mapping: mapping(kind, o.map), status: "active", lastOkAt: null, lastError: null, createdAt: clock.t, updatedAt: clock.t };
  await store.putConnection(conn);
  return { fake, store, deps, clock, ring, failed, conn, accountId };
}
let n = 0;
export const ev = (type: string, accountId = "acc_A", data: Record<string, unknown> = {}, domain = "client.com.au", tenant?: string): PsaEvent => ({
  id: `evt_${type}_${++n}`, type, api_version: "1", account_id: accountId, tenant_id: tenant, domain: { id: "dom_1", name: domain },
  data: { finding_id: "fnd_dom_1_dmarc", check: "dmarc", severity: "high", detail: "No DMARC record found", fix_available: true, fix_kind: "guided", proof_url: "https://titanos.tech/app/findings", proof: { scan_id: "scn_1", at: "2026-12-01T00:00:00Z", detail: "DMARC p=quarantine published" }, minutes_given_back: 45, episodes: 2, ...data },
});
