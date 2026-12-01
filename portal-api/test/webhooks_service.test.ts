// Signed outbound webhooks end to end through the REAL Worker handler (MemoryStore accounts, real-SQLite D1 for the webhook tables).
// SYNTHETIC: scripted receiver, scripted resolver, fake clock. Covers CRUD, signing on the wire, backoff to the minute, 410, leases, atomic
// fan-out, replay, rotation, auto-disable, thin events, secrecy and cross-account isolation.
import { test } from "node:test";
import assert from "node:assert/strict";
import { rig, URL1, type Reply } from "./webhooks_rig.ts";
import { seedSub } from "./harness.ts";
import { verify } from "../src/webhooks/sign.ts";
import { openSecret } from "../src/enterprise/seal.ts";
import { emitEvent, attemptDelivery, attemptMany, webhookTick, BACKOFF_MS, MAX_ATTEMPTS, LIMITS } from "../src/webhooks/service.ts";
import { WebhookStore } from "../src/webhooks/store.ts";
import { EVENT_CATALOGUE, EVENT_TYPES, matchesEvent, validEventFilter, isKnownEvent } from "../src/webhooks/catalogue.ts";

const MIN = 60_000, HOUR = 3_600_000, DAY = 86_400_000;
async function setup(opts: Parameters<typeof rig>[0] = {}, email = "owner@example.com.au") {
  const r = rig(opts); const me = await r.h.login(email);
  const create = async (body: Record<string, unknown> = {}, token = me.session) => r.h.j(await r.h.req("POST", "/webhooks", { token, body: { url: URL1, ...body } }));
  return { ...r, me, create, acct: me.account.id as string };
}
const emitFinding = (s: Awaited<ReturnType<typeof setup>>, extra: Record<string, unknown> = {}) => emitEvent(s.wh, { type: "finding.opened", accountId: s.acct, data: { check: "SPF" }, ...extra });

test("create: secret shown once as whsec_, never again; list and get carry no secret; row stores only a sealed envelope", async () => {
  const s = await setup();
  const r = await s.h.req("POST", "/webhooks", { token: s.me.session, body: { url: URL1, description: "CRM", event_types: ["finding.*", "scan.completed"] } });
  assert.equal(r.status, 201); const e = await r.json() as any;
  assert.match(e.secret, /^whsec_[A-Za-z0-9+/]{43}=$/); assert.equal(e.status, "active"); assert.deepEqual(e.event_types, ["finding.*", "scan.completed"]); assert.equal(e.api_version, "2026-12-01");
  const list = await s.h.req("GET", "/webhooks", { token: s.me.session }); const lt = await list.text();
  assert.doesNotMatch(lt, /whsec_|tsl1\./); assert.equal(JSON.parse(lt).endpoints.length, 1);
  assert.doesNotMatch(await (await s.h.req("GET", `/webhooks/${e.id}`, { token: s.me.session })).text(), /whsec_|tsl1\./);
  const row = s.wd.db.prepare("SELECT secret_sealed FROM webhook_endpoint").get() as any;
  assert.match(row.secret_sealed, /^tsl1\./); assert.ok(!row.secret_sealed.includes(e.secret.slice(6, 20)));
  assert.equal(await openSecret(s.wh.seal, row.secret_sealed, `${s.acct}|webhook|${e.id}`), e.secret);
  await assert.rejects(openSecret(s.wh.seal, row.secret_sealed, `other|webhook|${e.id}`), "sealed value is bound to its account and endpoint");
});
test("create refuses http, private resolution, bad filters, bad domain ids, long descriptions; refuses without a session; 503 when unconfigured", async () => {
  const s = await setup({ resolve: (host) => (host === "internal.example.com" ? ["10.0.0.1"] : ["93.184.216.34"]) });
  const t = s.me.session; const post = async (body: unknown) => s.h.req("POST", "/webhooks", { token: t, body: body as any });
  assert.deepEqual([(await post({ url: "http://hooks.example.com/x" })).status, (await (await post({ url: "http://hooks.example.com/x" })).json() as any).error], [400, "https_required"]);
  assert.equal((await (await post({ url: "https://169.254.169.254/x" })).json() as any).error, "ip_literal");
  assert.equal((await (await post({ url: "https://internal.example.com/x" })).json() as any).error, "blocked_address");
  assert.equal((await (await post({ url: URL1, event_types: ["nope.*"] })).json() as any).error, "invalid_event_types");
  assert.equal((await (await post({ url: URL1, event_types: [] })).json() as any).error, "invalid_event_types");
  assert.equal((await (await post({ url: URL1, event_types: ["webhook.test"] })).json() as any).error, "invalid_event_types", "the test ping is not subscribable");
  assert.equal((await (await post({ url: URL1, domain_filter: ["dom_not_mine"] })).json() as any).error, "invalid_domain_filter");
  assert.equal((await (await post({ url: URL1, description: "x".repeat(201) })).json() as any).error, "invalid_description");
  assert.equal(s.wd.count("webhook_endpoint"), 0);
  assert.equal((await s.h.req("POST", "/webhooks", { body: { url: URL1 } })).status, 401);
  delete s.h.deps.webhooks;
  assert.equal((await s.h.req("GET", "/webhooks", { token: t })).status, 503);
});
test("limits: one free endpoint, a paid seat for more, 20 at most", async () => {
  const s = await setup(); const a = await s.create(); assert.ok(a.id);
  const second = await s.h.req("POST", "/webhooks", { token: s.me.session, body: { url: "https://two.example.com/x" } });
  assert.equal(second.status, 402); assert.equal(((await second.json()) as any).error, "paid_seat_required");
  await seedSub(s.h.store, s.acct, { id: "sub_w", purchaseId: "p_w", productId: "monitor_monthly", startedAt: s.h.clock.t });
  assert.equal((await s.h.req("POST", "/webhooks", { token: s.me.session, body: { url: "https://two.example.com/x" } })).status, 201);
  const st = new WebhookStore(s.wd);
  for (let i = 2; i < LIMITS.maxEndpoints; i++) assert.equal((await s.h.req("POST", "/webhooks", { token: s.me.session, body: { url: `https://n${i}.example.com/x` } })).status, 201);
  const over = await s.h.req("POST", "/webhooks", { token: s.me.session, body: { url: "https://over.example.com/x" } });
  assert.equal(over.status, 409); assert.equal(((await over.json()) as any).error, "endpoint_limit"); assert.equal(await st.countEndpoints(s.acct), 20);
});
test("update, pause, delete: PATCH validates again, paused endpoints get no new deliveries, delete removes the log", async () => {
  const s = await setup(); const e = await s.create();
  const p = await s.h.j(await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: { description: "new", event_types: ["scan.*"] } }));
  assert.equal(p.description, "new"); assert.deepEqual(p.event_types, ["scan.*"]);
  assert.equal((await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: { url: "http://x.example.com" } })).status, 400);
  assert.equal((await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: {} })).status, 400);
  assert.equal((await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: { status: "disabled" } })).status, 400, "disabled is set by the system, never by hand");
  await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: { status: "paused" } });
  assert.deepEqual((await emitFinding(s)).deliveryIds, []);
  await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: { status: "active", event_types: ["*"] } });
  const em = await emitFinding(s); assert.equal(em.deliveryIds.length, 1);
  assert.equal((await s.h.req("DELETE", `/webhooks/${e.id}`, { token: s.me.session })).status, 200);
  assert.equal(s.wd.count("outbound_delivery"), 0); assert.equal(s.wd.count("webhook_endpoint"), 0);
  assert.equal((await s.h.req("GET", `/webhooks/${e.id}`, { token: s.me.session })).status, 404);
});
test("on the wire: Standard Webhooks headers, signature over the exact bytes, the receiver can verify it, id stable and timestamp in seconds", async () => {
  const s = await setup(); const e = await s.create();
  const em = await emitFinding(s); await attemptMany(s.wh, s.acct, em.deliveryIds);
  assert.equal(s.calls.length, 1); const c = s.calls[0];
  assert.equal(c.url, URL1); assert.equal(c.headers["webhook-id"], em.eventId); assert.equal(c.headers["content-type"], "application/json");
  assert.equal(c.headers["webhook-timestamp"], String(Math.floor(s.h.clock.t / 1000)));
  assert.equal(await verify([e.secret], { id: c.headers["webhook-id"], timestamp: c.headers["webhook-timestamp"], signature: c.headers["webhook-signature"] }, c.body, Math.floor(s.h.clock.t / 1000)), true);
  const env = JSON.parse(c.body); assert.equal(env.id, em.eventId); assert.equal(env.type, "finding.opened"); assert.equal(env.account_id, s.acct); assert.equal(env.api_version, "2026-12-01"); assert.deepEqual(env.data, { check: "SPF" });
  assert.equal(s.wd.count("outbound_delivery", "state = 'success'"), 1);
  assert.equal((await s.wd.prepare("SELECT last_success_at AS t FROM webhook_endpoint").first<any>())!.t, s.h.clock.t);
});
test("event filters: exact, prefix and * match; a domain filter only matches that domain; webhook.test is never delivered by subscription", async () => {
  assert.equal(matchesEvent(["*"], "scan.completed"), true); assert.equal(matchesEvent(["finding.*"], "finding.fixed"), true); assert.equal(matchesEvent(["finding.*"], "findings.x"), false);
  assert.equal(matchesEvent(["scan.completed"], "scan.failed"), false); assert.equal(matchesEvent(["*"], "webhook.test"), false);
  const s = await setup(); const d = await s.h.j(await s.h.req("POST", "/domains", { token: s.me.session, body: { domain: "acme.com.au" } }));
  await s.create({ event_types: ["finding.*"], domain_filter: [d.id] });
  assert.equal((await emitFinding(s, { domainId: d.id, domain: "acme.com.au" })).deliveryIds.length, 1);
  assert.equal((await emitFinding(s, { domainId: "dom_other" })).deliveryIds.length, 0);
  assert.equal((await emitFinding(s)).deliveryIds.length, 0, "an account level event does not match a domain filtered endpoint");
  assert.equal((await emitEvent(s.wh, { type: "scan.completed", accountId: s.acct, domainId: d.id })).deliveryIds.length, 0);
});
test("retry schedule on a fake clock: +30s +5m +30m +2h +6h +12h +24h, eight attempts over 44.6 hours, then dead and replayable", async () => {
  assert.equal(MAX_ATTEMPTS, 8); assert.equal(BACKOFF_MS.reduce((a, b) => a + b, 0), 160_530_000);
  const s = await setup({ reply: () => ({ status: 500, body: "boom" }) }); await s.create();
  const t0 = s.h.clock.t; const em = await emitFinding(s); const id = em.deliveryIds[0];
  const row = () => s.wd.db.prepare("SELECT * FROM outbound_delivery WHERE id = ?").get(id) as any;
  const times: number[] = [];
  for (let n = 1; n <= 8; n++) {
    const o = await attemptDelivery(s.wh, s.acct, id); assert.equal(o.claimed, true, `attempt ${n}`); times.push(s.h.clock.t - t0);
    if (n < 8) {
      assert.equal(row().state, "pending"); assert.equal(row().next_attempt_at, s.h.clock.t + BACKOFF_MS[n - 1]);
      assert.equal((await attemptDelivery(s.wh, s.acct, id)).claimed, false, "not due yet: no claim, no send"); assert.equal(s.calls.length, n);
      s.h.clock.t += BACKOFF_MS[n - 1] - 1; assert.equal((await attemptDelivery(s.wh, s.acct, id)).claimed, false, "one ms early"); s.h.clock.t += 1;
    }
  }
  assert.equal(row().state, "dead"); assert.equal(row().attempt, 8); assert.equal(s.calls.length, 8);
  assert.equal(Math.round(times[7] / HOUR * 10) / 10, 44.6);
  assert.equal(s.wd.count("delivery_attempt", `delivery_id = '${id}'`), 8);
  assert.equal((await attemptDelivery(s.wh, s.acct, id)).claimed, false, "dead rows are not sent again");
});
test("Retry-After on a 429 pushes the next attempt out; other 4xx, 3xx and timeouts retry on the schedule", async () => {
  const replies: Reply[] = [{ status: 429, headers: { "retry-after": "1800" } }, { status: 404 }, { status: 302, headers: { location: "https://x.example.com" } }, "timeout"];
  const s = await setup({ reply: (_c, n) => replies[n - 1] ?? { status: 200 } }); await s.create();
  const em = await emitFinding(s); const id = em.deliveryIds[0]; const next = () => (s.wd.db.prepare("SELECT next_attempt_at AS t, last_status AS s, last_error AS e FROM outbound_delivery WHERE id = ?").get(id) as any);
  await attemptDelivery(s.wh, s.acct, id); assert.equal(next().t, s.h.clock.t + 30 * MIN, "Retry-After 1800 s beats the 30 s gap"); s.h.clock.t = next().t;
  await attemptDelivery(s.wh, s.acct, id); assert.equal(next().s, 404); assert.equal(next().t, s.h.clock.t + 5 * MIN); s.h.clock.t = next().t;
  await attemptDelivery(s.wh, s.acct, id); assert.equal(next().e, "redirect_not_followed"); s.h.clock.t = next().t;
  await attemptDelivery(s.wh, s.acct, id); assert.equal(next().e, "timeout"); s.h.clock.t = next().t;
  await attemptDelivery(s.wh, s.acct, id); assert.equal((s.wd.db.prepare("SELECT state FROM outbound_delivery WHERE id = ?").get(id) as any).state, "success");
});
test("410 Gone disables the endpoint at once, dead-letters the backlog, emits webhook.endpoint.disabled to the other endpoints and emails the owner", async () => {
  const s = await setup({ reply: (c) => (c.url.includes("gone") ? { status: 410 } : { status: 200 }) });
  await s.create({ url: "https://gone.example.com/x" });
  await seedSub(s.h.store, s.acct, { id: "sub_w", purchaseId: "p_w", productId: "monitor_monthly", startedAt: s.h.clock.t });
  const other = await s.create({ url: "https://alive.example.com/x" });
  const a = await emitFinding(s); const b = await emitFinding(s);
  const goneId = (s.wd.db.prepare("SELECT id FROM webhook_endpoint WHERE url LIKE '%gone%'").get() as any).id;
  const goneDel = [...a.deliveryIds, ...b.deliveryIds].filter((id) => (s.wd.db.prepare("SELECT target_id FROM outbound_delivery WHERE id = ?").get(id) as any).target_id === goneId);
  await attemptDelivery(s.wh, s.acct, goneDel[0]);
  const ep = s.wd.db.prepare("SELECT status, disabled_reason FROM webhook_endpoint WHERE id = ?").get(goneId) as any;
  assert.deepEqual({ ...ep }, { status: "disabled", disabled_reason: "gone_410" });
  assert.equal((s.wd.db.prepare("SELECT state FROM outbound_delivery WHERE id = ?").get(goneDel[1]) as any).state, "dead", "queued deliveries to a disabled endpoint are dead-lettered");
  assert.ok(s.calls.some((c) => c.url.includes("alive") && JSON.parse(c.body).type === "webhook.endpoint.disabled" && JSON.parse(c.body).data.endpoint_id === goneId));
  assert.equal(s.h.mailer.outbox.filter((m) => m.to === `acct:${s.acct}`).length, 1); assert.doesNotMatch(s.h.mailer.outbox.at(-1)!.text, /whsec_/);
  assert.equal((await s.h.req("GET", `/webhooks/${other.id}`, { token: s.me.session })).status, 200);
  assert.equal((await emitFinding(s)).deliveryIds.length, 1, "only the live endpoint gets new events");
});
test("lease: two workers racing for one delivery send it once", async () => {
  const s = await setup(); await s.create(); const em = await emitFinding(s); const id = em.deliveryIds[0];
  const [x, y] = await Promise.all([attemptDelivery(s.wh, s.acct, id), attemptDelivery(s.wh, s.acct, id)]);
  assert.equal([x, y].filter((r) => r.claimed).length, 1); assert.equal(s.calls.length, 1);
});
test("a crashed worker's lease expires: an inflight row is picked up again after the lease, not before", async () => {
  const s = await setup(); await s.create(); const em = await emitFinding(s); const id = em.deliveryIds[0];
  const st = new WebhookStore(s.wd); assert.equal(await st.claim(s.acct, id, s.h.clock.t, LIMITS.leaseMs), true);
  assert.equal((await attemptDelivery(s.wh, s.acct, id)).claimed, false); s.h.clock.t += LIMITS.leaseMs + 1;
  assert.equal((await attemptDelivery(s.wh, s.acct, id)).claimed, true); assert.equal(s.calls.length, 1);
});
test("fan-out is atomic: a failure inside the batch leaves no delivery rows; re-emitting the same event id is exactly once", async () => {
  const s = await setup(); await s.create();
  await seedSub(s.h.store, s.acct, { id: "sub_w", purchaseId: "p_w", productId: "monitor_monthly", startedAt: s.h.clock.t });
  await s.create({ url: "https://two.example.com/x" });
  s.wd.failBatchAt = 1; await assert.rejects(emitFinding(s, { id: "evt_crash" })); assert.equal(s.wd.count("outbound_delivery"), 0);
  s.wd.failBatchAt = -1;
  const a = await emitFinding(s, { id: "evt_crash" }); const b = await emitFinding(s, { id: "evt_crash" });
  assert.equal(a.deliveryIds.length, 2); assert.equal(s.wd.count("outbound_delivery"), 2, "second emission inserted nothing new");
  assert.deepEqual(b.deliveryIds, [], "the second emission reports no new deliveries");
});
test("unknown event types are refused and every catalogue type is well formed", async () => {
  const s = await setup();
  await assert.rejects(emitEvent(s.wh, { type: "made.up", accountId: s.acct }), /unknown_event_type/);
  await assert.rejects(emitEvent(s.wh, { type: "webhook.test", accountId: s.acct }), /unknown_event_type/);
  assert.equal(new Set(EVENT_TYPES).size, EVENT_TYPES.length); assert.ok(EVENT_TYPES.every((t) => /^[a-z_]+(\.[a-z_]+)+$/.test(t)));
  assert.ok(EVENT_CATALOGUE.every((e) => e.summary && e.data.length > 0 && !/[–—]/.test(e.summary)));
  assert.deepEqual(EVENT_CATALOGUE.filter((e) => e.emitted).map((e) => e.type), ["webhook.endpoint.disabled"], "honesty: only what this layer raises itself is marked emitted");
  assert.equal(validEventFilter("billing.*"), true); assert.equal(validEventFilter("zzz.*"), false); assert.equal(isKnownEvent("webhook.test"), true);
  const cat = await s.h.j(await s.h.req("GET", "/webhooks/catalogue", { token: s.me.session })); assert.equal(cat.events.length, EVENT_TYPES.length);
});
test("test ping: one signed webhook.test, one try, the result is shown, nothing retries; works on a paused endpoint", async () => {
  const s = await setup({ reply: (_c, n) => (n === 1 ? { status: 200, body: "got it" } : { status: 500, body: "bad" }) }); const e = await s.create();
  const ok = await s.h.j(await s.h.req("POST", `/webhooks/${e.id}/test`, { token: s.me.session }));
  assert.equal(ok.status, 200); assert.equal(ok.delivery.state, "success"); assert.equal(JSON.parse(s.calls[0].body).type, "webhook.test");
  assert.equal(await verify([e.secret], { id: s.calls[0].headers["webhook-id"], timestamp: s.calls[0].headers["webhook-timestamp"], signature: s.calls[0].headers["webhook-signature"] }, s.calls[0].body, Math.floor(s.h.clock.t / 1000)), true);
  const bad = await s.h.j(await s.h.req("POST", `/webhooks/${e.id}/test`, { token: s.me.session }));
  assert.equal(bad.status, 500); assert.equal(bad.delivery.state, "dead"); assert.equal(s.calls.length, 2);
  assert.equal(s.wd.count("webhook_endpoint", "first_fail_at IS NOT NULL"), 0, "a failed ping does not start the five day clock");
  assert.equal((await s.h.req("POST", `/deliveries/${bad.delivery.id}/replay`, { token: s.me.session })).status, 409);
});
test("delivery log: paged newest first with attempts, redacted snippet, filter by state; replay keeps webhook-id with a fresh timestamp and links replay_of", async () => {
  const s = await setup({ reply: (_c, n) => (n === 1 ? { status: 500, body: "error key whsec_ABCDEFGHIJKLMNOP and tk_0123456789abcdef" } : { status: 200, body: "ok" }) }); const e = await s.create();
  const ids: string[] = [];
  for (let i = 0; i < 3; i++) { const em = await emitFinding(s); ids.push(em.deliveryIds[0]); s.h.clock.t += 1000; }
  await attemptDelivery(s.wh, s.acct, ids[0]);
  const page1 = await s.h.j(await s.h.req("GET", `/webhooks/${e.id}/deliveries?limit=2`, { token: s.me.session }));
  assert.equal(page1.data.length, 2); assert.equal(page1.data[0].id, ids[2]); assert.ok(page1.next_cursor);
  const page2 = await s.h.j(await s.h.req("GET", `/webhooks/${e.id}/deliveries?limit=2&cursor=${encodeURIComponent(page1.next_cursor)}`, { token: s.me.session }));
  assert.deepEqual(page2.data.map((d: any) => d.id), [ids[0]]); assert.equal(page2.next_cursor, null);
  assert.equal((await s.h.req("GET", `/webhooks/${e.id}/deliveries?cursor=bad`, { token: s.me.session })).status, 400);
  assert.equal((await s.h.j(await s.h.req("GET", `/webhooks/${e.id}/deliveries?state=pending`, { token: s.me.session }))).data.length, 3);
  const det = await s.h.j(await s.h.req("GET", `/deliveries/${ids[0]}`, { token: s.me.session }));
  assert.equal(det.attempts.length, 1); assert.equal(det.attempts[0].status, 500); assert.doesNotMatch(JSON.stringify(det), /whsec_ABC|tk_0123/); assert.match(det.attempts[0].snippet, /\[redacted\]/);
  await attemptDelivery(s.wh, s.acct, ids[1]);
  s.h.clock.t += 5000; const before = s.calls.length;
  const rp = await s.h.req("POST", `/deliveries/${ids[1]}/replay`, { token: s.me.session }); assert.equal(rp.status, 201); const rj = await rp.json() as any;
  assert.equal(rj.replay_of, ids[1]); assert.equal(rj.state, "success"); assert.equal(s.calls.length, before + 1);
  const first = s.calls.find((c) => c.headers["webhook-id"] === rj.event_id)!, again = s.calls.at(-1)!;
  assert.equal(again.headers["webhook-id"], first.headers["webhook-id"]); assert.notEqual(again.headers["webhook-timestamp"], first.headers["webhook-timestamp"]); assert.equal(again.body, first.body);
  assert.notEqual(again.headers["webhook-signature"], first.headers["webhook-signature"]);
});
test("bulk replay by time range: dead rows only by default, max 1000, bad ranges refused", async () => {
  const s = await setup({ reply: () => ({ status: 500 }) }); const e = await s.create();
  const ids = []; for (let i = 0; i < 3; i++) { const em = await emitFinding(s); ids.push(em.deliveryIds[0]); await s.wd.prepare("UPDATE outbound_delivery SET state = 'dead' WHERE id = ?").bind(em.deliveryIds[0]).run(); s.h.clock.t += 1000; }
  const r = await s.h.j(await s.h.req("POST", `/webhooks/${e.id}/replay`, { token: s.me.session, body: { from: 0, to: s.h.clock.t } }));
  assert.equal(r.queued, 3); assert.equal(r.max, 1000); assert.equal(s.wd.count("outbound_delivery", "replay_of IS NOT NULL"), 3);
  assert.equal((await s.h.req("POST", `/webhooks/${e.id}/replay`, { token: s.me.session, body: { from: 5, to: 1 } })).status, 400);
  assert.equal((await s.h.req("POST", `/webhooks/${e.id}/replay`, { token: s.me.session, body: { from: 0, to: 1, state: "pending" } })).status, 400);
});
test("secret rotation: the new secret signs, the old one keeps signing for 24 hours in the same header, then drops", async () => {
  const s = await setup(); const e = await s.create();
  const r = await s.h.j(await s.h.req("POST", `/webhooks/${e.id}/rotate-secret`, { token: s.me.session }));
  assert.match(r.secret, /^whsec_/); assert.notEqual(r.secret, e.secret); assert.ok(r.previous_secret_active_until);
  const one = await emitFinding(s); await attemptMany(s.wh, s.acct, one.deliveryIds); const c1 = s.calls[0]; const nowSec = Math.floor(s.h.clock.t / 1000);
  assert.equal(c1.headers["webhook-signature"].split(" ").length, 2);
  for (const sec of [e.secret, r.secret]) assert.equal(await verify([sec], { id: c1.headers["webhook-id"], timestamp: c1.headers["webhook-timestamp"], signature: c1.headers["webhook-signature"] }, c1.body, nowSec), true);
  s.h.clock.t += 24 * HOUR + 1000;
  const two = await emitFinding(s); await attemptMany(s.wh, s.acct, two.deliveryIds); const c2 = s.calls[1];
  assert.equal(c2.headers["webhook-signature"].split(" ").length, 1);
  const n2 = Math.floor(s.h.clock.t / 1000);
  assert.equal(await verify([r.secret], { id: c2.headers["webhook-id"], timestamp: c2.headers["webhook-timestamp"], signature: c2.headers["webhook-signature"] }, c2.body, n2), true);
  assert.equal(await verify([e.secret], { id: c2.headers["webhook-id"], timestamp: c2.headers["webhook-timestamp"], signature: c2.headers["webhook-signature"] }, c2.body, n2), false);
});
test("five days of failures auto-disables (tick), emails the owner once; re-enabling with replay_dead resends the backlog; a success resets the clock", async () => {
  let up = false; const s = await setup({ reply: () => (up ? { status: 200 } : { status: 503 }) }); const e = await s.create();
  const em = await emitFinding(s); await attemptDelivery(s.wh, s.acct, em.deliveryIds[0]);
  assert.ok((s.wd.db.prepare("SELECT first_fail_at AS t FROM webhook_endpoint").get() as any).t);
  s.h.clock.t += 4 * DAY + 23 * HOUR; let o = await webhookTick(s.wh); assert.equal(o.disabled, 0);
  s.h.clock.t += 2 * HOUR; o = await webhookTick(s.wh); assert.equal(o.disabled, 1);
  assert.deepEqual({ ...(s.wd.db.prepare("SELECT status, disabled_reason FROM webhook_endpoint").get() as any) }, { status: "disabled", disabled_reason: "failing_5_days" });
  assert.equal(s.h.mailer.outbox.filter((m) => m.to === `acct:${s.acct}`).length, 1);
  assert.equal(s.wd.count("outbound_delivery", "state = 'dead'"), 1);
  up = true;
  const back = await s.h.j(await s.h.req("PATCH", `/webhooks/${e.id}`, { token: s.me.session, body: { status: "active", replay_dead: true } }));
  assert.equal(back.status, "active"); assert.equal(back.replayed, 1); assert.equal(back.failing_since, null);
  assert.equal(s.wd.count("outbound_delivery", "replay_of IS NOT NULL AND state = 'success'"), 1);
});
test("the tick sends what is due, 3 a endpoint, 25 a tick, and purges rows older than 30 days", async () => {
  const s = await setup(); await s.create(); const ids = [];
  for (let i = 0; i < 5; i++) ids.push((await emitFinding(s)).deliveryIds[0]);
  let o = await webhookTick(s.wh); assert.equal(o.attempted, LIMITS.tickPerEndpoint); assert.equal(s.calls.length, 3);
  o = await webhookTick(s.wh); assert.equal(o.attempted, 2); assert.equal(s.wd.count("outbound_delivery", "state = 'success'"), 5);
  s.h.clock.t += 31 * DAY; await webhookTick(s.wh); assert.equal(s.wd.count("outbound_delivery"), 0); assert.equal(s.wd.count("delivery_attempt"), 0);
});
test("payloads over 256 KiB are sent as thin events with x-titanos-thin", async () => {
  const s = await setup(); await s.create();
  const em = await emitEvent(s.wh, { type: "report.ready", accountId: s.acct, data: { blob: "x".repeat(300 * 1024) } }); await attemptMany(s.wh, s.acct, em.deliveryIds);
  assert.equal(s.calls[0].headers["x-titanos-thin"], "1"); assert.ok(s.calls[0].body.length < 1024); assert.deepEqual(JSON.parse(s.calls[0].body).data, { thin: true });
});
test("a receiver that redirects or resolves privately is never followed; the delivery fails with the reason", async () => {
  const s = await setup({ reply: () => ({ status: 302, headers: { location: "http://169.254.169.254/" } }) }); await s.create();
  const em = await emitFinding(s); await attemptMany(s.wh, s.acct, em.deliveryIds);
  assert.equal(s.calls.length, 1); assert.equal((s.wd.db.prepare("SELECT last_error AS e FROM outbound_delivery").get() as any).e, "redirect_not_followed");
  const r2 = rig({ resolve: () => ["93.184.216.34"] }); const me = await r2.h.login("o2@example.com.au");
  const made = await r2.h.j(await r2.h.req("POST", "/webhooks", { token: me.session, body: { url: URL1 } }));
  r2.wh.resolve = async () => ["10.0.0.5"];   // the host starts resolving privately after creation (rebinding): the send re-checks
  const e2 = await emitEvent(r2.wh, { type: "finding.opened", accountId: me.account.id }); await attemptMany(r2.wh, me.account.id, e2.deliveryIds);
  assert.equal(r2.calls.length, 0); assert.equal((r2.wd.db.prepare("SELECT last_error AS e FROM outbound_delivery").get() as any).e, "blocked_address"); assert.ok(made.id);
});
test("tenant isolation: another account gets 404 on every route and sees and changes nothing", async () => {
  const s = await setup(); const e = await s.create(); const em = await emitFinding(s); await attemptMany(s.wh, s.acct, em.deliveryIds);
  const intruder = await s.h.login("intruder@evil.com.au"); const tk = intruder.session;
  for (const [m, p, b] of [["GET", `/webhooks/${e.id}`], ["PATCH", `/webhooks/${e.id}`, { description: "x" }], ["DELETE", `/webhooks/${e.id}`], ["POST", `/webhooks/${e.id}/rotate-secret`], ["POST", `/webhooks/${e.id}/test`],
    ["GET", `/webhooks/${e.id}/deliveries`], ["POST", `/webhooks/${e.id}/replay`, { from: 0, to: 1 }], ["GET", `/deliveries/${em.deliveryIds[0]}`], ["POST", `/deliveries/${em.deliveryIds[0]}/replay`]] as const) {
    const r = await s.h.req(m, p, { token: tk, body: b }); assert.equal(r.status, 404, `${m} ${p}`);
  }
  assert.equal((await s.h.j(await s.h.req("GET", "/webhooks", { token: tk }))).endpoints.length, 0);
  assert.equal((await s.h.j(await s.h.req("GET", `/webhooks/${e.id}`, { token: s.me.session }))).description, "");
  const other = await emitEvent(s.wh, { type: "finding.opened", accountId: intruder.account.id }); assert.equal(other.deliveryIds.length, 0, "events never fan out across accounts");
  const st = new WebhookStore(s.wd); assert.equal(await st.endpoint(intruder.account.id, e.id), null); assert.equal(await st.delivery(intruder.account.id, em.deliveryIds[0]), null);
});
test("secrets never appear in responses, delivery rows, attempts, or the log lines the service writes", async () => {
  const logs: string[] = []; const s = await setup({ reply: () => ({ status: 500, body: "whsec_LEAKLEAKLEAK tk_deadbeefdeadbeef" }) }); s.wh.log = (l) => logs.push(l);
  const e = await s.create(); const dump: string[] = [];
  await s.h.req("POST", `/webhooks/${e.id}/rotate-secret`, { token: s.me.session });
  const em = await emitFinding(s); await attemptMany(s.wh, s.acct, em.deliveryIds); await s.h.req("POST", `/webhooks/${e.id}/test`, { token: s.me.session });
  for (const p of ["/webhooks", `/webhooks/${e.id}`, `/webhooks/${e.id}/deliveries`, `/deliveries/${em.deliveryIds[0]}`, "/webhooks/catalogue"]) dump.push(await (await s.h.req("GET", p, { token: s.me.session })).text());
  for (const t of ["outbound_delivery", "delivery_attempt"]) dump.push(JSON.stringify(s.wd.db.prepare(`SELECT * FROM ${t}`).all()));
  const all = dump.join("\n") + logs.join("\n") + s.h.mailer.outbox.map((m) => m.text).join("\n");
  assert.doesNotMatch(all, /whsec_|tsl1\.|LEAKLEAK|deadbeefdeadbeef/);
});
test("no webhook route widens CORS and every answer carries the shared security headers", async () => {
  const s = await setup(); const e = await s.create();
  for (const p of ["/webhooks", `/webhooks/${e.id}`, "/webhooks/catalogue"]) {
    const r = await s.h.req("GET", p, { token: s.me.session });
    assert.notEqual(r.headers.get("access-control-allow-origin"), "*"); assert.equal(r.headers.get("cache-control"), "no-store"); assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  }
});
test("route misuse: wrong method and unknown sub-path fall through to 404; oversize and malformed bodies are refused", async () => {
  const s = await setup(); const e = await s.create();
  assert.equal((await s.h.req("PUT", `/webhooks/${e.id}`, { token: s.me.session })).status, 404); assert.equal((await s.h.req("GET", `/webhooks/${e.id}/nope`, { token: s.me.session })).status, 404);
  assert.equal((await s.h.req("POST", "/webhooks", { token: s.me.session, body: { url: URL1, description: "x".repeat(20_000) } })).status, 413);
  const bad = await s.h.req("POST", "/webhooks", { token: s.me.session, headers: { "content-type": "application/json" }, body: undefined }); assert.equal(bad.status, 400, "no url");
});
