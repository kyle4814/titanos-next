// Hours-given-back ledger: derived from stored owner state, sum equals the overview hours, reversed rows add nothing, tenant scoped.
// Synthetic domains only (example.com.au). In-memory owner store and zones: no network, no Stripe, no model call.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { healthy } from "./owner_harness.ts";

async function rig() {
  const h = make();
  const domain = "acme.example.com.au", domain2 = "bolt.example.com.au";
  const zone = new MemoryZone(healthy(domain));
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const me = await h.login("owner@acme.example.com.au");
  const a = (await h.verifiedDomain(me.session, domain)).d.id as string;
  const b = (await h.verifiedDomain(me.session, domain2)).d.id as string;
  const get = (p: string, token = me.session) => h.req("GET", p, { token });
  const post = (p: string, body?: unknown, token = me.session) => h.req("POST", p, { token, body });
  const ledger = async (token = me.session) => h.j(await get("/app/hours-ledger", token));
  const overviewMinutes = async (id: string) => (await h.j(await get(`/app/domains/${id}`))).hours.minutes as number;
  return { h, me, a, b, domain, zone, get, post, ledger, overviewMinutes };
}

test("hours ledger: needs a session", async () => {
  const { h } = await rig();
  assert.equal((await h.req("GET", "/app/hours-ledger")).status, 401);
});
test("hours ledger: no scan yet means no rows and a zero total, labelled MODELLED", async () => {
  const { ledger } = await rig();
  const l = await ledger();
  assert.equal(l.modelled, true);
  assert.match(l.label, /MODELLED/);
  assert.deepEqual(l.entries, []);
  assert.equal(l.total.minutes, 0);
});
test("hours ledger: a proven fix is one counted row and the total equals the overview hours", async () => {
  const { h, a, post, ledger, overviewMinutes } = await rig();
  await post(`/app/domains/${a}/scan`);
  assert.equal((await ledger()).entries.length, 0, "an open fault earns nothing");
  const f = await h.j(await post(`/app/domains/${a}/fix`, { check: "SPF" }));
  assert.equal(f.result, "proven");
  const l = await ledger();
  const counted = l.entries.filter((e: any) => e.kind === "counted");
  assert.equal(counted.length, 1);
  const e = counted[0];
  assert.equal(e.check, "SPF"); assert.equal(e.domainId, a);
  assert.ok(e.minutesByHand > e.minutesWithPlan && e.minutesWithPlan > 0);
  assert.equal(e.countedMinutes, e.minutesByHand - e.minutesWithPlan);
  assert.equal(l.total.minutes, await overviewMinutes(a), "ledger total equals the overview figure");
  assert.equal(l.total.minutes, e.countedMinutes);
  assert.equal(l.total.hours, Math.round((l.total.minutes / 60) * 10) / 10);
});
test("hours ledger: a returned fault is listed as reversed and excluded from the total, like the overview", async () => {
  const { h, a, zone, domain, post, ledger, overviewMinutes } = await rig();
  await post(`/app/domains/${a}/scan`);
  await post(`/app/domains/${a}/fix`, { check: "SPF" });
  assert.ok((await ledger()).total.minutes > 0);
  zone.world.txt![domain] = ["v=spf1 +all"];
  h.clock.t += 61_000; await post(`/app/domains/${a}/scan`);
  const l = await ledger();
  const spf = l.entries.filter((e: any) => e.check === "SPF");
  assert.ok(spf.some((e: any) => e.kind === "reversed" && e.reason === "fault_returned" && e.countedMinutes === 0 && e.modelledMinutes > 0), "listed as reversed");
  assert.ok(!spf.some((e: any) => e.kind === "counted"), "regressed finding is not counted");
  assert.equal(l.total.minutes, 0);
  assert.equal(await overviewMinutes(a), 0);
});
test("hours ledger: an undone fix is a reversed row, not a counted one, and the totals still match the overview", async () => {
  const { h, a, post, ledger, overviewMinutes } = await rig();
  await post(`/app/domains/${a}/scan`);
  const f = await h.j(await post(`/app/domains/${a}/fix`, { check: "SPF" }));
  h.clock.t += 61_000;
  assert.equal((await post(`/app/domains/${a}/fixes/${f.fixId}/undo`)).status, 200);
  const l = await ledger();
  assert.ok(l.entries.some((e: any) => e.kind === "reversed" && e.reason === "undone" && e.check === "SPF" && e.countedMinutes === 0));
  assert.ok(!l.entries.some((e: any) => e.kind === "counted"));
  assert.equal(l.total.minutes, 0);
  assert.equal(l.total.minutes, await overviewMinutes(a));
});
test("hours ledger: counted rows sort before reversed rows and per-domain totals add up to the grand total", async () => {
  const { h, a, b, post, ledger, overviewMinutes } = await rig();
  await post(`/app/domains/${a}/scan`);
  await post(`/app/domains/${a}/fix`, { check: "SPF" });
  const l = await ledger();
  const kinds = l.entries.map((e: any) => e.kind);
  assert.deepEqual(kinds, [...kinds].sort((x: string, y: string) => (x === y ? 0 : x === "counted" ? -1 : 1)));
  assert.equal(l.domains.length, 2);
  assert.equal(l.domains.reduce((s: number, x: any) => s + x.minutes, 0), l.total.minutes);
  assert.equal(l.domains.find((x: any) => x.domainId === a).minutes, await overviewMinutes(a));
  assert.equal(l.domains.find((x: any) => x.domainId === b).minutes, 0);
  assert.ok(h);
});
test("hours ledger: scoping: another account sees nothing of this account's rows", async () => {
  const { h, a, post, ledger } = await rig();
  await post(`/app/domains/${a}/scan`);
  await post(`/app/domains/${a}/fix`, { check: "SPF" });
  assert.ok((await ledger()).entries.length > 0);
  const other = await h.login("intruder@evil.example.com.au");
  const l = await ledger(other.session);
  assert.deepEqual(l.entries, []); assert.deepEqual(l.domains, []); assert.equal(l.total.minutes, 0);
});
test("hours ledger: copy has no em or en dashes and every figure carries the MODELLED label", async () => {
  const { a, post, ledger } = await rig();
  await post(`/app/domains/${a}/scan`);
  await post(`/app/domains/${a}/fix`, { check: "SPF" });
  const l = await ledger();
  assert.doesNotMatch(JSON.stringify(l), /[–—]/);
  assert.match(l.label, /MODELLED/); assert.match(l.floor, /re-scan/);
});
