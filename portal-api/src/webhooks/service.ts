// Signed outbound webhooks: endpoint CRUD, event fan-out, delivery with backoff, replay, health. Delivery is at-least-once; receivers
// dedupe on webhook-id (the event id, stable across retries and replays). docs/INTEGRATIONS_ARCHITECTURE.md section 3.2.
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import type { D1Like } from "../env.ts";
import { PRODUCTS } from "../catalogue.ts";
import { randomToken } from "../util.ts";
import { sealSecret, openSecret, type SealKeyring } from "../enterprise/seal.ts";
import { API_VERSION, EVENT_TYPES, TEST_EVENT, isKnownEvent, matchesEvent, validEventFilter } from "./catalogue.ts";
import { newSecret, signatureHeader } from "./sign.ts";
import { dohAddresses, parseWebhookUrl, safePost, vetHost, type HostResolver, type SendResult } from "./safe_fetch.ts";
import { WebhookStore, type DeliveryRow, type EndpointRow } from "./store.ts";

export const LIMITS = { maxEndpoints: 20, freeEndpoints: 1, maxPayloadBytes: 256 * 1024, maxFilterEntries: 50, rotateOverlapMs: 24 * 3_600_000, failDaysToDisable: 5, retentionMs: 30 * 86_400_000, bulkReplayMax: 1000, inlineReplay: 10, tickMaxAttempts: 25, tickPerEndpoint: 3, leaseMs: 30_000 };
// Gap AFTER attempt n (1-based) before attempt n+1: +30 s, +5 min, +30 min, +2 h, +6 h, +12 h, +24 h = 8 attempts over about 44.6 hours. EXAMPLE values, config.
export const BACKOFF_MS = [30_000, 300_000, 1_800_000, 7_200_000, 21_600_000, 43_200_000, 86_400_000];
export const MAX_ATTEMPTS = BACKOFF_MS.length + 1;

export interface WebhookDeps {
  db: D1Like; seal: SealKeyring; now: () => number;
  fetchFn?: typeof fetch; resolve?: HostResolver;
  notifyOwner?: (accountId: string, subject: string, text: string) => Promise<void>;
  log?: (line: string) => void;
}
interface Ctx { store: WebhookStore; wh: WebhookDeps; send: { fetchFn: typeof fetch; resolve: HostResolver }; now: number }
function ctxOf(wh: WebhookDeps): Ctx {
  const fetchFn: typeof fetch = wh.fetchFn ?? ((...a) => fetch(...a));
  return { store: new WebhookStore(wh.db), wh, send: { fetchFn, resolve: wh.resolve ?? dohAddresses(fetchFn) }, now: wh.now() };
}
const need = (d: Deps): WebhookDeps => { if (!d.webhooks) throw new HttpError(503, "webhooks_unavailable"); return d.webhooks; };
const iso = (ms: number | null) => (ms === null ? null : new Date(ms).toISOString());
const aad = (accountId: string, endpointId: string) => `${accountId}|webhook|${endpointId}`;
const dlvId = () => randomToken("dlv", 12);

export function publicEndpoint(e: EndpointRow) {
  return {
    id: e.id, url: e.url, description: e.description, event_types: e.eventTypes, domain_filter: e.domainFilter, status: e.status, disabled_reason: e.disabledReason,
    failing_since: iso(e.firstFailAt), last_success_at: iso(e.lastSuccessAt), previous_secret_active_until: e.prevSecretSealed && e.prevExpiresAt ? iso(e.prevExpiresAt) : null,
    api_version: e.apiVersion, created_at: iso(e.createdAt), updated_at: iso(e.updatedAt),
  };
}
export function publicDelivery(r: DeliveryRow) {
  return {
    id: r.id, endpoint_id: r.targetId, event_id: r.eventId, event_type: r.eventType, state: r.state, attempt: r.attempt, thin: r.thin,
    next_attempt_at: r.state === "pending" ? iso(r.nextAttemptAt) : null, last_status: r.lastStatus, last_error: r.lastError, replay_of: r.replayOf,
    created_at: iso(r.createdAt), delivered_at: iso(r.deliveredAt),
  };
}

// Paid seat = a live monitor subscription (the same notion owner/service.ts monitorEntitled uses, without the per-domain filter).
async function paidSeat(d: Deps, a: Account): Promise<boolean> {
  for (const s of await d.store.subscriptionsFor(a.id)) {
    if (s.cancelledAt && s.cancelledAt <= d.now()) continue;
    if (PRODUCTS[s.productId]?.kind !== "monitor") continue;
    if ((await d.store.purchaseById(s.purchaseId))?.status === "paid") return true;
  }
  return false;
}

async function checkUrl(c: Ctx, raw: unknown): Promise<string> {
  const p = parseWebhookUrl(raw);
  if (!p.ok) throw new HttpError(400, p.reason);
  const v = await vetHost(p.host, c.send.resolve);
  if (!v.ok) throw new HttpError(400, v.reason);
  return p.url.toString();
}
function cleanTypes(v: unknown): string[] {
  if (v === undefined) return ["*"];
  if (!Array.isArray(v) || v.length === 0 || v.length > LIMITS.maxFilterEntries) throw new HttpError(400, "invalid_event_types");
  const out = [...new Set(v)];
  if (!out.every(validEventFilter)) throw new HttpError(400, "invalid_event_types");
  return out as string[];
}
async function cleanDomains(d: Deps, a: Account, v: unknown): Promise<string[]> {
  if (v === undefined) return [];
  if (!Array.isArray(v) || v.length > LIMITS.maxFilterEntries || !v.every((x) => typeof x === "string")) throw new HttpError(400, "invalid_domain_filter");
  const out = [...new Set(v as string[])];
  for (const id of out) { const row = await d.store.domainById(id); if (!row || row.accountId !== a.id) throw new HttpError(400, "invalid_domain_filter"); }
  return out;
}
const cleanDescription = (v: unknown): string => {
  if (v === undefined) return "";
  if (typeof v !== "string" || v.length > 200) throw new HttpError(400, "invalid_description");
  return v.trim();
};

export async function createEndpoint(d: Deps, a: Account, input: Record<string, unknown>) {
  const wh = need(d), c = ctxOf(wh);
  const url = await checkUrl(c, input.url);
  const eventTypes = cleanTypes(input.event_types), domainFilter = await cleanDomains(d, a, input.domain_filter), description = cleanDescription(input.description);
  const have = await c.store.countEndpoints(a.id);
  if (have >= LIMITS.maxEndpoints) throw new HttpError(409, "endpoint_limit");
  if (have >= LIMITS.freeEndpoints && !(await paidSeat(d, a))) throw new HttpError(402, "paid_seat_required");
  const id = randomToken("whe", 12), secret = newSecret(), now = d.now();
  const row: EndpointRow = {
    id, accountId: a.id, tenantId: null, url, description, eventTypes, domainFilter, secretSealed: await sealSecret(wh.seal, secret, aad(a.id, id)),
    prevSecretSealed: null, prevExpiresAt: null, status: "active", disabledReason: null, firstFailAt: null, lastSuccessAt: null, apiVersion: API_VERSION, createdAt: now, updatedAt: now,
  };
  await c.store.insertEndpoint(row);
  return { ...publicEndpoint(row), secret };   // the one time the secret is shown
}
export async function listEndpoints(d: Deps, a: Account) {
  const c = ctxOf(need(d));
  return { endpoints: (await c.store.endpoints(a.id)).map(publicEndpoint), limits: { max_endpoints: LIMITS.maxEndpoints, free_endpoints: LIMITS.freeEndpoints } };
}
async function mine(c: Ctx, a: Account, id: string): Promise<EndpointRow> {
  const e = await c.store.endpoint(a.id, id);
  if (!e) throw new HttpError(404, "not_found");
  return e;
}
export async function getEndpoint(d: Deps, a: Account, id: string) { const c = ctxOf(need(d)); return publicEndpoint(await mine(c, a, id)); }

export async function updateEndpoint(d: Deps, a: Account, id: string, input: Record<string, unknown>) {
  const wh = need(d), c = ctxOf(wh), e = await mine(c, a, id);
  const p: Parameters<WebhookStore["updateEndpoint"]>[2] = {};
  if (input.url !== undefined) p.url = await checkUrl(c, input.url);
  if (input.description !== undefined) p.description = cleanDescription(input.description);
  if (input.event_types !== undefined) p.eventTypes = cleanTypes(input.event_types);
  if (input.domain_filter !== undefined) p.domainFilter = await cleanDomains(d, a, input.domain_filter);
  let replayDead = false;
  if (input.status !== undefined) {
    if (input.status !== "active" && input.status !== "paused") throw new HttpError(400, "invalid_status");
    p.status = input.status;
    if (input.status === "active") { p.disabledReason = null; p.firstFailAt = null; replayDead = input.replay_dead === true && e.status !== "active"; }
  }
  if (Object.keys(p).length === 0) throw new HttpError(400, "nothing_to_change");
  await c.store.updateEndpoint(a.id, id, p, d.now());
  let replayed = 0;
  if (replayDead) replayed = (await replayRows(c, await c.store.deadFor(a.id, id, LIMITS.bulkReplayMax), true)).length;
  return { ...publicEndpoint((await c.store.endpoint(a.id, id))!), replayed };
}
export async function deleteEndpoint(d: Deps, a: Account, id: string) {
  const c = ctxOf(need(d)); await mine(c, a, id);
  await c.store.deleteEndpoint(a.id, id);
  return { ok: true };
}
export async function rotateSecret(d: Deps, a: Account, id: string) {
  const wh = need(d), c = ctxOf(wh), e = await mine(c, a, id);
  const secret = newSecret(), now = d.now();
  await c.store.updateEndpoint(a.id, id, { secretSealed: await sealSecret(wh.seal, secret, aad(a.id, id)), prevSecretSealed: e.secretSealed, prevExpiresAt: now + LIMITS.rotateOverlapMs }, now);
  return { ...publicEndpoint((await c.store.endpoint(a.id, id))!), secret };
}

// ---- events and delivery
export interface EmitInput { type: string; accountId: string; domainId?: string; domain?: string; data?: Record<string, unknown>; id?: string; seq?: number }
function envelope(ev: EmitInput, eventId: string, now: number, thin: boolean) {
  return { id: eventId, type: ev.type, api_version: API_VERSION, created: new Date(now).toISOString(), account_id: ev.accountId, ...(ev.domainId ? { domain: { id: ev.domainId, name: ev.domain ?? null } } : {}), data: thin ? { thin: true } : (ev.data ?? {}), ...(ev.seq !== undefined ? { seq: ev.seq } : {}) };
}
// Fan an event out to every matching active endpoint of the account. All delivery rows go in one batch (all or nothing). Re-emitting the same
// event id inserts nothing new (unique index), which is what makes crash recovery safe. Returns the new delivery ids; call attemptMany() to send.
export async function emitEvent(wh: WebhookDeps, ev: EmitInput): Promise<{ eventId: string; deliveryIds: string[] }> {
  if (!isKnownEvent(ev.type) || ev.type === TEST_EVENT) throw new Error(`unknown_event_type:${ev.type}`);
  const c = ctxOf(wh);
  const eventId = ev.id ?? randomToken("evt", 12);
  let body = JSON.stringify(envelope(ev, eventId, c.now, false)), thin = false;
  if (new TextEncoder().encode(body).length > LIMITS.maxPayloadBytes) { body = JSON.stringify(envelope(ev, eventId, c.now, true)); thin = true; }
  const rows: DeliveryRow[] = [];
  for (const e of await c.store.activeEndpoints(ev.accountId)) {
    if (!matchesEvent(e.eventTypes, ev.type)) continue;
    if (e.domainFilter.length > 0 && (!ev.domainId || !e.domainFilter.includes(ev.domainId))) continue;
    rows.push({ id: dlvId(), accountId: ev.accountId, targetKind: "webhook", targetId: e.id, eventId, eventType: ev.type, eventSeq: ev.seq ?? null, payloadJson: body, thin, state: "pending", attempt: 0, nextAttemptAt: c.now, leaseUntil: null, lastStatus: null, lastError: null, replayOf: null, createdAt: c.now, deliveredAt: null });
  }
  await c.store.insertDeliveries(rows, true);
  const kept = new Set(await c.store.existingIds(ev.accountId, rows.map((r) => r.id)));   // rows the unique index ignored (a repeat of this event id) are not reported as new
  return { eventId, deliveryIds: rows.filter((r) => kept.has(r.id)).map((r) => r.id) };
}

async function disableEndpoint(c: Ctx, e: EndpointRow, reason: string): Promise<void> {
  await c.store.updateEndpoint(e.accountId, e.id, { status: "disabled", disabledReason: reason }, c.now);
  await c.store.deadenPending(e.accountId, e.id, "endpoint_disabled");
  try {
    const ev = await emitEvent(c.wh, { type: "webhook.endpoint.disabled", accountId: e.accountId, data: { endpoint_id: e.id, reason } });
    await attemptMany(c.wh, e.accountId, ev.deliveryIds);
  } catch { c.wh.log?.("webhook disable event failed"); }
  try { await c.wh.notifyOwner?.(e.accountId, "A TITANOS webhook endpoint was switched off", `We switched off the webhook endpoint ${e.url} (${reason === "gone_410" ? "your server answered 410 Gone" : "every delivery failed for " + LIMITS.failDaysToDisable + " days"}). Nothing else changed. Turn it back on from Webhooks in your TITANOS account, and choose to replay the missed events if you want them.`); }
  catch { c.wh.log?.("webhook disable mail failed"); }
}

export async function attemptDelivery(wh: WebhookDeps, accountId: string, deliveryId: string): Promise<{ claimed: boolean; delivery: DeliveryRow | null; result?: SendResult }> {
  const c = ctxOf(wh);
  if (!(await c.store.claim(accountId, deliveryId, c.now, LIMITS.leaseMs))) return { claimed: false, delivery: await c.store.delivery(accountId, deliveryId) };
  const del = (await c.store.delivery(accountId, deliveryId))!;
  const e = await c.store.endpoint(accountId, del.targetId);
  const isTest = del.eventType === TEST_EVENT;
  const n = del.attempt + 1;
  if (!e || (e.status !== "active" && !isTest)) {
    await c.store.setState(accountId, deliveryId, "dead", e ? "endpoint_not_active" : "endpoint_deleted");
    return { claimed: true, delivery: await c.store.delivery(accountId, deliveryId) };
  }
  const secrets = [await openSecret(wh.seal, e.secretSealed, aad(accountId, e.id))];
  if (e.prevSecretSealed && e.prevExpiresAt && e.prevExpiresAt > c.now) secrets.push(await openSecret(wh.seal, e.prevSecretSealed, aad(accountId, e.id)));
  const ts = Math.floor(c.now / 1000);
  const headers: Record<string, string> = {
    "content-type": "application/json", "webhook-id": del.eventId, "webhook-timestamp": String(ts), "webhook-signature": await signatureHeader(secrets, del.eventId, ts, del.payloadJson),
    "x-titanos-delivery-attempt": String(n), ...(del.thin ? { "x-titanos-thin": "1" } : {}),
  };
  const r = await safePost(c.send, e.url, headers, del.payloadJson, wh.now);
  await c.store.addAttempt(accountId, { deliveryId, n, at: c.now, status: r.status ?? null, durationMs: r.ms, error: r.error ?? null, snippet: r.snippet });
  const fin = (state: "success" | "dead" | "pending", next: number) => c.store.finishAttempt(accountId, deliveryId, { state, attempt: n, nextAttemptAt: next, status: r.status ?? null, error: r.error ?? null, deliveredAt: state === "success" ? c.now : null });
  if (r.ok) {
    await fin("success", c.now);
    if (!isTest) await c.store.updateEndpoint(accountId, e.id, { lastSuccessAt: c.now, firstFailAt: null }, c.now);
  } else if (isTest) {
    await fin("dead", c.now);   // a ping is one try: the failure is the answer, nothing retries in the background
  } else if (r.status === 410) {
    await fin("dead", c.now);
    await disableEndpoint(c, e, "gone_410");
  } else {
    if (e.firstFailAt === null) await c.store.updateEndpoint(accountId, e.id, { firstFailAt: c.now }, c.now);
    if (n >= MAX_ATTEMPTS) await fin("dead", c.now);
    else await fin("pending", c.now + Math.max(BACKOFF_MS[n - 1], (r.retryAfterSec ?? 0) * 1000));
  }
  return { claimed: true, delivery: await c.store.delivery(accountId, deliveryId), result: r };
}
export async function attemptMany(wh: WebhookDeps, accountId: string, ids: string[]): Promise<void> {
  for (const id of ids) { try { await attemptDelivery(wh, accountId, id); } catch { wh.log?.("webhook attempt failed"); } }
}

async function replayRows(c: Ctx, rows: DeliveryRow[], tryNow: boolean): Promise<DeliveryRow[]> {
  const fresh = rows.map((r): DeliveryRow => ({ ...r, id: dlvId(), state: "pending", attempt: 0, nextAttemptAt: c.now, leaseUntil: null, lastStatus: null, lastError: null, replayOf: r.id, createdAt: c.now, deliveredAt: null }));
  await c.store.insertDeliveries(fresh);
  if (tryNow) for (const r of fresh.slice(0, LIMITS.inlineReplay)) await attemptMany(c.wh, r.accountId, [r.id]);
  return fresh;
}
export async function sendTest(d: Deps, a: Account, id: string) {
  const wh = need(d), c = ctxOf(wh), e = await mine(c, a, id);
  const eventId = randomToken("evt", 12);
  const body = JSON.stringify({ id: eventId, type: TEST_EVENT, api_version: API_VERSION, created: new Date(c.now).toISOString(), account_id: a.id, data: { message: "This is a test event from TITANOS. Nothing happened in your account.", endpoint_id: e.id } });
  const row: DeliveryRow = { id: dlvId(), accountId: a.id, targetKind: "webhook", targetId: e.id, eventId, eventType: TEST_EVENT, eventSeq: null, payloadJson: body, thin: false, state: "pending", attempt: 0, nextAttemptAt: c.now, leaseUntil: null, lastStatus: null, lastError: null, replayOf: null, createdAt: c.now, deliveredAt: null };
  await c.store.insertDeliveries([row]);
  const out = await attemptDelivery(wh, a.id, row.id);
  return { delivery: publicDelivery(out.delivery!), status: out.result?.status ?? null, error: out.result?.error ?? null, duration_ms: out.result?.ms ?? null };
}
export async function listDeliveries(d: Deps, a: Account, endpointId: string, q: { limit?: unknown; cursor?: unknown; state?: unknown }) {
  const c = ctxOf(need(d)); await mine(c, a, endpointId);
  const limit = Math.min(100, Math.max(1, Number.isInteger(Number(q.limit)) && q.limit !== null && q.limit !== undefined && q.limit !== "" ? Number(q.limit) : 25));
  let before: { createdAt: number; id: string } | undefined;
  if (typeof q.cursor === "string" && q.cursor) { const m = /^(\d{1,15}):(dlv_[0-9a-f]+)$/.exec(q.cursor); if (!m) throw new HttpError(400, "invalid_cursor"); before = { createdAt: Number(m[1]), id: m[2] }; }
  const state = q.state === undefined || q.state === null || q.state === "" ? undefined : (["pending", "inflight", "success", "dead"].includes(String(q.state)) ? (String(q.state) as DeliveryRow["state"]) : (() => { throw new HttpError(400, "invalid_state"); })());
  const rows = await c.store.deliveriesFor(a.id, endpointId, limit + 1, before, state);
  const page = rows.slice(0, limit);
  return { data: page.map(publicDelivery), next_cursor: rows.length > limit ? `${page[page.length - 1].createdAt}:${page[page.length - 1].id}` : null };
}
export async function getDelivery(d: Deps, a: Account, id: string) {
  const c = ctxOf(need(d));
  const r = await c.store.delivery(a.id, id);
  if (!r) throw new HttpError(404, "not_found");
  let payload: unknown = null; try { payload = JSON.parse(r.payloadJson); } catch { /* stored as sent */ }
  return { ...publicDelivery(r), payload, attempts: (await c.store.attempts(a.id, id)).map((x) => ({ n: x.n, at: iso(x.at), status: x.status, duration_ms: x.durationMs, error: x.error, snippet: x.snippet })) };
}
export async function replayDelivery(d: Deps, a: Account, id: string) {
  const wh = need(d), c = ctxOf(wh);
  const r = await c.store.delivery(a.id, id);
  if (!r || r.targetKind !== "webhook") throw new HttpError(404, "not_found");
  if (r.eventType === TEST_EVENT) throw new HttpError(409, "test_event_not_replayable");
  const e = await c.store.endpoint(a.id, r.targetId);
  if (!e) throw new HttpError(404, "not_found");
  if (e.status !== "active") throw new HttpError(409, "endpoint_not_active");
  const [fresh] = await replayRows(c, [r], true);
  return publicDelivery((await c.store.delivery(a.id, fresh.id))!);
}
const toMs = (v: unknown): number | null => { if (typeof v === "number" && Number.isFinite(v)) return v; if (typeof v === "string") { const t = Date.parse(v); return Number.isNaN(t) ? null : t; } return null; };
export async function replayRange(d: Deps, a: Account, endpointId: string, input: Record<string, unknown>) {
  const wh = need(d), c = ctxOf(wh), e = await mine(c, a, endpointId);
  if (e.status !== "active") throw new HttpError(409, "endpoint_not_active");
  const from = toMs(input.from), to = toMs(input.to);
  if (from === null || to === null || to < from) throw new HttpError(400, "invalid_range");
  const state = input.state === undefined ? "dead" : String(input.state);
  if (!["dead", "success"].includes(state)) throw new HttpError(400, "invalid_state");
  const rows = (await c.store.deliveriesInRange(a.id, endpointId, from, to, state as "dead" | "success", LIMITS.bulkReplayMax)).filter((r) => r.eventType !== TEST_EVENT);
  const fresh = await replayRows(c, rows, true);
  return { queued: fresh.length, max: LIMITS.bulkReplayMax };
}

// The scheduled tick: send what is due (25 a tick, 3 a endpoint, lease claimed), disable endpoints that failed for five days, drop 30 day old rows.
// Nothing runs it until a cron trigger is registered (GATE5); until then retries only happen when something calls this.
export async function webhookTick(wh: WebhookDeps, opts: { budgetMs?: number } = {}): Promise<{ attempted: number; disabled: number }> {
  const c = ctxOf(wh), t0 = Date.now(), budget = opts.budgetMs ?? 20_000;
  let attempted = 0, disabled = 0;
  const per = new Map<string, number>();
  for (const r of await c.store.due(c.now, LIMITS.tickMaxAttempts * 4)) {
    if (attempted >= LIMITS.tickMaxAttempts || Date.now() - t0 > budget) break;
    if ((per.get(r.targetId) ?? 0) >= LIMITS.tickPerEndpoint) continue;
    per.set(r.targetId, (per.get(r.targetId) ?? 0) + 1);
    try { const o = await attemptDelivery(wh, r.accountId, r.id); if (o.claimed) attempted++; } catch { wh.log?.("webhook tick attempt failed"); }
  }
  for (const x of await c.store.activeEndpointIds()) {
    const e = await c.store.endpoint(x.accountId, x.id);
    if (e && e.status === "active" && e.firstFailAt !== null && c.now - e.firstFailAt >= LIMITS.failDaysToDisable * 86_400_000) { await disableEndpoint(c, e, "failing_5_days"); disabled++; }
  }
  await c.store.purgeOlderThan(c.now - LIMITS.retentionMs);
  return { attempted, disabled };
}
export { EVENT_TYPES };
