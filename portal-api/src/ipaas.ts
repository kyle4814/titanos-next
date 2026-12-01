// iPaaS door: the small key-authenticated surface that Zapier (REST Hooks), Make (dedicated webhooks), n8n (webhook trigger) and Power Automate
// (webhook trigger) call to subscribe a platform URL to ONE TITANOS event, plus public sample payloads. Registered in src/index.ts with ONE line.
//   GET    /v1/ipaas/events                 public   the event types, whether anything fires them today, and a sample link
//   GET    /v1/ipaas/samples/{type}         public   [one sample envelope] (the shape Zapier and Make want for trigger test data)
//   GET    /v1/ipaas/hooks                  key, webhooks:manage   the subscriptions this door created (not the console's own endpoints)
//   POST   /v1/ipaas/hooks                  key, webhooks:manage   {target_url, event, platform?}  -> 201 {id, event, platform, secret}, Location header
//   POST   /v1/ipaas/hooks/{event}          same, event taken from the path (Power Automate needs one path per trigger)
//   DELETE /v1/ipaas/hooks/{id}             key, webhooks:manage   unsubscribe (Zapier, Make and n8n call this; Power Automate calls the Location URL)
// This module owns no storage and no delivery: it delegates to the signed-webhook layer through the HookBackend seam (hooksFromWebhookService
// adapts src/webhooks/service.ts). With no backend wired the routes answer 503 hooks_unavailable. They never pretend. Keys only, never a session:
// a platform holds a key, and the console already has the Webhooks page for people.
import type { Deps } from "./service.ts";
import { HttpError } from "./util.ts";
import type { Account } from "./store.ts";
import { authenticateKey } from "./agent/mcp.ts";
import { json, text } from "./http.ts";
import { IPAAS_API_VERSION, IPAAS_EVENTS, ipaasEvent, sampleEnvelope } from "./ipaas_events.ts";

export const IPAAS_PATH = /^\/v1\/ipaas(\/|$)/;
export const IPAAS_SCOPE = "webhooks:manage";
export const PLATFORMS = ["zapier", "make", "n8n", "power-automate", "other"] as const;
export type Platform = (typeof PLATFORMS)[number];
export const TAG = "ipaas:";   // every endpoint this door creates carries this description prefix; the door only lists and removes those

export interface HookInfo { id: string; url: string; description: string; status?: string; created_at?: string | null }
export interface HookBackend {
  create(d: Deps, a: Account, input: { url: string; eventTypes: string[]; description: string }): Promise<{ id: string; secret: string; created_at?: string | null }>;
  list(d: Deps, a: Account): Promise<HookInfo[]>;
  remove(d: Deps, a: Account, id: string): Promise<void>;
}
// The shape of src/webhooks/service.ts that this adapter needs (createEndpoint, listEndpoints, deleteEndpoint). Wiring, once that layer is merged:
//   (deps as Deps & { ipaasHooks?: HookBackend }).ipaasHooks = hooksFromWebhookService({ createEndpoint, listEndpoints, deleteEndpoint })
export interface WebhookServiceLike {
  createEndpoint(d: Deps, a: Account, input: Record<string, unknown>): Promise<{ id: string; secret: string; created_at?: string | null }>;
  listEndpoints(d: Deps, a: Account): Promise<{ endpoints: { id: string; url: string; description: string; status?: string; created_at?: string | null }[] }>;
  deleteEndpoint(d: Deps, a: Account, id: string): Promise<unknown>;
}
export function hooksFromWebhookService(s: WebhookServiceLike): HookBackend {
  return {
    async create(d, a, i) { const r = await s.createEndpoint(d, a, { url: i.url, event_types: i.eventTypes, description: i.description }); return { id: r.id, secret: r.secret, created_at: r.created_at }; },
    async list(d, a) { return (await s.listEndpoints(d, a)).endpoints.map((e) => ({ id: e.id, url: e.url, description: e.description, status: e.status, created_at: e.created_at })); },
    async remove(d, a, id) { await s.deleteEndpoint(d, a, id); },
  };
}
const backendOf = (d: Deps): HookBackend | undefined => (d as Deps & { ipaasHooks?: HookBackend }).ipaasHooks;

const PROBLEM_TITLES: Record<number, string> = { 400: "Bad request", 401: "Unauthenticated", 402: "Payment required", 403: "Forbidden", 404: "Not found", 405: "Method not allowed", 409: "Conflict", 413: "Body too large", 415: "Unsupported media type", 429: "Too many requests", 503: "Unavailable" };
function problem(status: number, code: string, extra: Record<string, unknown> = {}, headers: Record<string, string> = {}): Response {
  return text(JSON.stringify({ type: "about:blank", title: PROBLEM_TITLES[status] ?? "Error", status, code, ...extra }), "application/problem+json", headers, status);
}
const fail = (e: unknown): Response => {
  if (e instanceof HttpError) return problem(e.status, e.code, {}, e.status === 401 ? { "www-authenticate": 'Bearer realm="titanos-api"' } : {});
  return problem(500, "internal");   // never the message: it may hold a URL or a path
};

const MAX_BODY = 4 * 1024;
async function readBody(req: Request): Promise<Record<string, unknown>> {
  const raw = await req.text();
  if (raw.length > MAX_BODY) throw new HttpError(413, "body_too_large");
  if (!/^application\/(?:[\w.+-]+\+)?json\s*(?:;|$)/i.test((req.headers.get("content-type") ?? "").trim())) throw new HttpError(415, "unsupported_media_type");
  try { const j = JSON.parse(raw || "{}"); return j && typeof j === "object" && !Array.isArray(j) ? (j as Record<string, unknown>) : {}; } catch { throw new HttpError(400, "invalid_json"); }
}
const tagOf = (platform: string, event: string) => `${TAG}${platform}:${event}`;
const parseTag = (desc: string): { platform: string; event: string } | null => {
  if (!desc.startsWith(TAG)) return null;
  const [platform, ...rest] = desc.slice(TAG.length).split(":");
  return platform && rest.length ? { platform, event: rest.join(":") } : null;
};

async function authed(d: Deps, req: Request): Promise<Account> {
  const auth = await authenticateKey(d, req.headers.get("authorization"));   // revoked key, deleted account and non-key tokens are all null
  if (!auth) throw new HttpError(401, "unauthenticated");
  if (!auth.key.scopes.includes(IPAAS_SCOPE)) throw new HttpError(403, "insufficient_scope");
  return auth.account;
}

export async function ipaasRoute(req: Request, path: string, d: Deps, count: (scope: string) => Promise<void> = async () => {}): Promise<Response> {
  try { return await dispatch(req, path, d, count); } catch (e) { return fail(e); }
}

async function dispatch(req: Request, path: string, d: Deps, count: (scope: string) => Promise<void>): Promise<Response> {
  const m = req.method, seg = path.replace(/\/+$/, "").split("/").filter(Boolean);   // ["v1","ipaas",...]
  const base = new URL(req.url).origin;
  if (seg.length === 3 && seg[2] === "events") {
    if (m !== "GET") throw new HttpError(405, "method_not_allowed");
    return json({ api_version: IPAAS_API_VERSION, events: IPAAS_EVENTS.map((e) => ({ type: e.type, summary: e.summary, firing_today: e.emitted, sample_url: `${base}/v1/ipaas/samples/${e.type}` })) });
  }
  if (seg.length === 4 && seg[2] === "samples") {
    if (m !== "GET") throw new HttpError(405, "method_not_allowed");
    const e = ipaasEvent(decodeURIComponent(seg[3]));
    if (!e) throw new HttpError(404, "not_found");
    return json([sampleEnvelope(e)]);
  }
  if (seg[2] !== "hooks" || seg.length > 4) throw new HttpError(404, "not_found");

  if (seg.length === 3 && m === "GET") {
    const a = await authed(d, req);
    const be = backendOf(d); if (!be) throw new HttpError(503, "hooks_unavailable");
    const hooks = (await be.list(d, a)).flatMap((h) => { const t = parseTag(h.description); return t ? [{ id: h.id, event: t.event, platform: t.platform, target_url: h.url, status: h.status ?? "active", created_at: h.created_at ?? null }] : []; });
    return json({ hooks });
  }
  if ((seg.length === 3 || seg.length === 4) && m === "POST") {
    const a = await authed(d, req);
    const be = backendOf(d); if (!be) throw new HttpError(503, "hooks_unavailable");
    await count("ipaas_hook");
    const b = await readBody(req);
    const event = seg.length === 4 ? decodeURIComponent(seg[3]) : b.event;
    if (typeof event !== "string" || !ipaasEvent(event)) throw new HttpError(400, "invalid_event");
    const platform = b.platform ?? "other";
    if (typeof platform !== "string" || !(PLATFORMS as readonly string[]).includes(platform)) throw new HttpError(400, "invalid_platform");
    const url = b.target_url;
    if (typeof url !== "string" || url.length === 0 || url.length > 2048) throw new HttpError(400, "invalid_target_url");
    const r = await be.create(d, a, { url, eventTypes: [event], description: tagOf(platform, event) });   // the webhooks layer vets the URL (https, public host, no redirect) and may refuse with 400, 402 or 409
    const res = json({ id: r.id, event, platform, secret: r.secret, created_at: r.created_at ?? null, note: "The secret is shown once. Deliveries are signed with the Standard Webhooks scheme." }, 201);
    res.headers.set("location", `${base}/v1/ipaas/hooks/${encodeURIComponent(r.id)}`);
    return res;
  }
  if (seg.length === 4 && m === "DELETE") {
    const a = await authed(d, req);
    const be = backendOf(d); if (!be) throw new HttpError(503, "hooks_unavailable");
    const id = decodeURIComponent(seg[3]);
    const mine = (await be.list(d, a)).find((h) => h.id === id && parseTag(h.description));   // never removes an endpoint this door did not create
    if (!mine) throw new HttpError(404, "not_found");
    await be.remove(d, a, id);
    return json({ ok: true });
  }
  throw new HttpError(405, "method_not_allowed");
}
