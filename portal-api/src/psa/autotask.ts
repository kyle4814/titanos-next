// Autotask PSA (REST). Review date 2026-12-01, basis in docs/psa/autotask.md.
// Auth: headers UserName, Secret and ApiIntegrationCode on every call. The REST host depends on the customer's zone, found with
// the zoneInformation call; `base_url` holds the zone URL (https://webservicesN.autotask.net/ATServicesRest/V1.0) once known.
import type { PsaCreds, PsaDriver, PsaMapping, PsaTarget, TicketDraft } from "./types.ts";

export const ZONE_DISCOVERY = "https://webservices.autotask.net/ATServicesRest/V1.0/zoneInformation";
const need = (c: any, ks: string[]): PsaCreds | string => { for (const k of ks) if (typeof c?.[k] !== "string" || !c[k].trim() || c[k].length > 200) return `invalid_${k}`; return Object.fromEntries(ks.map((k) => [k, c[k].trim()])); };
export const atAuth = (c: PsaCreds) => ({ UserName: c.username, Secret: c.secret, ApiIntegrationCode: c.integrationCode, accept: "application/json", "content-type": "application/json" });
const n = (s: string | undefined) => (s !== undefined && /^\d+$/.test(s) ? Number(s) : undefined);
const u = (base: string, p: string) => base.replace(/\/+$/, "") + p;
const DUE_MS = 3 * 86_400_000;   // Autotask requires a due date; three days is a default the MSP can change in their workflow rules

export const autotask: PsaDriver = {
  kind: "autotask",
  validateCreds: (c) => need(c, ["username", "secret", "integrationCode"]),
  validateTarget: (t: PsaTarget) => (!/^\d+$/.test(t.companyId ?? "") ? "invalid_companyId" : !/^\d+$/.test(t.queueId ?? "") ? "queue_required" : null),
  testConnection: (call, base, c) => call({ method: "GET", url: u(base, "/Version"), headers: atAuth(c) }),
  async createTicket(call, base, c, d: TicketDraft, m: PsaMapping) {
    const body: Record<string, unknown> = { companyID: n(d.target.companyId), title: d.title, description: d.body.slice(0, 8000), queueID: n(d.target.queueId), status: n(m.statusIds.open) ?? 1, priority: n(d.priorityId) ?? 2, dueDateTime: new Date(Date.now() + DUE_MS).toISOString() };
    if (n(d.target.ticketTypeId) !== undefined) body.ticketType = n(d.target.ticketTypeId);
    if (n(d.target.sourceId) !== undefined) body.source = n(d.target.sourceId);
    const res = await call({ method: "POST", url: u(base, "/Tickets"), headers: atAuth(c), body: JSON.stringify(body) });
    const ref = res.ok ? (res.json?.itemId ?? res.json?.item?.id) : undefined;
    return { res, ref: ref != null ? String(ref) : undefined };
  },
  addNote: (call, base, c, ref, text) => call({ method: "POST", url: u(base, `/Tickets/${encodeURIComponent(ref)}/Notes`), headers: atAuth(c), body: JSON.stringify({ ticketID: n(ref), title: "TITANOS update", description: text.slice(0, 32000), noteType: 1, publish: 1 }) }),
  async getState(call, base, c, ref, m) {
    const res = await call({ method: "GET", url: u(base, `/Tickets/${encodeURIComponent(ref)}`), headers: atAuth(c) });
    if (res.status === 404 || (res.ok && !res.json?.item)) return { res, state: "ticket_missing" };
    if (!res.ok) return { res, state: "ticket_unknown" };
    const st = String(res.json.item.status);
    const closed = m.statusIds.resolved !== undefined ? st === m.statusIds.resolved : st === "5";   // 5 = Complete in a default Autotask tenant
    return { res, state: closed ? "ticket_closed" : "ticket_open" };
  },
  setState(call, base, c, ref, to, m) {
    const sid = to === "resolved" ? n(m.statusIds.resolved) ?? 5 : n(m.statusIds.open) ?? 1;
    return call({ method: "PATCH", url: u(base, "/Tickets"), headers: atAuth(c), body: JSON.stringify({ id: n(ref), status: sid }) });
  },
};
