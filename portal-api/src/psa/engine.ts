// PSA ticket engine. Input: one public event envelope (architecture 2.4). Output: one result per connection, shaped for the
// delivery engine's driver contract {ok, retry, status, snippet}. Rules (architecture 3.7):
//  - finding.opened creates ONE ticket per open episode (psa_ticket_link claimed first, so a replay or a retry cannot double-create);
//  - finding.fixed adds a note and (setting) resolves; finding.regressed reopens or adds a note;
//  - a ticket a human reopened is never closed again; a human-closed ticket is never reopened by a fixed event;
//  - 401 or 403 marks the connection failed and fires onConnectionFailed exactly once; 429, 5xx, timeouts and network errors retry.
import { openSecret, SealError, type SealKeyring } from "../enterprise/seal.ts";
import { buildDraft, domainOf, findingIdOf, fixedNote, regressedNote, targetFor } from "./content.ts";
import { autotask } from "./autotask.ts";
import { connectwise } from "./connectwise.ts";
import { halopsa } from "./halopsa.ts";
import type { Call, LinkState, PsaConnection, PsaCreds, PsaDriver, PsaEvent, PsaHttpResult, PsaKind, TicketLink } from "./types.ts";
import type { PsaStore } from "./store.ts";

export const DRIVERS: Record<PsaKind, PsaDriver> = { connectwise, autotask, halopsa };
export const CLAIM_STALE_MS = 5 * 60_000;
export interface PsaDeps { store: PsaStore; sealKeys?: SealKeyring; call: Call; now: () => number; onConnectionFailed?: (c: PsaConnection, reason: string) => void | Promise<void> }
export type PsaAction = "created" | "noted" | "resolved" | "reopened" | "noop" | "skipped" | "failed";
export interface PsaResult { connectionId: string; kind: PsaKind; ok: boolean; action: PsaAction; retry?: boolean; retryAfterMs?: number; status?: number; snippet?: string; error?: string; ticketRef?: string }
export const sealContext = (accountId: string, id: string) => `${accountId}|psa|${id}`;
const PERMANENT_NET = new Set(["https_required", "host_not_allowed", "host_unresolvable", "ip_literal_not_allowed", "invalid_url", "port_not_allowed", "userinfo_not_allowed", "redirect_refused", "fragment_not_allowed", "query_not_allowed"]);

export async function openCreds(d: PsaDeps, c: PsaConnection): Promise<PsaCreds | string> {
  if (!d.sealKeys) return "seal_unavailable";
  try { return JSON.parse(await openSecret(d.sealKeys, c.configSealed, sealContext(c.accountId, c.id))); } catch (e) { return e instanceof SealError ? "seal_unavailable" : "creds_unreadable"; }
}

async function markFailed(d: PsaDeps, c: PsaConnection, reason: string): Promise<void> {
  const cur = await d.store.getConnection(c.accountId, c.id);
  if (!cur || cur.status === "failed") return;                       // already flagged: the event fires once
  await d.store.updateConnection(c.accountId, c.id, { status: "failed", lastError: reason, updatedAt: d.now() });
  try { await d.onConnectionFailed?.({ ...cur, status: "failed", lastError: reason }, reason); } catch { /* an alert failure never breaks delivery */ }
}

// Turn one failed HTTP call into a result. Auth failures are permanent and flag the connection; throttling and server faults retry.
async function failure(d: PsaDeps, c: PsaConnection, r: PsaHttpResult): Promise<PsaResult> {
  const base = { connectionId: c.id, kind: c.kind, ok: false as const, action: "failed" as const, status: r.status || undefined, snippet: r.snippet };
  if (r.status === 401 || r.status === 403) { await markFailed(d, c, `auth_rejected_${r.status}`); return { ...base, retry: false, error: "auth_rejected" }; }
  if (r.networkError && PERMANENT_NET.has(r.networkError)) { await markFailed(d, c, r.networkError); return { ...base, retry: false, error: r.networkError }; }
  if (r.status === 0 || r.status === 429 || r.status >= 500) return { ...base, retry: true, retryAfterMs: r.retryAfterMs, error: r.networkError ?? `http_${r.status}` };
  return { ...base, retry: false, error: `http_${r.status}` };      // other 4xx: our request was refused, retrying the same bytes will not help
}
const done = (c: PsaConnection, action: PsaAction, extra: Partial<PsaResult> = {}): PsaResult => ({ connectionId: c.id, kind: c.kind, ok: true, action, ...extra });
const retryLater = (c: PsaConnection, error: string): PsaResult => ({ connectionId: c.id, kind: c.kind, ok: false, action: "failed", retry: true, error });

async function patch(d: PsaDeps, l: TicketLink, p: { ticketRef?: string | null; lastKnownState?: LinkState; lastEventId?: string | null }): Promise<boolean> {
  const at = Math.max(d.now(), l.updatedAt + 1);
  if (!(await d.store.casLink(l.accountId, l.connectionId, l.findingId, l.updatedAt, { ...p, updatedAt: at }))) return false;
  Object.assign(l, p, { updatedAt: at });
  return true;
}

// Create path shared by opened, regressed-without-ticket and a recreated missing ticket.
async function create(d: PsaDeps, c: PsaConnection, drv: PsaDriver, creds: PsaCreds, e: PsaEvent, link: TicketLink | null): Promise<PsaResult> {
  const draft = buildDraft(e, c.mapping);
  if (!draft) return done(c, "skipped", { error: "no_mapping" });
  const bad = drv.validateTarget(draft.target);
  if (bad) return { connectionId: c.id, kind: c.kind, ok: false, action: "failed", retry: false, error: bad };
  const now = d.now();
  let mine: TicketLink;
  if (!link) {
    mine = { connectionId: c.id, accountId: c.accountId, findingId: draft.findingId, domain: draft.domain, ticketRef: null, lastKnownState: "creating", lastEventId: null, createdAt: now, updatedAt: now };
    if (!(await d.store.claimLink(mine))) return retryLater(c, "claim_lost");         // another worker is creating this very ticket
  } else {
    mine = link;
    if (!(await patch(d, mine, { lastKnownState: "creating", ticketRef: null }))) return retryLater(c, "claim_lost");
  }
  const { res, ref } = await drv.createTicket(d.call, c.baseUrl, creds, draft, c.mapping);
  if (!res.ok || !ref) {
    const definite = res.status > 0 && !res.networkError;                          // an HTTP answer means no ticket exists: release the claim
    if (definite) await patch(d, mine, { lastKnownState: "missing" });
    if (res.ok) return { connectionId: c.id, kind: c.kind, ok: false, action: "failed", retry: false, status: res.status, snippet: res.snippet, error: "no_ticket_ref" };
    return failure(d, c, res);
  }
  await patch(d, mine, { ticketRef: ref, lastKnownState: "open", lastEventId: e.id });
  await d.store.updateConnection(c.accountId, c.id, { lastOkAt: d.now(), lastError: null });
  return done(c, "created", { ticketRef: ref, status: res.status });
}

async function onOpened(d: PsaDeps, c: PsaConnection, drv: PsaDriver, creds: PsaCreds, e: PsaEvent): Promise<PsaResult> {
  const fid = findingIdOf(e);
  const link = await d.store.getLink(c.accountId, c.id, fid);
  if (!link) return create(d, c, drv, creds, e, null);
  if (link.lastKnownState === "creating") {
    if (d.now() - link.updatedAt < CLAIM_STALE_MS) return retryLater(c, "create_in_progress");
    return create(d, c, drv, creds, e, link);                                       // a crashed worker left the claim: take it over
  }
  if (link.lastKnownState === "missing") return create(d, c, drv, creds, e, link);
  if (link.lastKnownState === "resolved") return onRegressed(d, c, drv, creds, e);  // a new episode of a closed finding behaves like a regression
  return done(c, "noop");                                                           // open or human_reopened: one ticket per open episode
}

async function note(d: PsaDeps, c: PsaConnection, drv: PsaDriver, creds: PsaCreds, ref: string, text: string): Promise<PsaHttpResult> { return drv.addNote(d.call, c.baseUrl, creds, ref, text); }

async function onFixed(d: PsaDeps, c: PsaConnection, drv: PsaDriver, creds: PsaCreds, e: PsaEvent): Promise<PsaResult> {
  const link = await d.store.getLink(c.accountId, c.id, findingIdOf(e));
  if (!link || !link.ticketRef || link.lastKnownState === "creating") return done(c, "noop", { error: "no_ticket" });
  if (link.lastEventId === e.id) return done(c, "noop");                           // a replay of an event already applied
  const ref = link.ticketRef;
  const st = await drv.getState(d.call, c.baseUrl, creds, ref, c.mapping);
  if (st.state === "ticket_unknown") return failure(d, c, st.res);
  if (st.state === "ticket_missing") { await patch(d, link, { lastKnownState: "missing", lastEventId: e.id }); return done(c, "noop", { error: "ticket_missing" }); }
  let action: PsaAction = "noted";
  if (st.state === "ticket_open") {
    const humanReopened = link.lastKnownState === "resolved" || link.lastKnownState === "human_reopened";
    if (humanReopened) { if (link.lastKnownState !== "human_reopened" && !(await patch(d, link, { lastKnownState: "human_reopened" }))) return retryLater(c, "state_conflict"); }
    else if (c.mapping.resolveOnFixed && (c.kind !== "connectwise" || c.mapping.statusIds.resolved !== undefined)) {
      const r = await drv.setState(d.call, c.baseUrl, creds, ref, "resolved", c.mapping);
      if (!r.ok) return failure(d, c, r);
      if (!(await patch(d, link, { lastKnownState: "resolved" }))) return retryLater(c, "state_conflict");
      action = "resolved";
    }
  } else if (link.lastKnownState === "open") {
    if (!(await patch(d, link, { lastKnownState: "resolved" }))) return retryLater(c, "state_conflict");   // a human closed it: record, never reopen
  }
  const n = await note(d, c, drv, creds, ref, fixedNote(e));
  if (!n.ok) return failure(d, c, n);
  await patch(d, link, { lastEventId: e.id });
  return done(c, action, { ticketRef: ref, status: n.status });
}

async function onRegressed(d: PsaDeps, c: PsaConnection, drv: PsaDriver, creds: PsaCreds, e: PsaEvent): Promise<PsaResult> {
  const link = await d.store.getLink(c.accountId, c.id, findingIdOf(e));
  if (!link || !link.ticketRef || link.lastKnownState === "missing" || link.lastKnownState === "creating") {
    if (link?.lastKnownState === "creating" && d.now() - link.updatedAt < CLAIM_STALE_MS) return retryLater(c, "create_in_progress");
    return create(d, c, drv, creds, e, link);
  }
  if (link.lastEventId === e.id) return done(c, "noop");
  const ref = link.ticketRef;
  const st = await drv.getState(d.call, c.baseUrl, creds, ref, c.mapping);
  if (st.state === "ticket_unknown") return failure(d, c, st.res);
  if (st.state === "ticket_missing") return create(d, c, drv, creds, e, link);
  let action: PsaAction = "noted";
  if (st.state === "ticket_closed" && c.mapping.reopenOnRegressed && (c.kind !== "connectwise" || c.mapping.statusIds.open !== undefined)) {
    const r = await drv.setState(d.call, c.baseUrl, creds, ref, "open", c.mapping);
    if (!r.ok) return failure(d, c, r);
    action = "reopened";
  }
  if (!(await patch(d, link, { lastKnownState: "open" }))) return retryLater(c, "state_conflict");
  const n = await note(d, c, drv, creds, ref, regressedNote(e));
  if (!n.ok) return failure(d, c, n);
  await patch(d, link, { lastEventId: e.id });
  return done(c, action, { ticketRef: ref, status: n.status });
}

export async function handleForConnection(d: PsaDeps, c: PsaConnection, e: PsaEvent): Promise<PsaResult> {
  if (c.status !== "active") return done(c, "skipped", { error: `connection_${c.status}` });
  if (!targetFor(c.mapping, domainOf(e), e.tenant_id)) return done(c, "skipped", { error: "no_mapping" });
  const creds = await openCreds(d, c);
  if (typeof creds === "string") return { connectionId: c.id, kind: c.kind, ok: false, action: "failed", retry: creds === "seal_unavailable", error: creds };
  const drv = DRIVERS[c.kind];
  if (e.type === "finding.opened") return onOpened(d, c, drv, creds, e);
  if (e.type === "finding.fixed") return onFixed(d, c, drv, creds, e);
  if (e.type === "finding.regressed") return onRegressed(d, c, drv, creds, e);
  return done(c, "skipped", { error: "event_not_handled" });
}

// The driver entry the delivery engine calls: every connection of the event's account, results aggregated.
export async function handleEvent(d: PsaDeps, e: PsaEvent): Promise<{ ok: boolean; retry: boolean; results: PsaResult[] }> {
  const out: PsaResult[] = [];
  if (typeof e?.account_id !== "string" || !e.account_id) return { ok: false, retry: false, results: out };
  for (const c of await d.store.listConnections(e.account_id)) out.push(await handleForConnection(d, c, e));
  return { ok: out.every((r) => r.ok), retry: out.some((r) => !r.ok && r.retry), results: out };
}

export async function testConnection(d: PsaDeps, c: PsaConnection): Promise<{ ok: boolean; status: number; error?: string }> {
  const creds = await openCreds(d, c);
  if (typeof creds === "string") return { ok: false, status: 0, error: creds };
  const r = await DRIVERS[c.kind].testConnection(d.call, c.baseUrl, creds);
  if (r.ok) { await d.store.updateConnection(c.accountId, c.id, { status: "active", lastOkAt: d.now(), lastError: null, updatedAt: d.now() }); return { ok: true, status: r.status }; }
  if (r.status === 401 || r.status === 403) await markFailed(d, c, `auth_rejected_${r.status}`);
  return { ok: false, status: r.status, error: r.networkError ?? (r.status === 401 || r.status === 403 ? "auth_rejected" : `http_${r.status}`) };
}

// Dry run: what this event would send, built with a capturing Call so the preview can never drift from the real request. Headers
// (which carry the credentials) are dropped; dummy credentials are used, the stored ones are never opened.
export async function preview(c: PsaConnection, e: PsaEvent): Promise<{ wouldDo: string; draft?: unknown; requests: { method: string; url: string; body?: unknown }[] }> {
  const drv = DRIVERS[c.kind], reqs: { method: string; url: string; body?: unknown }[] = [];
  const cap: Call = async (r) => { let b: unknown; try { b = r.body ? JSON.parse(r.body) : undefined; } catch { b = "(form body hidden)"; } if (!/\/auth\/token$/.test(r.url)) reqs.push({ method: r.method, url: r.url, body: b }); return { ok: true, status: 200, snippet: "", json: /\/auth\/token$/.test(r.url) ? { access_token: "preview" } : { id: 0, itemId: 0 } }; };
  const creds: PsaCreds = Object.fromEntries(["companyId", "publicKey", "privateKey", "clientId", "username", "secret", "integrationCode", "clientSecret"].map((k) => [k, "preview"]));
  if (e.type === "finding.opened" || e.type === "finding.regressed") {
    const draft = buildDraft(e, c.mapping);
    if (!draft) return { wouldDo: "Nothing: no mapping covers this domain.", requests: [] };
    const bad = drv.validateTarget(draft.target);
    if (bad) return { wouldDo: `Nothing yet: the mapping is incomplete (${bad}).`, requests: [] };
    await drv.createTicket(cap, c.baseUrl, creds, draft, c.mapping);
    return { wouldDo: `Create one ticket if none is open for ${draft.findingId}, otherwise add a note.`, draft: { title: draft.title, body: draft.body, priorityId: draft.priorityId, target: draft.target }, requests: reqs };
  }
  if (e.type === "finding.fixed") {
    if (!targetFor(c.mapping, domainOf(e), e.tenant_id)) return { wouldDo: "Nothing: no mapping covers this domain.", requests: [] };
    await drv.addNote(cap, c.baseUrl, creds, "TICKET_REF", fixedNote(e));
    if (c.mapping.resolveOnFixed) await drv.setState(cap, c.baseUrl, creds, "TICKET_REF", "resolved", c.mapping);
    return { wouldDo: c.mapping.resolveOnFixed ? "Add a proof note and resolve the ticket, unless a person reopened it." : "Add a proof note only.", requests: reqs };
  }
  return { wouldDo: "Nothing: this event type does not touch tickets.", requests: [] };
}
