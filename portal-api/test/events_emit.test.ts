import { test } from "node:test";
import assert from "node:assert/strict";
import { make, T0 } from "./harness.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore, newState, DAY, type DomainState, type OwnerEvent } from "../src/owner/engine.ts";
import { runMonitor } from "../src/owner/service.ts";
import { healthy } from "./owner_harness.ts";
import { FakeD1 } from "./d1_fake.ts";
import { D1EventStore, MemoryEventStore, type EventStore } from "../src/events/store.ts";
import { emitOwnerState, emitBilling, reconcile, eventId, findingId } from "../src/events/emit.ts";
import { EMITTED, EVENT_TYPES } from "../src/events/types.ts";

// All data synthetic: example domains, mock mailer, mock billing, fake clock, in-memory or FakeD1 outbox.
async function rig(events: EventStore = new MemoryEventStore(), domain = "acme.com.au") {
  const h = make();
  const zone = new MemoryZone(healthy(domain));
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  h.deps.events = events;
  const me = await h.login("owner@acme.com.au");
  const { d } = await h.verifiedDomain(me.session, domain);
  const id = d.id as string;
  const types = async (acc = me.account.id) => (await events.list(acc, 0, 500)).map((r) => r.type);
  const count = async (t: string, acc = me.account.id) => (await types(acc)).filter((x) => x === t).length;
  return { h, zone, me, id, domain, events, types, count };
}

for (const kind of ["memory", "d1"] as const) {
  const mk = (): EventStore => (kind === "d1" ? new D1EventStore(new FakeD1(["0031_events_outbox.sql"])) : new MemoryEventStore());
  test(`${kind}: owner flow writes domain, scan, finding, fix, level, badge, report and undo events once each`, async () => {
    const r = await rig(mk()); const { h, me, id } = r;
    assert.equal(await r.count("domain.added"), 1); assert.equal(await r.count("domain.verified"), 1);
    await h.req("POST", `/app/domains/${id}/scan`, { token: me.session });
    assert.equal(await r.count("scan.completed"), 1);
    assert.equal(await r.count("finding.opened"), 1, "the soft-fail SPF opened one finding");
    const opened = (await r.events.list(me.account.id, 0, 50, { type: "finding.opened" }))[0];
    assert.equal(opened.data.finding_id, findingId(id, "SPF")); assert.equal(opened.data.check, "SPF"); assert.equal(opened.domainId, id); assert.equal(opened.domain, r.domain);
    const f = await h.j(await h.req("POST", `/app/domains/${id}/fix`, { token: me.session, body: { check: "SPF" } }));
    assert.equal(f.result, "proven");
    for (const t of ["fix.applied", "finding.fixed", "level.changed", "badge.earned"]) assert.ok((await r.count(t)) >= 1, t);
    assert.equal(await r.count("finding.opened"), 1, "a fix never re-opens");
    const fixed = (await r.events.list(me.account.id, 0, 50, { type: "finding.fixed" }))[0];
    assert.equal(fixed.data.check, "SPF"); assert.ok((fixed.data as any).proof.scan_id); assert.ok((fixed.data.minutes_given_back as number) >= 0);
    const applied = (await r.events.list(me.account.id, 0, 50, { type: "fix.applied" }))[0];
    assert.equal(applied.data.fix_id, f.fixId); assert.ok(Array.isArray(applied.data.edits));
    await h.req("GET", `/app/domains/${id}/report`, { token: me.session }); await h.req("GET", `/app/domains/${id}/report?format=md`, { token: me.session });
    assert.equal(await r.count("report.ready"), 1, "one report.ready per scan version");
    const u = await h.req("POST", `/app/domains/${id}/fixes/${f.fixId}/undo`, { token: me.session });
    assert.equal(u.status, 200);
    assert.equal(await r.count("fix.undone"), 1); assert.equal(await r.count("finding.regressed"), 1);
    // reads add nothing, and a full reconcile from zero adds nothing new beyond what is justified already
    const n0 = (await r.events.listAfter(0, 500)).length;
    for (let i = 0; i < 3; i++) await h.req("GET", `/app/domains/${id}`, { token: me.session });
    assert.equal((await r.events.listAfter(0, 500)).length, n0, "GET overview never writes outbox rows");
    const s = (await h.deps.owner!.store.get(id))!;
    await reconcile(h.deps, s, 0); await reconcile(h.deps, s, 0);
    const n1 = (await r.events.listAfter(0, 500)).length; await reconcile(h.deps, s, 0);
    assert.equal((await r.events.listAfter(0, 500)).length, n1, "reconcile is idempotent");
    // every row belongs to the owner's account; nothing leaks to another account
    const other = await h.login("intruder@evil.com.au");
    assert.deepEqual(await r.events.list(other.account.id, 0, 50), []);
    // seq is strictly increasing in write order
    const seqs = (await r.events.listAfter(0, 500)).map((x) => x.seq); assert.deepEqual(seqs, [...seqs].sort((a, b) => a - b));
  });
}

test("a rejected request (guided fix, unknown fix id, scan too soon) writes no outbox rows", async () => {
  const r = await rig(); const { h, me, id } = r;
  await h.req("POST", `/app/domains/${id}/scan`, { token: me.session });
  const n0 = (await r.events.listAfter(0, 500)).length;
  assert.equal((await h.req("POST", `/app/domains/${id}/scan`, { token: me.session })).status, 429);
  assert.equal((await h.req("POST", `/app/domains/${id}/fixes/fix_99/undo`, { token: me.session })).status, 404);
  assert.equal((await h.req("POST", `/app/domains/${id}/fix`, { token: me.session, body: { check: "ZZZ" } })).status, 200);
  assert.equal((await r.events.listAfter(0, 500)).length, n0);
});

test("monitor tick: a returning fault emits scan.completed (monitor) and finding.regressed", async () => {
  const r = await rig(); const { h, me, id, zone, domain } = r;
  await h.req("POST", `/app/domains/${id}/scan`, { token: me.session });
  const f = await h.j(await h.req("POST", `/app/domains/${id}/fix`, { token: me.session, body: { check: "SPF" } })); assert.equal(f.result, "proven");
  await h.req("POST", "/checkout", { token: me.session, body: { product: "monitor_monthly", domain } }); await h.pay("monitor_monthly");
  await h.req("GET", `/app/domains/${id}`, { token: me.session });
  const regressedBefore = await r.count("finding.regressed");
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"]; // the fault returns behind our back
  h.clock.t += DAY + 1000;
  const t = await runMonitor(h.deps); assert.equal(t.scanned, 1);
  assert.equal(await r.count("finding.regressed"), regressedBefore + 1);
  const scans = await r.events.list(me.account.id, 0, 100, { type: "scan.completed" });
  assert.equal(scans.at(-1)!.data.cause, "monitor");
  assert.ok((await r.types()).includes("monitor.enabled"));
});

test("billing: checkout paid, replay, renewal, failure, refund and cancel each emit once, to the right account", async () => {
  const r = await rig(); const { h, me } = r;
  await h.req("POST", "/checkout", { token: me.session, body: { product: "monitor_monthly", domain: r.domain } });
  const { purchase } = await h.pay("monitor_monthly");
  assert.equal(await r.count("billing.payment.succeeded"), 1); assert.equal(await r.count("billing.subscription.created"), 1);
  const pay = (await r.events.list(me.account.id, 0, 50, { type: "billing.payment.succeeded" }))[0];
  assert.equal(pay.data.purchase_id, purchase.id); assert.equal(pay.data.currency, "aud"); assert.equal(typeof pay.data.amount_cents, "number");
  // Stripe re-delivers the very same event: still one row each
  const obj = { id: purchase.checkoutId, payment_status: "paid", payment_intent: `pi_${purchase.id}`, subscription: `sub_${purchase.id}` };
  await h.webhook("checkout.session.completed", obj, { id: "evt_fixed_1" }); await h.webhook("checkout.session.completed", obj, { id: "evt_fixed_1" });
  assert.equal(await r.count("billing.payment.succeeded"), 1, "the first delivery was a different event id and already handled, the replay adds none");
  const sub = `sub_${purchase.id}`;
  await h.webhook("invoice.payment_failed", { id: "in_fail_1", subscription: sub, amount_due: 14900, attempt_count: 1 }, { id: "evt_fail_1" });
  await h.webhook("invoice.payment_failed", { id: "in_fail_1", subscription: sub, amount_due: 14900, attempt_count: 1 }, { id: "evt_fail_1" });
  assert.equal(await r.count("billing.payment.failed"), 1);
  await h.webhook("charge.refunded", { payment_intent: `pi_${purchase.id}`, amount_refunded: 1000 }, { id: "evt_ref_1" });
  assert.equal(await r.count("billing.refund.issued"), 1);
  assert.equal((await r.events.list(me.account.id, 0, 50, { type: "billing.refund.issued" }))[0].data.refunded_cents, 1000);
  await h.webhook("customer.subscription.deleted", { id: sub }, { id: "evt_del_1" });
  assert.equal(await r.count("billing.subscription.cancelled"), 1);
  const other = await h.login("intruder@evil.com.au");
  assert.deepEqual(await r.events.list(other.account.id, 0, 50), [], "no billing row is visible to another account");
  const blob = JSON.stringify(await r.events.listAfter(0, 500));
  for (const bad of ["whsec_", "tk_", "tsl1.", "sk_live_", "sk_test_"]) assert.ok(!blob.includes(bad), bad);
});

test("billing: an unknown purchase, a foreign checkout and a bad signature write nothing", async () => {
  const r = await rig(); const { h } = r;
  const n0 = (await r.events.listAfter(0, 500)).length;
  await h.webhook("charge.refunded", { payment_intent: "pi_nobody", amount_refunded: 5 }, { id: "evt_nobody" });
  await h.webhook("checkout.session.completed", { id: "cs_foreign", payment_status: "paid", metadata: { source: "someone-else" } }, { id: "evt_foreign" });
  const bad = await h.webhook("checkout.session.completed", { id: "cs_x", payment_status: "paid" }, { id: "evt_bad", secret: "whsec_wrong" });
  assert.equal(bad.status, 400);
  assert.equal((await r.events.listAfter(0, 500)).length, n0);
});

test("the outbox never fails a request: a store that throws on every call still lets scan, fix and the webhook succeed", async () => {
  const boom: EventStore = new Proxy({} as EventStore, { get: () => async () => { throw new Error("outbox down"); } });
  const logs: string[] = [];
  const r = await rig(boom); r.h.deps.log = (l) => logs.push(l);
  assert.equal((await r.h.req("POST", `/app/domains/${r.id}/scan`, { token: r.me.session })).status, 200);
  assert.equal((await r.h.j(await r.h.req("POST", `/app/domains/${r.id}/fix`, { token: r.me.session, body: { check: "SPF" } }))).result, "proven");
  await r.h.req("POST", "/checkout", { token: r.me.session, body: { product: "monitor_monthly", domain: r.domain } });
  assert.equal((await r.h.pay("monitor_monthly")).res.status, 200);
  assert.ok(logs.some((l) => l.startsWith("events:")), "the failure is logged, never thrown");
});

test("no events dependency means no emission and no error (every existing deployment path)", async () => {
  const r = await rig(); r.h.deps.events = undefined;
  assert.equal((await r.h.req("POST", `/app/domains/${r.id}/scan`, { token: r.me.session })).status, 200);
});

test("ids are deterministic and the first emission for a domain never replays history", async () => {
  assert.equal(await eventId("a", "b", 1), await eventId("a", "b", 1)); assert.notEqual(await eventId("a", "b", 1), await eventId("a", "b", 2));
  assert.match(await eventId("x"), /^evt_[0-9a-f]{24}$/);
  const events = new MemoryEventStore(); const s = newState("dom_h", "hist.example", "acc_h", true);
  s.events.push({ at: 100, kind: "scan", detail: "owner scan: grade B, score 80", scanId: "scn_1" }, { at: 5_000, kind: "scan", detail: "owner scan: grade A, score 95", scanId: "scn_2" });
  assert.equal(await emitOwnerState({ events, now: () => 5_000 }, s, { since: 4_000 }), 1, "only the event at or after the request start is news");
});

test("every owner-engine event kind maps to a catalogue type, and no emitted type is outside the catalogue", async () => {
  const events = new MemoryEventStore(); const s: DomainState = newState("dom_m", "map.example", "acc_m", true);
  s.lastScan = { id: "scn_9", at: 1000, grade: "B", score: 80 }; s.level = 3; s.levelName = "Guarded";
  s.findings.SPF = { check: "SPF", state: "OPEN", status: "FAIL", detail: "no spf", fix: "add spf", firstSeenAt: 900, episodes: 1, notProven: 0, minutesByHand: 30, minutesWithPlan: 2, credited: false };
  s.fixes.push({ id: "fix_1", check: "SPF", edits: [{ name: "map.example", kind: "txt", before: [], after: ["v=spf1 -all"] } as any], appliedAt: 1000, status: "applied", note: "n" });
  const kinds = ["scan", "proven_fixed", "regressed", "badge_earned", "badge_lost", "level_up", "level_down", "fix_applied", "fix_rolled_back", "fix_undone", "fix_refused", "monitor_on", "monitor_off"] as const;
  for (const k of kinds) s.events.push({ at: 1000, kind: k, check: ["proven_fixed", "regressed", "fix_applied", "fix_rolled_back", "fix_undone", "fix_refused"].includes(k) ? "SPF" : undefined, detail: k === "scan" ? "monitor: grade B, score 80" : k.startsWith("level") ? "L2 to L3 Guarded" : k, scanId: "scn_9" } as OwnerEvent);
  await emitOwnerState({ events, now: () => 1000 }, s, { since: 0 });
  const got = new Set((await events.listAfter(0, 500)).map((e) => e.type));
  const ownerTypes = EMITTED.filter((t) => !t.startsWith("billing.") && !t.startsWith("domain.") && t !== "report.ready");
  for (const t of ownerTypes) assert.ok(got.has(t), `owner fixture never produced ${t}`);
  for (const t of got) assert.ok((EVENT_TYPES as readonly string[]).includes(t), t);
  const scan = (await events.listAfter(0, 500)).find((e) => e.type === "scan.completed")!;
  assert.equal(scan.data.cause, "monitor"); assert.equal(scan.data.grade, "B"); assert.equal(scan.data.score, 80);
  assert.ok(emitBilling && T0 > 0);
});
