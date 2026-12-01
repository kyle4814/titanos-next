// HaloPSA (REST, OAuth2 client credentials). Review date 2026-12-01, basis in docs/psa/halopsa.md.
// base_url is the tenant host (https://<tenant>.halopsa.com). Token: POST <base>/auth/token, form grant_type=client_credentials,
// client_id, client_secret, scope=all. The token is fetched per delivery (not stored); a Worker isolate is short-lived.
import type { Call, PsaCreds, PsaDriver, PsaMapping, PsaTarget, TicketDraft, PsaHttpResult } from "./types.ts";

const need = (c: any, ks: string[]): PsaCreds | string => { for (const k of ks) if (typeof c?.[k] !== "string" || !c[k].trim() || c[k].length > 300) return `invalid_${k}`; return Object.fromEntries(ks.map((k) => [k, c[k].trim()])); };
const u = (base: string, p: string) => base.replace(/\/+$/, "") + p;
const n = (s: string | undefined) => (s !== undefined && /^\d+$/.test(s) ? Number(s) : undefined);
export const haloTokenRequest = (base: string, c: PsaCreds) => ({
  method: "POST", url: u(base, "/auth/token"), headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
  body: new URLSearchParams({ grant_type: "client_credentials", client_id: c.clientId, client_secret: c.clientSecret, scope: "all" }).toString(),
});
async function authed(call: Call, base: string, c: PsaCreds): Promise<{ headers: Record<string, string> } | { fail: PsaHttpResult }> {
  const t = await call(haloTokenRequest(base, c));
  const tok = t.json?.access_token;
  if (!t.ok || typeof tok !== "string") return { fail: t.ok ? { ...t, ok: false, status: 401, snippet: "no_access_token" } : t };
  return { headers: { authorization: `Bearer ${tok}`, accept: "application/json", "content-type": "application/json" } };
}

export const halopsa: PsaDriver = {
  kind: "halopsa",
  validateCreds: (c) => need(c, ["clientId", "clientSecret"]),
  validateTarget: (t: PsaTarget) => (!/^\d+$/.test(t.companyId ?? "") ? "invalid_companyId" : !/^\d+$/.test(t.ticketTypeId ?? "") ? "ticket_type_required" : null),
  async testConnection(call, base, c) { const a = await authed(call, base, c); return "fail" in a ? a.fail : call({ method: "GET", url: u(base, "/api/Tickets?count=1"), headers: a.headers }); },
  async createTicket(call, base, c, d: TicketDraft, m: PsaMapping) {
    const a = await authed(call, base, c); if ("fail" in a) return { res: a.fail };
    const t: Record<string, unknown> = { summary: d.title, details: d.body, client_id: n(d.target.companyId), tickettype_id: n(d.target.ticketTypeId) };
    if (n(d.priorityId) !== undefined) t.priority_id = n(d.priorityId);
    if (n(d.target.sourceId) !== undefined) t.source = n(d.target.sourceId);
    if (n(d.target.queueId) !== undefined) t.team_id = n(d.target.queueId);
    if (n(m.statusIds.open) !== undefined) t.status_id = n(m.statusIds.open);
    const res = await call({ method: "POST", url: u(base, "/api/Tickets"), headers: a.headers, body: JSON.stringify([t]) });   // Halo takes an array body
    const first = Array.isArray(res.json) ? res.json[0] : res.json;
    return { res, ref: res.ok && first?.id != null ? String(first.id) : undefined };
  },
  async addNote(call, base, c, ref, text) {
    const a = await authed(call, base, c); if ("fail" in a) return a.fail;
    return call({ method: "POST", url: u(base, "/api/Actions"), headers: a.headers, body: JSON.stringify([{ ticket_id: n(ref), note: text, hiddenfromuser: false, outcome: "Note" }]) });
  },
  async getState(call, base, c, ref, m) {
    const a = await authed(call, base, c); if ("fail" in a) return { res: a.fail, state: "ticket_unknown" };
    const res = await call({ method: "GET", url: u(base, `/api/Tickets/${encodeURIComponent(ref)}`), headers: a.headers });
    if (res.status === 404) return { res, state: "ticket_missing" };
    if (!res.ok) return { res, state: "ticket_unknown" };
    const closed = m.statusIds.resolved !== undefined ? String(res.json?.status_id) === m.statusIds.resolved : res.json?.status_id === 9;   // 9 = Closed in a default Halo tenant
    return { res, state: closed ? "ticket_closed" : "ticket_open" };
  },
  async setState(call, base, c, ref, to, m) {
    const a = await authed(call, base, c); if ("fail" in a) return a.fail;
    const sid = to === "resolved" ? n(m.statusIds.resolved) ?? 9 : n(m.statusIds.open) ?? 1;
    return call({ method: "POST", url: u(base, "/api/Tickets"), headers: a.headers, body: JSON.stringify([{ id: n(ref), status_id: sid }]) });
  },
};
