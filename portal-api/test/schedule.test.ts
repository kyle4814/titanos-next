// Scan schedule choice (saas-13): cadence enum, plan gate for daily, ownership, unverified domain 403. Synthetic domains only.
// The store is the real D1ScheduleStore over FakeD1 (real SQLite, the real migrations). No Stripe call: the paid monitor subscription is
// made through the harness webhook double.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { D1ScheduleStore, MemoryScheduleStore, CADENCES } from "../src/schedule.ts";
import { healthy } from "./owner_harness.ts";

async function rig(opts: { noSchedule?: boolean } = {}) {
  const h = make();
  const domain = "acme.com.au";
  const zone = new MemoryZone(healthy(domain));
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const store = new D1ScheduleStore(new FakeD1());
  if (!opts.noSchedule) h.deps.schedule = { store };
  const me = await h.login("owner@acme.com.au");
  const id = (await h.verifiedDomain(me.session, domain)).d.id as string;
  const get = (token = me.session) => h.req("GET", "/app/schedule", { token });
  const put = (body: unknown, token = me.session) => h.req("PUT", "/app/schedule", { token, body });
  return { h, me, id, domain, store, get, put };
}

test("schedule: both routes need a session", async () => {
  const { h } = await rig();
  assert.equal((await h.req("GET", "/app/schedule")).status, 401);
  assert.equal((await h.req("PUT", "/app/schedule", { body: { domainId: "x", cadence: "off" } })).status, 401);
});
test("schedule: a new verified domain reads as off with no invented times", async () => {
  const { h, get, id } = await rig();
  const r = await h.j(await get());
  assert.deepEqual(r.cadences, [...CADENCES]);
  assert.equal(r.schedules.length, 1);
  const s = r.schedules[0];
  assert.equal(s.domainId, id); assert.equal(s.cadence, "off"); assert.equal(s.updatedAt, null);
  assert.equal(s.lastScanAt, null); assert.equal(s.nextPlannedAt, null); assert.equal(s.monitorNextAt, null);
  assert.equal(s.monitorEntitled, false); assert.equal(s.dailyAllowed, false);
});
test("schedule: cadence enum, weekly and off save, anything else is 400", async () => {
  const { h, put, get, id } = await rig();
  for (const bad of ["hourly", "DAILY", "", null, 7, undefined, { x: 1 }]) {
    const r = await put({ domainId: id, cadence: bad });
    assert.equal(r.status, 400, JSON.stringify(bad)); assert.equal((await h.j(r)).error, "bad_cadence");
  }
  assert.equal((await put({ cadence: "weekly" })).status, 400);
  const w = await put({ domainId: id, cadence: "weekly" });
  assert.equal(w.status, 200);
  const wj = await h.j(w);
  assert.equal(wj.schedule.cadence, "weekly"); assert.ok(wj.schedule.nextPlannedAt > h.clock.t, "planned time is in the future");
  assert.equal((await h.j(await get())).schedules[0].cadence, "weekly", "survives a re-read");
  const off = await h.j(await put({ domainId: id, cadence: "off" }));
  assert.equal(off.schedule.cadence, "off"); assert.equal(off.schedule.nextPlannedAt, null);
});
test("schedule: planned time is the last scan plus one interval", async () => {
  const { h, me, id, put } = await rig();
  await h.req("POST", `/app/domains/${id}/scan`, { token: me.session });
  const w = (await h.j(await put({ domainId: id, cadence: "weekly" }))).schedule;
  assert.ok(w.lastScanAt > 0);
  assert.equal(w.nextPlannedAt, w.lastScanAt + 7 * 86_400_000);
});
test("schedule: daily is refused without a paid monitor plan (402, nothing saved)", async () => {
  const { h, put, get, id, store } = await rig();
  const r = await put({ domainId: id, cadence: "daily" });
  assert.equal(r.status, 402); assert.equal((await h.j(r)).error, "monitor_plan_required");
  assert.equal(await store.get(id), null);
  assert.equal((await h.j(await get())).schedules[0].cadence, "off");
});
test("schedule: daily is allowed once the domain holds a paid monitor subscription", async () => {
  const { h, me, domain, put, get, id } = await rig();
  await h.req("POST", "/checkout", { token: me.session, body: { product: "monitor_monthly", domain } });
  await h.pay("monitor_monthly");
  const r = await put({ domainId: id, cadence: "daily" });
  assert.equal(r.status, 200);
  const s = (await h.j(r)).schedule;
  assert.equal(s.cadence, "daily"); assert.equal(s.monitorEntitled, true); assert.equal(s.dailyAllowed, true);
  assert.equal((await h.j(await get())).schedules[0].dailyAllowed, true);
});
test("schedule: a monitor plan on one domain does not unlock daily on another", async () => {
  const { h, me, domain, put } = await rig();
  const other = (await h.verifiedDomain(me.session, "bolt.com.au")).d.id as string;
  await h.req("POST", "/checkout", { token: me.session, body: { product: "monitor_monthly", domain } });
  await h.pay("monitor_monthly");
  assert.equal((await put({ domainId: other, cadence: "daily" })).status, 402);
});
test("schedule: another account's domain is 404 and its row is untouched", async () => {
  const { h, id, put, store } = await rig();
  await put({ domainId: id, cadence: "weekly" });
  const eve = await h.login("eve@evil.com.au");
  const r = await put({ domainId: id, cadence: "off" }, eve.session);
  assert.equal(r.status, 404);
  assert.equal((await store.get(id))!.cadence, "weekly");
  assert.deepEqual((await h.j(await h.req("GET", "/app/schedule", { token: eve.session }))).schedules, [], "eve sees none of it");
  assert.equal((await put({ domainId: "dom_nope", cadence: "off" }, eve.session)).status, 404);
});
test("schedule: an unverified domain is 403 and is not listed", async () => {
  const { h, me, put, get } = await rig();
  const d = await h.j(await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } }));
  const r = await put({ domainId: d.id, cadence: "weekly" });
  assert.equal(r.status, 403); assert.equal((await h.j(r)).error, "domain_not_verified");
  assert.ok(!(await h.j(await get())).schedules.some((s: any) => s.domainId === d.id));
});
test("schedule: not wired means 503, not a silent success", async () => {
  const { h, get, put, id } = await rig({ noSchedule: true });
  assert.equal((await get()).status, 503);
  assert.equal((await put({ domainId: id, cadence: "off" })).status, 503);
});
test("schedule: D1 store refuses to overwrite another account's row, memory store agrees", async () => {
  for (const s of [new D1ScheduleStore(new FakeD1()), new MemoryScheduleStore()]) {
    await s.put({ domainId: "d1", accountId: "a1", cadence: "weekly", updatedAt: 1 });
    await s.put({ domainId: "d1", accountId: "a2", cadence: "off", updatedAt: 2 });
    assert.deepEqual(await s.get("d1"), { domainId: "d1", accountId: "a1", cadence: "weekly", updatedAt: 1 });
    await s.put({ domainId: "d1", accountId: "a1", cadence: "off", updatedAt: 3 });
    assert.equal((await s.get("d1"))!.cadence, "off");
    assert.deepEqual((await s.listFor("a2")), []);
  }
});
test("schedule: migration is additive, the CHECK rejects an unknown cadence, and the monitor cron does not read the table", async () => {
  const db = new FakeD1();
  await assert.rejects(async () => { await db.prepare("INSERT INTO scan_schedule (domain_id, account_id, cadence, updated_at) VALUES ('d','a','hourly',1)").run(); });
  const { readFileSync } = await import("node:fs");
  const sql = readFileSync(new URL("../migrations/0033_scan_schedule.sql", import.meta.url), "utf8");
  assert.doesNotMatch(sql, /\b(DROP|ALTER|DELETE)\b/i);
  assert.doesNotMatch(readFileSync(new URL("../src/owner/cron.ts", import.meta.url), "utf8"), /scan_schedule|schedule\.ts/);
});
test("schedule: CORS preflight allows PUT (the page calls PUT /app/schedule cross-origin, a missing PUT blocks it in the browser)", async () => {
  const h = make();
  const r = await (await import("../src/index.ts")).handle(new Request("https://api.test/app/schedule", { method: "OPTIONS", headers: { origin: "https://titanos.tech" } }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, h.deps);
  assert.match(r.headers.get("access-control-allow-methods") ?? "", /\bPUT\b/);
});
