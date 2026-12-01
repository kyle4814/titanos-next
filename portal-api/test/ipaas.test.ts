import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { make } from "./harness.ts";
import { sha256Hex } from "../src/util.ts";
import { ipaasRoute, hooksFromWebhookService, IPAAS_SCOPE, TAG, type HookBackend, type HookInfo, type WebhookServiceLike } from "../src/ipaas.ts";
import { IPAAS_EVENTS, IPAAS_API_VERSION, sampleEnvelope } from "../src/ipaas_events.ts";
import type { Deps } from "../src/service.ts";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
type H = ReturnType<typeof make>;

// An in-memory HookBackend that behaves like the webhooks layer for the parts the door depends on: per-account rows, a description, a secret shown once.
class FakeHooks implements HookBackend {
  rows: { accountId: string; id: string; url: string; description: string; eventTypes: string[] }[] = [];
  n = 0;
  async create(_d: Deps, a: { id: string }, i: { url: string; eventTypes: string[]; description: string }) {
    if (!i.url.startsWith("https://")) throw Object.assign(new Error("x"), { status: 400, code: "invalid_url" });
    const id = `whe_${++this.n}`;
    this.rows.push({ accountId: a.id, id, url: i.url, description: i.description, eventTypes: i.eventTypes });
    return { id, secret: "whsec_TESTSECRETTESTSECRETTESTSECRET00", created_at: "2026-12-01T00:00:00.000Z" };
  }
  async list(_d: Deps, a: { id: string }): Promise<HookInfo[]> { return this.rows.filter((r) => r.accountId === a.id).map((r) => ({ id: r.id, url: r.url, description: r.description, status: "active" })); }
  async remove(_d: Deps, a: { id: string }, id: string) { this.rows = this.rows.filter((r) => !(r.accountId === a.id && r.id === id)); }
}

async function setup(scopes: string[] = [IPAAS_SCOPE], email = "ip@example.com.au") {
  const h = make();
  const hooks = new FakeHooks();
  (h.deps as Deps & { ipaasHooks?: HookBackend }).ipaasHooks = hooks;
  const s = await h.login(email);
  const key = await mintKey(h, s.account.id, scopes);
  return { h, hooks, session: s.session, accountId: s.account.id as string, key: key.key, keyId: key.id };
}
let keyN = 0;
async function mintKey(h: H, accountId: string, scopes: string[]) {
  const key = "tk_" + (++keyN).toString(16).padStart(48, "0");
  const id = `key_t${keyN}`;
  await h.store.putKey({ id, accountId, hash: await sha256Hex(key), prefix: key.slice(0, 11), scopes, createdAt: h.clock.t });
  return { key, id };
}
const call = (h: H, method: string, path: string, o: { key?: string; body?: unknown; headers?: Record<string, string> } = {}) => h.req(method, path, { token: o.key, body: o.body, headers: o.headers });

test("events and samples are public, cover every event, and match the envelope shape", async () => {
  const { h } = await setup();
  const r = await h.j(await call(h, "GET", "/v1/ipaas/events"));
  assert.equal(r.api_version, IPAAS_API_VERSION);
  assert.equal(r.events.length, IPAAS_EVENTS.length);
  for (const e of IPAAS_EVENTS) {
    const res = await call(h, "GET", `/v1/ipaas/samples/${e.type}`);
    assert.equal(res.status, 200, e.type);
    const [s] = await h.j(res);
    assert.deepEqual(s, JSON.parse(JSON.stringify(sampleEnvelope(e))));
    for (const k of ["id", "type", "api_version", "created", "account_id", "data", "seq"]) assert.ok(k in s, `${e.type} sample lacks ${k}`);
    assert.equal(s.type, e.type);
    assert.equal(!!s.domain, e.scope === "domain");
  }
  assert.equal((await call(h, "GET", "/v1/ipaas/samples/not.an.event")).status, 404);
  assert.equal((await call(h, "GET", "/v1/ipaas/samples/webhook.test")).status, 404, "the test ping is not a subscribable event");
  assert.equal((await call(h, "POST", "/v1/ipaas/events")).status, 405);
});

test("firing_today tells the truth: only events something emits are true", async () => {
  const { h } = await setup();
  const r = await h.j(await call(h, "GET", "/v1/ipaas/events"));
  const on = r.events.filter((e: any) => e.firing_today).map((e: any) => e.type);
  assert.deepEqual(on, IPAAS_EVENTS.filter((e) => e.emitted).map((e) => e.type));
  assert.ok(on.length < IPAAS_EVENTS.length, "most events are not emitted yet and must not claim to be");
});

test("integrations/_source/events.json equals the TypeScript list byte for byte", () => {
  const j = JSON.parse(readFileSync(`${ROOT}/integrations/_source/events.json`, "utf8"));
  assert.deepEqual(j, JSON.parse(JSON.stringify({ apiVersion: IPAAS_API_VERSION, events: IPAAS_EVENTS })));
});

test("when the webhooks catalogue exists it must agree with the iPaaS event list (types and emitted flags)", async () => {
  const f = `${ROOT}/portal-api/src/webhooks/catalogue.ts`;
  if (!existsSync(f)) return;   // base without the webhooks layer: the pin switches on the moment it merges
  const cat = await import(f);
  assert.deepEqual(IPAAS_EVENTS.map((e) => e.type), cat.EVENT_CATALOGUE.map((e: any) => e.type));
  assert.deepEqual(IPAAS_EVENTS.map((e) => e.emitted), cat.EVENT_CATALOGUE.map((e: any) => e.emitted));
  assert.equal(IPAAS_API_VERSION, cat.API_VERSION);
});

test("auth: no credential, a session, a wrong key, a revoked key and a key without webhooks:manage are all refused", async () => {
  const s = await setup();
  const { h } = s;
  const body = { target_url: "https://hooks.example.net/a", event: "finding.opened", platform: "zapier" };
  assert.equal((await call(h, "POST", "/v1/ipaas/hooks", { body })).status, 401);
  assert.equal((await call(h, "POST", "/v1/ipaas/hooks", { key: s.session, body })).status, 401, "a session token is not a key");
  assert.equal((await call(h, "POST", "/v1/ipaas/hooks", { key: "tk_" + "0".repeat(48), body })).status, 401);
  const weak = await mintKey(h, s.accountId, ["domains:read", "events:read"]);
  const r = await call(h, "POST", "/v1/ipaas/hooks", { key: weak.key, body });
  assert.equal(r.status, 403);
  assert.equal((await r.json() as any).code, "insufficient_scope");
  for (const [m, p] of [["GET", "/v1/ipaas/hooks"], ["DELETE", "/v1/ipaas/hooks/whe_1"]] as const) assert.equal((await call(h, m, p, { key: weak.key })).status, 403, `${m} ${p}`);
  assert.equal(s.hooks.rows.length, 0, "a refused call creates nothing");
  const row = await h.store.keyByHash(await sha256Hex(s.key));
  await h.store.putKey({ ...row!, revokedAt: h.clock.t });
  const revoked = await call(h, "POST", "/v1/ipaas/hooks", { key: s.key, body });
  assert.equal(revoked.status, 401);
  assert.equal(revoked.headers.get("content-type"), "application/problem+json");
  assert.match(revoked.headers.get("www-authenticate") ?? "", /Bearer/);
});

test("with no webhooks backend wired the door answers 503 and creates nothing", async () => {
  const h = make();
  const s = await h.login("nb@example.com.au");
  const k = await mintKey(h, s.account.id, [IPAAS_SCOPE]);
  for (const [m, p, body] of [["POST", "/v1/ipaas/hooks", { target_url: "https://x.example.net/h", event: "finding.opened" }], ["GET", "/v1/ipaas/hooks", undefined], ["DELETE", "/v1/ipaas/hooks/whe_1", undefined]] as const) {
    const r = await call(h, m, p, { key: k.key, body });
    assert.equal(r.status, 503, `${m} ${p}`);
    assert.equal((await r.json() as any).code, "hooks_unavailable");
  }
});

test("subscribe: 201 with the secret once, a Location URL, a tagged description, one event type", async () => {
  const s = await setup();
  const r = await call(s.h, "POST", "/v1/ipaas/hooks", { key: s.key, body: { target_url: "https://hooks.zapier.example/abc", event: "finding.opened", platform: "zapier" } });
  assert.equal(r.status, 201);
  const b = await r.json() as any;
  assert.match(b.secret, /^whsec_/);
  assert.equal(b.event, "finding.opened");
  assert.equal(r.headers.get("location"), `https://api.test/v1/ipaas/hooks/${b.id}`);
  assert.deepEqual(s.hooks.rows[0].eventTypes, ["finding.opened"]);
  assert.equal(s.hooks.rows[0].description, `${TAG}zapier:finding.opened`);
  const list = await s.h.j(await call(s.h, "GET", "/v1/ipaas/hooks", { key: s.key }));
  assert.equal(list.hooks.length, 1);
  assert.equal(JSON.stringify(list).includes("whsec_"), false, "the secret never appears again");
  assert.deepEqual({ event: list.hooks[0].event, platform: list.hooks[0].platform }, { event: "finding.opened", platform: "zapier" });
});

test("subscribe by path takes the event from the URL (Power Automate shape) and defaults the platform", async () => {
  const s = await setup();
  const r = await call(s.h, "POST", "/v1/ipaas/hooks/scan.completed", { key: s.key, body: { target_url: "https://prod.pa.example/hook" } });
  assert.equal(r.status, 201);
  assert.equal(s.hooks.rows[0].description, `${TAG}other:scan.completed`);
  assert.equal((await call(s.h, "POST", "/v1/ipaas/hooks/nope.event", { key: s.key, body: { target_url: "https://prod.pa.example/hook" } })).status, 400);
});

test("subscribe validation: bad event, test ping, bad platform, bad URL, bad body, wrong content type, oversize", async () => {
  const s = await setup();
  const url = "https://hooks.example.net/x";
  const cases: [unknown, number, string][] = [
    [{ target_url: url }, 400, "invalid_event"],
    [{ target_url: url, event: "*" }, 400, "invalid_event"],
    [{ target_url: url, event: "finding.*" }, 400, "invalid_event"],
    [{ target_url: url, event: "webhook.test" }, 400, "invalid_event"],
    [{ target_url: url, event: "finding.opened", platform: "evil" }, 400, "invalid_platform"],
    [{ event: "finding.opened" }, 400, "invalid_target_url"],
    [{ target_url: 5, event: "finding.opened" }, 400, "invalid_target_url"],
    [{ target_url: "https://a.example/" + "x".repeat(2100), event: "finding.opened" }, 400, "invalid_target_url"],
    [{ target_url: "http://insecure.example/x", event: "finding.opened" }, 400, "invalid_url"],   // refused by the backend (the real one runs the SSRF guard)
  ];
  for (const [body, status, code] of cases) {
    const r = await call(s.h, "POST", "/v1/ipaas/hooks", { key: s.key, body });
    assert.equal(r.status, status, JSON.stringify(body).slice(0, 80));
    assert.equal((await r.json() as any).code, code);
  }
  assert.equal(s.hooks.rows.length, 0);
  const direct = (body: string, ct: string | null) => ipaasRoute(new Request("https://api.test/v1/ipaas/hooks", { method: "POST", headers: { authorization: `Bearer ${s.key}`, ...(ct ? { "content-type": ct } : {}) }, body }), "/v1/ipaas/hooks", s.h.deps);
  assert.equal((await direct("{}", null)).status, 415);
  assert.equal((await direct("{}", "text/plain")).status, 415);
  assert.equal((await direct("{not json", "application/json")).status, 400);
  assert.equal((await direct(JSON.stringify({ pad: "x".repeat(5000) }), "application/json")).status, 413);
});

test("subscribe counts the attempt (the per-IP brake) and a refused call still counts", async () => {
  const s = await setup();
  const scopes: string[] = [];
  const route = (body: unknown, key = s.key) => ipaasRoute(new Request("https://api.test/v1/ipaas/hooks", { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" }, body: JSON.stringify(body) }), "/v1/ipaas/hooks", s.h.deps, async (sc) => { scopes.push(sc); });
  assert.equal((await route({ target_url: "https://a.example/h", event: "finding.opened" })).status, 201);
  assert.equal((await route({ target_url: "https://a.example/h", event: "nope" })).status, 400);
  assert.deepEqual(scopes, ["ipaas_hook", "ipaas_hook"]);
  const unauth = await route({ target_url: "https://a.example/h", event: "finding.opened" }, "tk_" + "f".repeat(48));
  assert.equal(unauth.status, 401);
  assert.equal(scopes.length, 2, "an unauthenticated call is refused before it is counted against a quota");
});

test("a throttle fault from the counter fails closed (nothing is created)", async () => {
  const s = await setup();
  const r = await ipaasRoute(new Request("https://api.test/v1/ipaas/hooks", { method: "POST", headers: { authorization: `Bearer ${s.key}`, "content-type": "application/json" }, body: JSON.stringify({ target_url: "https://a.example/h", event: "finding.opened" }) }), "/v1/ipaas/hooks", s.h.deps, async () => { throw new Error("throttle down"); });
  assert.equal(r.status, 500);
  assert.equal(s.hooks.rows.length, 0);
});

test("unsubscribe: removes only a hook this door created, only on the caller's own account", async () => {
  const s = await setup();
  const mk = async (key: string, event: string) => (await s.h.j(await call(s.h, "POST", "/v1/ipaas/hooks", { key, body: { target_url: "https://h.example/x", event, platform: "make" } }))).id as string;
  const mine = await mk(s.key, "scan.completed");
  // a console-made endpoint (no ipaas tag) on the same account, and another account's hook
  s.hooks.rows.push({ accountId: s.accountId, id: "whe_console", url: "https://c.example/x", description: "my own server", eventTypes: ["*"] });
  const other = await s.h.login("other@example.com.au");
  const ok = await mintKey(s.h, other.account.id, [IPAAS_SCOPE]);
  const theirs = await mk(ok.key, "scan.completed");
  assert.equal((await call(s.h, "DELETE", "/v1/ipaas/hooks/whe_console", { key: s.key })).status, 404, "never removes a console endpoint");
  assert.equal((await call(s.h, "DELETE", `/v1/ipaas/hooks/${theirs}`, { key: s.key })).status, 404, "cross-account id looks like a missing one");
  assert.equal(s.hooks.rows.some((r) => r.id === theirs), true);
  assert.equal((await call(s.h, "DELETE", `/v1/ipaas/hooks/${mine}`, { key: s.key })).status, 200);
  assert.equal(s.hooks.rows.some((r) => r.id === mine), false);
  assert.equal((await call(s.h, "DELETE", `/v1/ipaas/hooks/${mine}`, { key: s.key })).status, 404, "a second unsubscribe is a clean 404");
  const list = await s.h.j(await call(s.h, "GET", "/v1/ipaas/hooks", { key: s.key }));
  assert.deepEqual(list.hooks, [], "the console endpoint is not listed either");
});

test("unknown paths and methods", async () => {
  const s = await setup();
  assert.equal((await call(s.h, "GET", "/v1/ipaas/nope", { key: s.key })).status, 404);
  assert.equal((await call(s.h, "PUT", "/v1/ipaas/hooks", { key: s.key })).status, 405);
  assert.equal((await call(s.h, "GET", "/v1/ipaas/hooks/a/b/c", { key: s.key })).status, 404);
  assert.equal((await call(s.h, "GET", "/v1/ipaas/hooks/whe_1", { key: s.key })).status, 405);
});

test("hooksFromWebhookService maps the webhooks service shape and passes its refusals through", async () => {
  const calls: string[] = [];
  const svc: WebhookServiceLike = {
    async createEndpoint(_d, _a, input) { calls.push(JSON.stringify(input)); return { id: "whe_9", secret: "whsec_x" }; },
    async listEndpoints() { return { endpoints: [{ id: "whe_9", url: "https://h.example/x", description: "ipaas:n8n:finding.opened", status: "active", created_at: "2026-12-01T00:00:00.000Z" }] }; },
    async deleteEndpoint(_d, _a, id) { calls.push(`delete ${id}`); },
  };
  const be = hooksFromWebhookService(svc);
  const h = make();
  const a = { id: "acc_1", email: "a@b.c", seat: "owner" as const, createdAt: 0 };
  assert.equal((await be.create(h.deps, a, { url: "https://h.example/x", eventTypes: ["finding.opened"], description: "ipaas:n8n:finding.opened" })).id, "whe_9");
  assert.deepEqual(JSON.parse(calls[0]), { url: "https://h.example/x", event_types: ["finding.opened"], description: "ipaas:n8n:finding.opened" });
  assert.equal((await be.list(h.deps, a))[0].description, "ipaas:n8n:finding.opened");
  await be.remove(h.deps, a, "whe_9");
  assert.equal(calls[1], "delete whe_9");
});

test("source scan: the door makes no network call of its own and wires no secret into a log", () => {
  const src = readFileSync(`${ROOT}/portal-api/src/ipaas.ts`, "utf8");
  assert.equal(/\bfetch\s*\(/.test(src), false, "all outbound traffic belongs to the webhooks layer's guarded sender");
  assert.equal(/console\.|d\.log/.test(src), false);
});

test("the index registers the door above any generic /v1 router, so it is reachable through handle()", async () => {
  const { h } = await setup();
  const r = await call(h, "GET", "/v1/ipaas/events");
  assert.equal(r.status, 200);
  const idx = readFileSync(`${ROOT}/portal-api/src/index.ts`, "utf8");
  const a = idx.indexOf("IPAAS_PATH.test(path)"), b = idx.indexOf("V1_PATH.test(path)");
  assert.ok(a > 0);
  assert.ok(b < 0 || a < b, "ipaas must be registered before the generic v1 router");
});
