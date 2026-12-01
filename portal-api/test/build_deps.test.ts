// f208: buildDeps(env) + the default Worker entry on a FakeD1 (node:sqlite). SYNTHETIC data only, nothing live.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryStore } from "../src/store.ts";
import { MockBilling, StripeHttpBilling, RefusingBilling } from "../src/stripe.ts";
import { sha256Hex } from "../src/util.ts";
import worker, { createWorker } from "../src/index.ts";
import { MockMailer } from "../src/service.ts";
import { D1Store } from "../src/d1store.ts";

const SRC = fileURLToPath(new URL("../src/build_deps.ts", import.meta.url));
const MOD = process.env.BUILD_DEPS_SRC ?? SRC;
const { buildDeps, BuildDepsError, billingFor, throttleFor, noStoreFactory } = (await import(MOD)) as typeof import("../src/build_deps.ts");
const ORIGIN = "https://titanos.tech";
const factory = () => new MemoryStore();
const env = (extra: Record<string, unknown> = {}) => ({ DB: new FakeD1() as never, TITANOS_SITE_ORIGIN: ORIGIN, ...extra });
const get = (w: { fetch(r: Request, e: any): Promise<Response> }, path: string, e: any, token?: string, method = "GET") =>
  w.fetch(new Request("https://api.test" + path, { method, headers: token ? { authorization: `Bearer ${token}` } : {} }), e);

test("missing DB binding: typed error naming DB", () => {
  assert.throws(() => buildDeps({ TITANOS_SITE_ORIGIN: ORIGIN }, { storeFactory: factory }), (e: any) => e instanceof BuildDepsError && e.reason === "missing_binding" && e.binding === "DB");
});
test("missing TITANOS_SITE_ORIGIN: typed error naming it", () => {
  assert.throws(() => buildDeps({ DB: new FakeD1() as never }, { storeFactory: factory }), (e: any) => e.reason === "missing_binding" && e.binding === "TITANOS_SITE_ORIGIN");
});
test("explicit noStoreFactory still refuses with the named reason; the DEFAULT factory is D1Store (f216), never a Memory store", () => {
  assert.throws(() => buildDeps(env(), { storeFactory: noStoreFactory }), (e: any) => e.reason === "store_adapter_unavailable");
  assert.ok(buildDeps(env()).store instanceof D1Store);
});
test("billing: fake by default, test key gives Stripe HTTP, live key in test mode refused (never thrown)", () => {
  assert.ok(billingFor({}) instanceof MockBilling);
  assert.ok(billingFor({ STRIPE_SECRET_KEY: "sk_test_FAKEFAKE" }) instanceof StripeHttpBilling);
  const refused = (e: any, reason: string) => { const b = billingFor(e); assert.ok(b instanceof RefusingBilling, "refusing: " + reason); assert.equal((b as RefusingBilling).reason, reason); };
  refused({ STRIPE_SECRET_KEY: "sk_live_FAKEFAKE" }, "live_key_in_test_mode");
  refused({ STRIPE_SECRET_KEY: "rk_live_FAKEFAKE", STRIPE_MODE: "test" }, "live_key_in_test_mode");
  refused({ STRIPE_SECRET_KEY: "sk_test_FAKEFAKE", STRIPE_MODE: "live", STRIPE_WEBHOOK_SECRET: "whsec_x" }, "test_key_in_live_mode");
  refused({ STRIPE_SECRET_KEY: "rk_live_FAKEFAKE", STRIPE_MODE: "live" }, "live_webhook_secret_missing");
  refused({ STRIPE_SECRET_KEY: "rk_live_FAKEFAKE", STRIPE_MODE: "live", STRIPE_WEBHOOK_SECRET: "  " }, "live_webhook_secret_missing");
  refused({ STRIPE_SECRET_KEY: "rk_live_FAKEFAKE", STRIPE_MODE: "live", STRIPE_WEBHOOK_SECRET: "whsec_x", DEV_OUTBOX: "1" }, "live_dev_outbox_set");
  refused({ STRIPE_MODE: "live", STRIPE_WEBHOOK_SECRET: "whsec_x" }, "live_key_missing");
  refused({ STRIPE_SECRET_KEY: "garbage", STRIPE_MODE: "live", STRIPE_WEBHOOK_SECRET: "whsec_x" }, "live_key_malformed");
  for (const k of ["sk_live_FAKEFAKE", "rk_live_FAKEFAKE"]) assert.ok(billingFor({ STRIPE_SECRET_KEY: k, STRIPE_MODE: "live", STRIPE_WEBHOOK_SECRET: "whsec_x" }) instanceof StripeHttpBilling);
});
test("buildDeps assembles Deps from a present binding", () => {
  const d = buildDeps(env({ STRIPE_WEBHOOK_SECRET: "whsec_x" }), { storeFactory: factory });
  assert.ok(d.store && d.billing instanceof MockBilling && d.dns && d.mailer);
  assert.equal(d.siteOrigin, ORIGIN); assert.equal(d.webhookSecret, "whsec_x");
});
test("throttleFor: one Throttle per DB binding, none without", () => {
  const e = env(); assert.equal(throttleFor({}), undefined);
  assert.equal(throttleFor(e), throttleFor(e));
});

test("entry, no DB: /health 200 (db unconfigured), other routes 503 with the named reason", async () => {
  const w = createWorker({ buildDeps: (e) => buildDeps(e, { storeFactory: factory }) });
  const h = await get(w, "/health", {}); assert.equal(h.status, 200);
  const r = await get(w, "/me", { TITANOS_SITE_ORIGIN: ORIGIN }); assert.equal(r.status, 503);
  assert.deepEqual(await r.json(), { error: "deps_unavailable", reason: "missing_binding:DB" });
  assert.equal((await get(w, "/me", {}, undefined, "OPTIONS")).status, 204);
});
test("DEFAULT export with a DB: served by D1Store (f216); without a DB: 503 named reason, /health still ok", async () => {
  const e = env();
  assert.equal((await get(worker, "/health", e)).status, 200);
  assert.equal((await get(worker, "/catalogue", e)).status, 200);
  const r = await get(worker, "/catalogue", { TITANOS_SITE_ORIGIN: ORIGIN }); assert.equal(r.status, 503);
  assert.equal(((await r.json()) as any).reason, "missing_binding:DB");
});
test("present binding: /health 200 plus one signed-in route end to end (D1 throttle wired)", async () => {
  const now = 1_800_000_000_000, logs: string[] = [], store = new MemoryStore(), e = env();
  await store.putAccount({ id: "acc_1", email: "owner@example-co.com", seat: "owner", createdAt: now });
  await store.putSession({ hash: await sha256Hex("ss_abc"), accountId: "acc_1", expiresAt: now + 3_600_000 });
  const w = createWorker({ buildDeps: (x) => buildDeps(x, { storeFactory: () => store, now: () => now, mailer: new MockMailer() }), makeThrottle: (x) => throttleFor(x, () => now, (l) => logs.push(l)), log: (l) => logs.push(l) });
  assert.equal((await get(w, "/health", e)).status, 200);
  const me = await get(w, "/me", e, "ss_abc"); assert.equal(me.status, 200);
  assert.deepEqual(await me.json(), { id: "acc_1", email: "owner@example-co.com", seat: "owner" });
  assert.equal((await get(w, "/me", e)).status, 401);
  // the D1 throttle really is the shared one: 5 bad verifies hit throttle_state, the 6th is 429
  const bad = () => w.fetch(new Request("https://api.test/auth/verify", { method: "POST", headers: { "cf-connecting-ip": "203.0.113.7" }, body: JSON.stringify({ token: "ll_bad" }) }), e);
  for (let i = 0; i < 5; i++) assert.equal((await bad()).status, 401);
  assert.equal((await bad()).status, 429);
  const rows = (e.DB as FakeD1).db.prepare("SELECT COUNT(*) AS n FROM throttle_state").get() as { n: number };
  assert.ok(rows.n >= 1);
});
test("no secret value is logged or returned", async () => {
  const SECRETS = ["sk_test_SECRETVALUE123", "whsec_SECRETVALUE456", "internal_SECRETVALUE789"], logs: string[] = [];
  const noDb = { STRIPE_SECRET_KEY: SECRETS[0], STRIPE_WEBHOOK_SECRET: SECRETS[1], INTERNAL_API_SECRET: SECRETS[2] };
  const w = createWorker({ buildDeps: (x) => buildDeps(x, { storeFactory: factory }), log: (l) => logs.push(l) });
  const bodies = [await (await get(w, "/me", noDb)).text(), await (await get(w, "/health", noDb)).text()];
  const live = await get(createWorker({ buildDeps: (x) => buildDeps(x, { storeFactory: factory }), log: (l) => logs.push(l) }), "/me", { ...env(), ...noDb, STRIPE_SECRET_KEY: "sk_live_SECRETVALUE000" });
  bodies.push(await live.text());
  assert.equal(live.status, 401);   // a live key in test mode no longer downs every route: /me is just unauthenticated
  const all = logs.join("\n") + bodies.join("\n");
  for (const s of [...SECRETS, "sk_live_SECRETVALUE000"]) assert.ok(!all.includes(s), "leaked " + s);
  assert.ok(logs.length >= 2);
});

// MUTATION: removing the missing-binding check must be caught by this suite (run in a child with the mutated copy).
test("mutation: dropping the DB binding check is caught", { skip: process.env.BUILD_DEPS_SRC ? "inside mutant child" : false }, () => {
  const src = readFileSync(SRC, "utf8");
  const muts: [string, string][] = [
    ['if (!db) throw new BuildDepsError("missing_binding", "DB");', ""],
    ['if (!siteOrigin) throw new BuildDepsError("missing_binding", "TITANOS_SITE_ORIGIN");', ""],
    ['if (isLiveKey) return { mode: "test", kind: "refused"', 'if (false) return { mode: "test", kind: "refused"'],
    ['if (!env.STRIPE_WEBHOOK_SECRET?.trim()) return refuse("live_webhook_secret_missing");', ''],
    ['if (env.DEV_OUTBOX === "1") return refuse("live_dev_outbox_set");', ''],
  ];
  for (const [from, to] of muts) {
    assert.ok(src.includes(from), "mutation anchor missing: " + from);
    const mp = fileURLToPath(new URL("../src/build_deps_mutant.ts", import.meta.url));
    writeFileSync(mp, src.replace(from, to));
    try {
      const env2 = { ...process.env }; delete env2.NODE_TEST_CONTEXT; env2.BUILD_DEPS_SRC = mp;
      const r = spawnSync(process.execPath, ["--experimental-strip-types", "--test", fileURLToPath(import.meta.url)], { env: env2, encoding: "utf8" });
      assert.notEqual(r.status, 0, "mutant survived: " + from);
    } finally { rmSync(mp, { force: true }); }
  }
});

// ---- Resend mailer (live login mail) ----
{
  const { resendMailer, mailerFor, unavailableMailer } = (await import(MOD)) as typeof import("../src/build_deps.ts");
  const KEY = "re_test_SECRET_KEY_123";
  test("resendMailer: POSTs to Resend with bearer auth and the JSON body", async () => {
    const calls: { u: string; o: any }[] = [];
    const f = (async (u: any, o: any) => { calls.push({ u: String(u), o }); return new Response("{}", { status: 200 }); }) as typeof fetch;
    await resendMailer(KEY, "TITANOS <login@titanos.tech>", f).send("a@b.com", "Subj", "Body");
    assert.equal(calls.length, 1);
    assert.equal(calls[0].u, "https://api.resend.com/emails");
    assert.equal(calls[0].o.method, "POST");
    assert.equal(calls[0].o.headers.authorization, `Bearer ${KEY}`);
    assert.deepEqual(JSON.parse(calls[0].o.body), { from: "TITANOS <login@titanos.tech>", to: "a@b.com", subject: "Subj", text: "Body" });
  });
  test("resendMailer: non-2xx and network failure -> 502 mailer_failed, no key or body leak", async () => {
    for (const f of [
      (async () => new Response(`bad key ${KEY}`, { status: 401 })) as typeof fetch,
      (async () => new Response("x", { status: 500 })) as typeof fetch,
      (async () => { throw new Error("net " + KEY); }) as typeof fetch,
    ]) {
      await assert.rejects(resendMailer(KEY, "f@x.com", f).send("a@b.com", "s", "t"), (e: any) => e.status === 502 && e.message === "mailer_failed" && !JSON.stringify(e).includes(KEY) && !String(e.stack).includes(KEY));
    }
  });
  test("mailerFor: RESEND_API_KEY selects Resend (MAIL_FROM or default); absent keeps the old behaviour", async () => {
    const bodies: any[] = [];
    const f = (async (_u: any, o: any) => { bodies.push(JSON.parse(o.body)); return new Response("{}", { status: 200 }); }) as typeof fetch;
    await mailerFor({ RESEND_API_KEY: KEY } as any, () => 0, f).send("a@b.com", "s", "t");
    await mailerFor({ RESEND_API_KEY: KEY, MAIL_FROM: "X <x@titanos.tech>" } as any, () => 0, f).send("a@b.com", "s", "t");
    assert.equal(bodies[0].from, "TITANOS <login@titanos.tech>");
    assert.equal(bodies[1].from, "X <x@titanos.tech>");
    assert.equal(mailerFor({} as any, () => 0), unavailableMailer);
    assert.equal(mailerFor({ RESEND_API_KEY: "  " } as any, () => 0), unavailableMailer);
  });
  test("buildDeps: RESEND_API_KEY wires the Resend mailer through opts.fetchFn", async () => {
    let hit = "";
    const f = (async (u: any) => { hit = String(u); return new Response("{}", { status: 200 }); }) as typeof fetch;
    const d = buildDeps(env({ RESEND_API_KEY: KEY }) as any, { storeFactory: factory, side: false, fetchFn: f });
    await d.mailer.send("a@b.com", "s", "t");
    assert.equal(hit, "https://api.resend.com/emails");
  });
}

// ---- 2026-12-01 live billing: the live key can never take down auth again, and live checkout is real only when fully configured ----
const LIVE = { STRIPE_MODE: "live", STRIPE_SECRET_KEY: "rk_live_SECRETVALUE000", STRIPE_WEBHOOK_SECRET: "whsec_SECRETVALUE456" };
const post = (w: { fetch(r: Request, e: any): Promise<Response> }, path: string, e: any, body: unknown = {}, headers: Record<string, string> = {}) =>
  w.fetch(new Request("https://api.test" + path, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }), e);

test("REGRESSION 2026-12-01 outage: a live key in test mode keeps /auth/request 202, billing routes 503", async () => {
  const w = createWorker();   // the real default build, D1Store, no injected deps
  const e = { ...env(), DEV_OUTBOX: "1", STRIPE_SECRET_KEY: "sk_live_SECRETVALUE000", STRIPE_MODE: "test" };
  assert.equal((await post(w, "/auth/request", e, { email: "synthetic@example.invalid" })).status, 202);
  assert.equal((await get(w, "/health", e)).status, 200);
  const hb = await (await get(w, "/health", e)).json() as any;
  assert.equal(hb.billing_ready, false); assert.equal(hb.stripe_mode, "test");
  const wh = await post(w, "/stripe/webhook", e, { id: "evt_1" });
  assert.equal(wh.status, 503); assert.match(((await wh.json()) as any).error, /^billing_unavailable:live_key_in_test_mode$/);
  assert.ok(!JSON.stringify(hb).includes("sk_live_"));
});
test("live mode with a missing webhook secret or DEV_OUTBOX: auth works, billing + webhook 503, health billing_ready false", async () => {
  for (const [extra, reason] of [[{ STRIPE_WEBHOOK_SECRET: "" }, "live_webhook_secret_missing"], [{ DEV_OUTBOX: "1" }, "live_dev_outbox_set"], [{ STRIPE_SECRET_KEY: "sk_test_x" }, "test_key_in_live_mode"]] as const) {
    const w = createWorker(), e = { ...env(), ...LIVE, ...extra };
    const hb = await (await get(w, "/health", e)).json() as any;
    assert.equal(hb.stripe_mode, "live"); assert.equal(hb.billing_ready, false);
    // login: DEV_OUTBOX is refused in live mode so mail answers its own 503 (mailer_unavailable), but NOT deps_unavailable
    const r = await post(w, "/auth/request", e, { email: "synthetic@example.invalid" });
    assert.notEqual(((await r.json().catch(() => ({}))) as any).error, "deps_unavailable");
    const wh = await post(w, "/stripe/webhook", e, {});
    assert.equal(wh.status, 503); assert.equal(((await wh.json()) as any).error, "billing_unavailable:" + reason);
  }
});
test("live mode fully configured: health billing_ready true, deps carry live StripeHttpBilling, dev outbox still refused", async () => {
  const e = { ...env(), ...LIVE };
  const hb = await (await get(createWorker(), "/health", e)).json() as any;
  assert.deepEqual([hb.stripe_mode, hb.billing_ready], ["live", true]);
  assert.ok(!JSON.stringify(hb).includes("rk_live_") && !JSON.stringify(hb).includes("whsec_"));
  const d = buildDeps(e, { storeFactory: factory });
  assert.ok(d.billing instanceof StripeHttpBilling); assert.equal(d.stripeMode, "live");
  assert.equal(d.market!.payments, (await import("../src/build_deps.ts")).refusingJobPayments);   // Connect stays test-only
  const d2 = buildDeps({ ...e, DEV_OUTBOX: "1" }, { storeFactory: factory });
  assert.ok(d2.billing instanceof RefusingBilling);
});
test("live checkout: live key in the Authorization header, amount from the catalogue, idempotency key sent, live-mode webhook ignores livemode:false", async () => {
  const { PRODUCTS } = await import("../src/catalogue.ts");
  const calls: { url: string; init: any }[] = [];
  const fakeFetch = (async (url: any, init: any) => { calls.push({ url: String(url), init }); return new Response(JSON.stringify({ id: "cs_live_FAKE1", url: "https://checkout.stripe.com/c/pay/cs_live_FAKE1" }), { status: 200 }); }) as typeof fetch;
  const db = new FakeD1(), e = { DB: db as never, TITANOS_SITE_ORIGIN: ORIGIN, ...LIVE };
  const d = buildDeps(e, { fetchFn: fakeFetch, side: false });   // real D1Store over FakeD1
  assert.ok(d.billing instanceof StripeHttpBilling);
  await d.store.putAccount({ id: "acc_1", email: "buyer@example.invalid", seat: "owner", createdAt: 1 });
  const out = await (await import("../src/service.ts")).startCheckout(d, { id: "acc_1", email: "buyer@example.invalid" } as never, "ai_growth", undefined);
  assert.equal(calls.length, 1);
  const c = calls[0]; const sent = new URLSearchParams(c.init.body);
  assert.equal(c.url, "https://api.stripe.com/v1/checkout/sessions");
  assert.equal(c.init.headers.authorization, "Bearer rk_live_SECRETVALUE000");
  assert.equal(sent.get("line_items[0][price_data][unit_amount]"), String(PRODUCTS.ai_growth.amountCents));
  assert.equal(sent.get("line_items[0][price_data][currency]"), "aud");
  assert.equal(sent.get("mode"), "subscription");
  assert.equal(c.init.headers["idempotency-key"], out.purchaseId);
  assert.ok(out.purchaseId.length > 4);
  assert.equal(out.checkoutUrl, "https://checkout.stripe.com/c/pay/cs_live_FAKE1");
  // a client cannot choose the price: unknown product refused before any Stripe call
  await assert.rejects((await import("../src/service.ts")).startCheckout(d, { id: "acc_1", email: "b@example.invalid" } as never, "free_money", undefined), (x: any) => x.status === 400);
  assert.equal(calls.length, 1);
  // GET path (reconciler): live key, session lookup
  const getFetch = (async (url: any, init: any) => { calls.push({ url: String(url), init }); return new Response(JSON.stringify({ id: "cs_live_FAKE1", status: "complete", payment_status: "paid", payment_intent: "pi_1", customer: "cus_1" }), { status: 200 }); }) as typeof fetch;
  const s = await buildDeps(e, { fetchFn: getFetch, side: false }).billing.retrieveSession("cs_live_FAKE1");
  assert.equal(s.paymentStatus, "paid"); assert.equal(calls[1].init.headers.authorization, "Bearer rk_live_SECRETVALUE000");
});
test("live webhook: a signed livemode:false event is ignored, never applied; a live event is processed", async () => {
  const { signStripePayload } = await import("../src/stripe.ts");
  const e = { ...env(), ...LIVE }, w = createWorker();
  const send = async (ev: object) => { const raw = JSON.stringify(ev); return w.fetch(new Request("https://api.test/stripe/webhook", { method: "POST", headers: { "stripe-signature": await signStripePayload(raw, LIVE.STRIPE_WEBHOOK_SECRET, Math.floor(Date.now() / 1000)) }, body: raw }), e); };
  const t = await send({ id: "evt_t", type: "customer.subscription.deleted", livemode: false, data: { object: { id: "sub_1" } } });
  assert.deepEqual(await t.json(), { result: "ignored" });
  const l = await send({ id: "evt_l", type: "customer.subscription.deleted", livemode: true, data: { object: { id: "sub_1" } } });
  assert.equal(l.status, 200); assert.deepEqual(await l.json(), { result: "handled" });
  const bad = await w.fetch(new Request("https://api.test/stripe/webhook", { method: "POST", headers: { "stripe-signature": "t=1,v1=00" }, body: "{}" }), e);
  assert.equal(bad.status, 400);
});

// ---- 2026-12-01 money we cannot match must be impossible: purchase row first, session second, unmatched paid events parked + 503 ----
import { startCheckout, handleStripeEvent } from "../src/service.ts";
const mk = (billing: any, store = new MemoryStore()) => ({ store, billing, dns: { txt: async () => [] }, mailer: { send: async () => {} }, now: () => 1_000, siteOrigin: ORIGIN, log: () => {} }) as any;
const acct = { id: "acc_1", email: "b@example.invalid" } as any;
test("save fails: no Stripe session is ever created", async () => {
  const billing = new MockBilling(), store = new MemoryStore();
  store.putPurchase = async () => { throw new Error("db_down"); };
  await assert.rejects(startCheckout(mk(billing, store), acct, "ai_growth", undefined), /db_down/);
  assert.equal(billing.calls.length, 0);
});
test("session fails: the pending row is marked abandoned, error surfaces, row written BEFORE the session call", async () => {
  const store = new MemoryStore(); let seenAtCall: string | undefined;
  const billing = { createCheckout: async (r: any) => { seenAtCall = (await store.purchaseById(r.purchaseId))?.status; assert.equal(r.idempotencyKey, r.purchaseId); throw new Error("stripe_500"); } };
  await assert.rejects(startCheckout(mk(billing, store), acct, "ai_growth", undefined), /stripe_500/);
  assert.equal(seenAtCall, "pending");
  assert.equal(await store.countByStatus("abandoned"), 1); assert.equal(await store.countByStatus("pending"), 0);
});
test("session ok: row links the real session id; purchase_id travels as metadata on the Stripe request", async () => {
  const store = new MemoryStore(), calls: any[] = [];
  const fetchFn = (async (_u: any, init: any) => { calls.push(new URLSearchParams(init.body)); return new Response(JSON.stringify({ id: "cs_live_A", url: "https://checkout.stripe.com/x" })); }) as typeof fetch;
  const out = await startCheckout(mk(new StripeHttpBilling("rk_live_KEY", "live", fetchFn), store), acct, "ai_growth", undefined);
  assert.equal((await store.purchaseByCheckout("cs_live_A"))?.id, out.purchaseId);
  assert.equal(calls[0].get("metadata[purchase_id]"), out.purchaseId); assert.equal(calls[0].get("subscription_data[metadata][purchase_id]"), out.purchaseId);
});
test("paid event with an unknown id: NOT claimed, parked as unmatched, 503 so Stripe retries; a retry does not pile up holds", async () => {
  const store = new MemoryStore(), d = mk(new MockBilling(), store);
  const ev = { id: "evt_x", type: "checkout.session.completed", data: { object: { id: "cs_live_ZZ", payment_status: "paid", payment_intent: "pi_1", amount_total: 150000, metadata: { purchase_id: "pur_nope" } } } };
  for (let i = 0; i < 3; i++) await assert.rejects(handleStripeEvent(d, ev), (e: any) => e.status === 503 && e.code === "purchase_unmatched");
  assert.equal(await store.claimEvent("evt_x"), true, "the real event id was never claimed");
  const held = await store.takeFacts("unmatched:cs_live_ZZ");
  assert.equal(held.length, 1); assert.equal(held[0].kind, "unmatched_paid"); assert.equal(held[0].paymentIntent, "pi_1");
});
test("paid event matches by metadata purchase_id when the session link never landed, and an abandoned row is reopened and paid", async () => {
  const store = new MemoryStore(), d = mk(new MockBilling(), store);
  await store.putAccount({ id: "acc_1", email: "b@example.invalid", seat: "owner", createdAt: 1 });
  const row = { id: "pur_m1", accountId: "acc_1", productId: "leads_starter", checkoutId: "pending:pur_m1", amountCents: 49700, deliverableIssued: false, refundedCents: 0, status: "abandoned", createdAt: 1 } as any;
  await store.putPurchase(row);
  const r = await handleStripeEvent(d, { id: "evt_m1", type: "checkout.session.completed", data: { object: { id: "cs_live_M", payment_status: "paid", payment_intent: "pi_m", metadata: { purchase_id: "pur_m1" } } } });
  assert.equal(r, "handled");
  const p = await store.purchaseById("pur_m1");
  assert.equal(p?.status, "paid"); assert.equal(p?.checkoutId, "cs_live_M");
});

// ---- shared Stripe account: foreign events (vault, old monitor checkout) must never be claimed, held or 503'd ----
test("foreign paid event (no source marker, no purchase_id, no row): 200 ignored_foreign, not claimed, no hold; also over HTTP", async () => {
  const store = new MemoryStore(), d = mk(new MockBilling(), store);
  const ev = { id: "evt_f", type: "checkout.session.completed", data: { object: { id: "cs_live_VAULT", payment_status: "paid", payment_intent: "pi_v", metadata: { source: "vault" } } } };
  assert.equal(await handleStripeEvent(d, ev), "ignored_foreign");
  assert.equal(await handleStripeEvent(d, { ...ev, data: { object: { id: "cs_live_OLD", payment_status: "paid" } } }), "ignored_foreign");
  assert.equal(await store.claimEvent("evt_f"), true, "never claimed");
  assert.deepEqual(await store.takeFacts("unmatched:cs_live_VAULT"), []); assert.deepEqual(await store.takeFacts("unmatched:cs_live_OLD"), []);
  const { signStripePayload } = await import("../src/stripe.ts");
  const w = createWorker(), e = { ...env(), ...LIVE }, raw = JSON.stringify({ ...ev, id: "evt_f2", livemode: true });
  const r = await w.fetch(new Request("https://api.test/stripe/webhook", { method: "POST", headers: { "stripe-signature": await signStripePayload(raw, LIVE.STRIPE_WEBHOOK_SECRET, Math.floor(Date.now() / 1000)) }, body: raw }), e);
  assert.equal(r.status, 200); assert.deepEqual(await r.json(), { result: "ignored_foreign" });
});
test("our-marker unmatched (source=titanos-portal, no row): 503 with exactly one hold across retries", async () => {
  const store = new MemoryStore(), d = mk(new MockBilling(), store);
  const ev = { id: "evt_o", type: "checkout.session.async_payment_succeeded", data: { object: { id: "cs_live_OURS", payment_status: "paid", payment_intent: "pi_o", metadata: { source: "titanos-portal" } } } };
  for (let i = 0; i < 3; i++) await assert.rejects(handleStripeEvent(d, ev), (e: any) => e.status === 503 && e.code === "purchase_unmatched");
  assert.equal((await store.takeFacts("unmatched:cs_live_OURS")).length, 1);
});
test("every session we create carries metadata[source]=titanos-portal on session, subscription and payment intent", async () => {
  for (const [product, key] of [["ai_growth", "subscription_data[metadata][source]"], ["leads_starter", "payment_intent_data[metadata][source]"]] as const) {
    const calls: URLSearchParams[] = [];
    const fetchFn = (async (_u: any, init: any) => { calls.push(new URLSearchParams(init.body)); return new Response(JSON.stringify({ id: "cs_live_S", url: "https://checkout.stripe.com/s" })); }) as typeof fetch;
    await startCheckout(mk(new StripeHttpBilling("rk_live_KEY", "live", fetchFn)), acct, product, undefined);
    assert.equal(calls[0].get("metadata[source]"), "titanos-portal"); assert.equal(calls[0].get(key), "titanos-portal");
  }
});
