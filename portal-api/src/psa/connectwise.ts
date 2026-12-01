// ConnectWise Manage (REST, service tickets). Review date 2026-12-01, basis recorded in docs/psa/connectwise.md.
// Auth: Basic base64("<companyId>+<publicKey>:<privateKey>") plus the `clientId` header. Never logged.
import type { PsaCreds, PsaDriver, PsaMapping, PsaTarget, TicketDraft } from "./types.ts";

const API = "/v4_6_release/apis/3.0";
const need = (c: any, ks: string[]): PsaCreds | string => { for (const k of ks) if (typeof c?.[k] !== "string" || !c[k].trim() || c[k].length > 200) return `invalid_${k}`; return Object.fromEntries(ks.map((k) => [k, c[k].trim()])); };
export const cwAuth = (c: PsaCreds) => ({
  authorization: "Basic " + btoa(`${c.companyId}+${c.publicKey}:${c.privateKey}`),
  clientId: c.clientId, accept: "application/json", "content-type": "application/json",
});
const num = (s: string | undefined) => (s !== undefined && /^\d+$/.test(s) ? Number(s) : undefined);
const id = (s: string | undefined) => (num(s) !== undefined ? { id: num(s) } : undefined);
const url = (base: string, p: string) => base.replace(/\/+$/, "") + API + p;

export const connectwise: PsaDriver = {
  kind: "connectwise",
  validateCreds: (c) => need(c, ["companyId", "publicKey", "privateKey", "clientId"]),
  validateTarget: (t: PsaTarget) => (!/^\d+$/.test(t.companyId ?? "") ? "invalid_companyId" : !/^\d+$/.test(t.boardId ?? "") ? "board_required" : null),
  testConnection: (call, base, c) => call({ method: "GET", url: url(base, "/system/info"), headers: cwAuth(c) }),
  async createTicket(call, base, c, d: TicketDraft, m: PsaMapping) {
    const body: Record<string, unknown> = { summary: d.title, initialDescription: d.body, company: id(d.target.companyId), board: id(d.target.boardId) };
    if (id(d.priorityId)) body.priority = id(d.priorityId);
    if (id(d.target.ticketTypeId)) body.type = id(d.target.ticketTypeId);
    if (id(d.target.sourceId)) body.source = id(d.target.sourceId);
    if (id(m.statusIds.open)) body.status = id(m.statusIds.open);
    const res = await call({ method: "POST", url: url(base, "/service/tickets"), headers: cwAuth(c), body: JSON.stringify(body) });
    return { res, ref: res.ok && res.json?.id != null ? String(res.json.id) : undefined };
  },
  addNote: (call, base, c, ref, text) => call({ method: "POST", url: url(base, `/service/tickets/${encodeURIComponent(ref)}/notes`), headers: cwAuth(c), body: JSON.stringify({ text, detailDescriptionFlag: true, internalAnalysisFlag: false }) }),
  async getState(call, base, c, ref, m) {
    const res = await call({ method: "GET", url: url(base, `/service/tickets/${encodeURIComponent(ref)}?fields=id,status,closedFlag`), headers: cwAuth(c) });
    if (res.status === 404) return { res, state: "ticket_missing" };
    if (!res.ok) return { res, state: "ticket_unknown" };
    const closed = res.json?.closedFlag === true || (m.statusIds.resolved !== undefined && String(res.json?.status?.id) === m.statusIds.resolved);
    return { res, state: closed ? "ticket_closed" : "ticket_open" };
  },
  setState(call, base, c, ref, to, m) {
    const sid = to === "resolved" ? m.statusIds.resolved : m.statusIds.open;
    return call({ method: "PATCH", url: url(base, `/service/tickets/${encodeURIComponent(ref)}`), headers: cwAuth(c), body: JSON.stringify([{ op: "replace", path: "status", value: id(sid) }]) });
  },
};
