// PSA ticket push page (lane psa). Pure controller: no React, no "@/" imports, so portal-api/test can drive it against the real
// /psa routes. Credentials are typed into a form field, sent once over the API and never kept in controller state afterwards.
export type CallFn = (method: string, path: string, body?: Record<string, unknown>) => Promise<any>;
export type PsaKind = "connectwise" | "autotask" | "halopsa";
export interface Field { key: string; label: string; secret?: boolean; hint?: string }
export const KINDS: Record<PsaKind, { name: string; baseHint: string; creds: Field[]; target: Field[]; statusNote: string; needsBase: boolean }> = {
  connectwise: {
    name: "ConnectWise Manage", baseHint: "https://na.myconnectwise.net", needsBase: true,
    creds: [{ key: "companyId", label: "Company id (the one you sign in with)" }, { key: "publicKey", label: "Public API key" }, { key: "privateKey", label: "Private API key", secret: true }, { key: "clientId", label: "Client id (from the ConnectWise developer site)" }],
    target: [{ key: "companyId", label: "Company id" }, { key: "boardId", label: "Service board id" }, { key: "ticketTypeId", label: "Type id (optional)" }, { key: "sourceId", label: "Source id (optional)" }],
    statusNote: "ConnectWise needs the id of the status to use when a ticket is reopened and when it is resolved.",
  },
  autotask: {
    name: "Autotask PSA", baseHint: "Leave blank and we find your zone from the API user name", needsBase: false,
    creds: [{ key: "username", label: "API user name" }, { key: "secret", label: "API secret", secret: true }, { key: "integrationCode", label: "Integration code" }],
    target: [{ key: "companyId", label: "Company id" }, { key: "queueId", label: "Queue id" }, { key: "ticketTypeId", label: "Ticket type id (optional)" }, { key: "sourceId", label: "Source id (optional)" }],
    statusNote: "Leave blank to use the standard New and Complete statuses.",
  },
  halopsa: {
    name: "HaloPSA", baseHint: "https://yourcompany.halopsa.com", needsBase: true,
    creds: [{ key: "clientId", label: "Application client id" }, { key: "clientSecret", label: "Application client secret", secret: true }],
    target: [{ key: "companyId", label: "Client id" }, { key: "ticketTypeId", label: "Ticket type id" }, { key: "queueId", label: "Team id (optional)" }, { key: "sourceId", label: "Source id (optional)" }],
    statusNote: "Leave blank to use the standard New and Closed statuses.",
  },
};
export const KIND_IDS = Object.keys(KINDS) as PsaKind[];
export const SEVERITIES = ["critical", "high", "medium", "low"] as const;
export type Sev = (typeof SEVERITIES)[number];

export interface MappingRow { domain: string; companyId: string; boardId: string; queueId: string; ticketTypeId: string; sourceId: string }
export interface MappingForm { rows: MappingRow[]; priority: Record<Sev, string>; openStatus: string; resolvedStatus: string; resolveOnFixed: boolean; reopenOnRegressed: boolean }
export interface ConnRow { id: string; kind: PsaKind; name: string; baseUrl: string; status: "active" | "failed" | "paused"; lastOkAt: number | null; lastError: string | null; mapping: any }
export type Status = "idle" | "loading" | "ready" | "closed" | "signedout" | "error";
export interface PsaState { status: Status; connections: ConnRow[]; message: string; preview: { id: string; wouldDo: string; draft?: any; requests: { method: string; url: string; body?: unknown }[] } | null; tickets: { findingId: string; domain: string; ticketRef: string | null; state: string }[] }

export const PSA_TEXT: Record<string, string> = {
  psa_unavailable: "Ticket push is not open yet. Email {EMAIL} and we will set you up by hand.",
  seal_unavailable: "Ticket push is not open yet. Email {EMAIL} and we will set you up by hand.",
  unauthenticated: "Please sign in again.",
  connection_limit: "You already have 3 connections. Remove one first.",
  invalid_kind: "Choose ConnectWise Manage, Autotask PSA or HaloPSA.",
  https_required: "The address must start with https://.",
  invalid_url: "That address does not look right.",
  host_not_allowed: "That address is not allowed. Use the public address of your PSA.",
  ip_literal_not_allowed: "Use the PSA's host name, not an IP address.",
  host_unresolvable: "We could not find that address. Check the spelling.",
  userinfo_not_allowed: "Remove the user name and password from the address.",
  port_not_allowed: "Only the standard secure port is allowed.",
  zone_discovery_failed: "We could not find your Autotask zone. Check the API user name or enter the address by hand.",
  invalid_domain: "Enter a domain such as client.com.au, or * to cover every domain.",
  invalid_companyId: "The company id must be a number from your PSA.",
  board_required: "Enter the service board id.", queue_required: "Enter the queue id.", ticket_type_required: "Enter the ticket type id.",
  resolved_status_required: "Enter the status id to use when a ticket is resolved, or switch resolving off.",
  open_status_required: "Enter the status id to use when a ticket is reopened, or switch reopening off.",
  invalid_priorityMap: "Priority ids must be numbers.", invalid_statusIds: "Status ids must be numbers.",
  too_many_domains: "A connection can map up to 200 domains.",
  not_found: "That connection was not found.",
  auth_rejected: "The PSA rejected the credentials. Check the keys and try again.",
};
const FALLBACK = "Something went wrong. Try again or email {EMAIL}.";
export function psaErrorText(e: unknown, email: string): string {
  const code = (e as { code?: string })?.code;
  const t = typeof code === "string" ? PSA_TEXT[code] ?? (/^invalid_/.test(code) ? "Check the highlighted field: " + code.replace(/^invalid_/, "") + " is not valid." : FALLBACK) : "Could not reach the server. Try again or email {EMAIL}.";
  return t.replace("{EMAIL}", email);
}
const isClosed = (e: unknown) => { const x = e as { status?: number; code?: string }; return x?.status === 503 || x?.code === "store_unavailable" || x?.code === "psa_unavailable"; };
const isSignedOut = (e: unknown) => (e as { status?: number })?.status === 401;

export const emptyRow = (): MappingRow => ({ domain: "", companyId: "", boardId: "", queueId: "", ticketTypeId: "", sourceId: "" });
export function formFromMapping(m: any): MappingForm {
  const rows: MappingRow[] = Object.entries(m?.domains ?? {}).map(([domain, t]: [string, any]) => ({ domain, companyId: t.companyId ?? "", boardId: t.boardId ?? "", queueId: t.queueId ?? "", ticketTypeId: t.ticketTypeId ?? "", sourceId: t.sourceId ?? "" }));
  const p = m?.priorityMap ?? {};
  return { rows: rows.length ? rows : [emptyRow()], priority: { critical: p.critical ?? "", high: p.high ?? "", medium: p.medium ?? "", low: p.low ?? "" }, openStatus: m?.statusIds?.open ?? "", resolvedStatus: m?.statusIds?.resolved ?? "", resolveOnFixed: m?.resolveOnFixed !== false, reopenOnRegressed: m?.reopenOnRegressed !== false };
}
export function mappingBody(f: MappingForm): Record<string, unknown> {
  const domains: Record<string, Record<string, string>> = {};
  for (const r of f.rows) {
    const d = r.domain.trim().toLowerCase(); if (!d) continue;
    const t: Record<string, string> = {};
    for (const k of ["companyId", "boardId", "queueId", "ticketTypeId", "sourceId"] as const) if (r[k].trim()) t[k] = r[k].trim();
    domains[d] = t;
  }
  const priorityMap: Record<string, string> = {}; for (const s of SEVERITIES) if (f.priority[s].trim()) priorityMap[s] = f.priority[s].trim();
  const statusIds: Record<string, string> = {}; if (f.openStatus.trim()) statusIds.open = f.openStatus.trim(); if (f.resolvedStatus.trim()) statusIds.resolved = f.resolvedStatus.trim();
  return { domains, priorityMap, statusIds, resolveOnFixed: f.resolveOnFixed, reopenOnRegressed: f.reopenOnRegressed };
}
const toRow = (c: any): ConnRow => ({ id: String(c.id), kind: c.kind, name: String(c.name ?? ""), baseUrl: String(c.baseUrl ?? ""), status: c.status, lastOkAt: c.lastOkAt ?? null, lastError: c.lastError ?? null, mapping: c.mapping ?? {} });

export class PsaController {
  state: PsaState = { status: "idle", connections: [], message: "", preview: null, tickets: [] };
  private subs = new Set<() => void>();
  private call: CallFn; private email: string; private signedIn: () => boolean;
  constructor(call: CallFn, email: string, signedIn: () => boolean) { this.call = call; this.email = email; this.signedIn = signedIn; }
  subscribe = (fn: () => void) => { this.subs.add(fn); return () => { this.subs.delete(fn); }; };
  getState = () => this.state;
  private set(p: Partial<PsaState>) { this.state = { ...this.state, ...p }; this.subs.forEach((f) => f()); }
  private fail(e: unknown) {
    if (isClosed(e)) return this.set({ status: "closed", connections: [], message: psaErrorText({ code: "psa_unavailable" }, this.email) });
    if (isSignedOut(e)) return this.set({ status: "signedout", connections: [], message: "" });
    this.set({ message: psaErrorText(e, this.email), status: this.state.status === "loading" ? "error" : this.state.status });
  }
  async load(keepMessage = false) {
    if (!this.signedIn()) return this.set({ status: "signedout", connections: [], message: "" });
    this.set({ status: "loading" });
    try {
      const r = await this.call("GET", "/psa/connections"); const t = await this.call("GET", "/psa/tickets");
      this.set({ status: "ready", connections: (r.connections as any[]).map(toRow), tickets: (t.tickets as any[]).map((x) => ({ findingId: x.findingId, domain: x.domain, ticketRef: x.ticketRef, state: x.state })), ...(keepMessage ? {} : { message: "" }) });
    } catch (e) { this.fail(e); }
  }
  async create(kind: PsaKind, name: string, baseUrl: string, credentials: Record<string, string>) {
    if (this.state.status === "closed") return false;
    this.set({ message: "" });
    try {
      const body: Record<string, unknown> = { kind, name, credentials }; if (baseUrl.trim()) body.baseUrl = baseUrl.trim();
      const c = await this.call("POST", "/psa/connections", body);
      this.set({ message: "Connection saved. Test it, then map your domains." });
      await this.load(true); return String(c.id);
    } catch (e) { this.fail(e); return false; }
  }
  async saveMapping(id: string, form: MappingForm) {
    try { await this.call("PUT", `/psa/connections/${id}/mapping`, mappingBody(form)); this.set({ message: "Mapping saved." }); await this.load(true); return true; }
    catch (e) { this.fail(e); return false; }
  }
  async test(id: string) {
    try { await this.call("POST", `/psa/connections/${id}/test`); this.set({ message: "Connected. The PSA accepted the credentials." }); await this.load(true); return true; }
    catch (e) { const code = (e as { code?: string })?.code; this.fail(code ? e : { code: "auth_rejected" }); await this.load(true); return false; }
  }
  async preview(id: string, type: string, domain: string) {
    try { const p = await this.call("POST", `/psa/connections/${id}/preview`, { type, ...(domain.trim() ? { domain: domain.trim() } : {}) }); this.set({ preview: { id, wouldDo: String(p.wouldDo), draft: p.draft, requests: p.requests ?? [] }, message: "" }); }
    catch (e) { this.fail(e); }
  }
  async remove(id: string) {
    try { await this.call("DELETE", `/psa/connections/${id}`); this.set({ message: "Connection removed.", preview: null }); await this.load(true); }
    catch (e) { this.fail(e); }
  }
}
