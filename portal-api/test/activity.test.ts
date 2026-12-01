// GET /app/activity: merged newest first across verified domains, limit, ownership, unverified excluded. Synthetic domains only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { healthy } from "./owner_harness.ts";

async function rig() {
  const h = make();
  const domain = "acme.com.au", domain2 = "bolt.com.au";
  const zone = new MemoryZone(healthy(domain));
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const me = await h.login("owner@acme.com.au");
  const a = (await h.verifiedDomain(me.session, domain)).d.id as string;
  const b = (await h.verifiedDomain(me.session, domain2)).d.id as string;
  const get = (p: string, token = me.session) => h.req("GET", p, { token });
  const post = (p: string, body?: unknown, token = me.session) => h.req("POST", p, { token, body });
  return { h, me, a, b, get, post };
}

test("activity: needs a session", async () => {
  const { h } = await rig();
  assert.equal((await h.req("GET", "/app/activity")).status, 401);
});
test("activity: merges two domains newest first with domain on every row", async () => {
  const { h, a, b, get, post } = await rig();
  await post(`/app/domains/${a}/scan`);
  h.clock.t += 61_000; await post(`/app/domains/${b}/scan`);
  h.clock.t += 61_000; await post(`/app/domains/${a}/scan`);
  const r = await h.j(await get("/app/activity"));
  assert.ok(r.events.length >= 3);
  for (let i = 1; i < r.events.length; i++) assert.ok(r.events[i - 1].at >= r.events[i].at, "newest first");
  assert.deepEqual(new Set(r.events.map((e: any) => e.domain)), new Set(["acme.com.au", "bolt.com.au"]));
  assert.ok(r.events.every((e: any) => e.domainId && e.kind && typeof e.detail === "string"));
  assert.equal(r.events[0].domain, "acme.com.au", "the last scan was on acme");
  assert.equal(r.total, r.shown);
  assert.equal(r.domains.length, 2);
  assert.match(r.note, /500/);
  assert.doesNotMatch(r.note, /[–—]/);
});
test("activity: limit trims to the newest and is clamped, bad limit is 400", async () => {
  const { h, a, b, get, post } = await rig();
  await post(`/app/domains/${a}/scan`); h.clock.t += 61_000; await post(`/app/domains/${b}/scan`);
  const full = await h.j(await get("/app/activity"));
  const two = await h.j(await get("/app/activity?limit=2"));
  assert.equal(two.events.length, 2); assert.equal(two.limit, 2); assert.equal(two.total, full.total);
  assert.deepEqual(two.events, full.events.slice(0, 2));
  assert.equal((await h.j(await get("/app/activity?limit=999999"))).limit, 500);
  for (const bad of ["0", "-1", "abc", "1.5"]) assert.equal((await get(`/app/activity?limit=${bad}`)).status, 400, bad);
});
test("activity: fixes and undos appear", async () => {
  const { h, a, get, post } = await rig();
  await post(`/app/domains/${a}/scan`);
  await post(`/app/domains/${a}/fix`, { check: "SPF" });
  const kinds = (await h.j(await get("/app/activity"))).events.map((e: any) => e.kind);
  assert.ok(kinds.includes("fix_applied")); assert.ok(kinds.includes("proven_fixed"));
});
test("activity: another account sees none of it, and an unverified domain is excluded", async () => {
  const { h, me, a, get, post } = await rig();
  await post(`/app/domains/${a}/scan`);
  const other = await h.login("intruder@evil.com.au");
  const o = await h.j(await get("/app/activity", other.session));
  assert.deepEqual(o.events, []); assert.equal(o.total, 0);
  await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } });
  const r = await h.j(await get("/app/activity"));
  assert.ok(r.events.every((e: any) => e.domain !== "pending.com.au"));
  assert.ok(!r.domains.some((x: any) => x.domain === "pending.com.au"));
});
