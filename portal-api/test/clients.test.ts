// Partner and MSP multi-client view: GET /app/clients, PUT /app/clients/:domainId. Synthetic domains only (.com.au examples).
// The store is the real D1ClientStore over FakeD1 (real SQLite, the real migrations). Nothing here scans: the stored scan state is
// seeded by the owner scan route the same way the owner pages tests do it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { D1ClientStore, CLIENT_NAME_MAX } from "../src/clients.ts";
import { healthy } from "./owner_harness.ts";

const DOMAINS = ["acme.com.au", "bolt.com.au", "crest.com.au", "delta.com.au"];
async function rig(opts: { noClients?: boolean } = {}) {
  const h = make();
  const zones = new Map(DOMAINS.map((x) => [x, new MemoryZone(healthy(x))]));
  zones.get("acme.com.au")!.world.txt!["acme.com.au"] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: (x) => (zones.get(x) ?? zones.get("acme.com.au")!).doh, zones: { zoneFor: (x) => zones.get(x) } };
  const db = new FakeD1(), store = new D1ClientStore(db);
  if (!opts.noClients) h.deps.clients = { store };
  const me = await h.login("msp@acme.com.au");
  const ids: Record<string, string> = {};
  for (const x of DOMAINS) ids[x] = (await h.verifiedDomain(me.session, x)).d.id as string;
  const get = (p: string, token = me.session) => h.req("GET", p, { token });
  const put = (p: string, body?: unknown, token = me.session) => h.req("PUT", p, { token, body });
  const scan = async (x: string) => { h.clock.t += 61_000; await h.req("POST", `/app/domains/${ids[x]}/scan`, { token: me.session }); };
  return { h, me, ids, db, store, get, put, scan };
}

test("clients: every route needs a session", async () => {
  const { h, ids } = await rig();
  assert.equal((await h.req("GET", "/app/clients")).status, 401);
  assert.equal((await h.req("PUT", `/app/clients/${ids["acme.com.au"]}`, { body: { name: "X" } })).status, 401);
});
test("clients: with no labels every domain sits in the one unlabelled bucket", async () => {
  const { h, get } = await rig();
  const r = await h.j(await get("/app/clients"));
  assert.equal(r.clients.length, 1);
  assert.equal(r.clients[0].unlabelled, true); assert.equal(r.clients[0].name, "");
  assert.equal(r.clients[0].domains.length, 4); assert.equal(r.totalDomains, 4);
  assert.match(r.note, /Nothing is scanned/);
});
test("clients: grouping, case-insensitive names, A to Z, unlabelled bucket last, roll-up from stored scans", async () => {
  const { h, ids, get, put, scan } = await rig();
  await scan("acme.com.au"); await scan("bolt.com.au");
  assert.equal((await put(`/app/clients/${ids["acme.com.au"]}`, { name: "  Zed   Plumbing " })).status, 200);
  assert.equal((await h.j(await put(`/app/clients/${ids["bolt.com.au"]}`, { name: "zed plumbing" }))).name, "zed plumbing");
  assert.equal((await put(`/app/clients/${ids["crest.com.au"]}`, { name: "Apex Dental" })).status, 200);
  const r = await h.j(await get("/app/clients"));
  assert.deepEqual(r.clients.map((c: any) => c.name), ["Apex Dental", "Zed Plumbing", ""], "named A to Z then unlabelled last");
  const zed = r.clients[1];
  assert.deepEqual(zed.domains.map((x: any) => x.domain), ["acme.com.au", "bolt.com.au"]);
  assert.equal(zed.rollup.domains, 2); assert.equal(zed.rollup.unscanned, 0);
  const lv = zed.domains.map((x: any) => x.level as number);
  assert.equal(zed.rollup.worstLevel, Math.min(...lv), "worst Business Level across the client's domains");
  const acme = zed.domains[0];
  assert.ok(acme.openQuests >= 1, "acme has a missing SPF include, so an open quest");
  assert.equal(zed.rollup.openQuests, zed.domains.reduce((n: number, x: any) => n + x.openQuests, 0));
  assert.equal(zed.rollup.faultsReturned, 0);
  assert.ok(typeof acme.lastScanAt === "number");
  const apex = r.clients[0];
  assert.equal(apex.rollup.unscanned, 1); assert.equal(apex.rollup.worstLevel, null, "never scanned is Unknown, not Level 1");
  assert.equal(apex.domains[0].level, null); assert.equal(apex.domains[0].lastScanAt, null);
  const un = r.clients[2];
  assert.equal(un.unlabelled, true); assert.deepEqual(un.domains.map((x: any) => x.domain), ["delta.com.au"]);
});
test("clients: a returned fault is counted from stored state", async () => {
  const { h, ids, get, put, scan } = await rig();
  await put(`/app/clients/${ids["acme.com.au"]}`, { name: "Acme" });
  await scan("acme.com.au");
  const st = (h.deps.owner!.store as MemoryOwnerStore).m.get(ids["acme.com.au"])!;
  const f = Object.values(st.findings)[0]; f.state = "REGRESSED";
  const r = await h.j(await get("/app/clients"));
  assert.equal(r.clients.find((c: any) => c.name === "Acme").rollup.faultsReturned, 1);
});
test("clients: reading runs no scan", async () => {
  const { h, db, get } = await rig();
  const before = (h.deps.owner!.store as MemoryOwnerStore).m.size;
  await get("/app/clients");
  const after = [...(h.deps.owner!.store as MemoryOwnerStore).m.values()];
  assert.equal(after.length, before);
  assert.ok(after.every((s) => s.scans === 0), "no scan ran");
  assert.ok(db);
});
test("clients: ownership. Another account cannot label or read a foreign domain, and sees none of the first account's names", async () => {
  const { h, ids, get, put, store } = await rig();
  await put(`/app/clients/${ids["acme.com.au"]}`, { name: "Mine" });
  const other = await h.login("intruder@evil.com.au");
  assert.equal((await put(`/app/clients/${ids["acme.com.au"]}`, { name: "Stolen" }, other.session)).status, 404);
  assert.equal((await put(`/app/clients/${ids["acme.com.au"]}`, { name: null }, other.session)).status, 404, "cannot clear a foreign label either");
  assert.equal((await put(`/app/clients/dom_does_not_exist`, { name: "x" })).status, 404);
  const theirs = await h.j(await get("/app/clients", other.session));
  assert.deepEqual(theirs.clients, []); assert.equal(theirs.totalDomains, 0);
  const mine = await h.j(await get("/app/clients"));
  assert.ok(mine.clients.some((c: any) => c.name === "Mine"), "the label survived the attempts");
  assert.deepEqual((await store.listFor("someone_else")), []);
});
test("clients: the store upsert never moves a label to another account", async () => {
  const { store, ids } = await rig();
  await store.set({ domainId: ids["acme.com.au"], accountId: "acc_a", clientName: "A", updatedAt: 1 });
  await store.set({ domainId: ids["acme.com.au"], accountId: "acc_b", clientName: "B", updatedAt: 2 });
  assert.equal((await store.listFor("acc_a"))[0].clientName, "A");
  assert.deepEqual(await store.listFor("acc_b"), []);
  await store.clear("acc_b", ids["acme.com.au"]);
  assert.equal((await store.listFor("acc_a")).length, 1, "a clear by another account removes nothing");
});
test("clients: an unverified domain is refused (403) and not listed", async () => {
  const { h, me, get, put } = await rig();
  const added = await h.j(await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } }));
  assert.equal((await put(`/app/clients/${added.id}`, { name: "Later" })).status, 403);
  assert.equal((await h.j(await get("/app/clients"))).totalDomains, 4);
});
test("clients: name length and shape", async () => {
  const { h, ids, put, get } = await rig();
  const id = ids["acme.com.au"];
  assert.equal((await put(`/app/clients/${id}`, { name: "x".repeat(CLIENT_NAME_MAX) })).status, 200, "exactly the limit is fine");
  const long = await put(`/app/clients/${id}`, { name: "x".repeat(CLIENT_NAME_MAX + 1) });
  assert.equal(long.status, 400); assert.equal((await h.j(long)).error, "client_name_too_long");
  assert.equal((await h.j(await put(`/app/clients/${id}`, { name: 42 }))).error, "invalid_client_name");
  assert.equal((await h.j(await put(`/app/clients/${id}`, { name: "a<b>c" }))).error, "invalid_client_name");
  assert.equal((await h.j(await put(`/app/clients/${id}`, { name: "bad\u0007name" }))).error, "invalid_client_name");
  assert.equal((await h.j(await get("/app/clients"))).clients[0].name, "x".repeat(CLIENT_NAME_MAX), "a refused name leaves the old one in place");
  assert.equal((await h.j(await get("/app/clients"))).nameMax, CLIENT_NAME_MAX);
});
test("clients: an empty or null name clears the label and the domain goes back to the unlabelled bucket", async () => {
  const { h, ids, put, get } = await rig();
  const id = ids["acme.com.au"];
  await put(`/app/clients/${id}`, { name: "Acme" });
  assert.equal((await h.j(await get("/app/clients"))).clients.length, 2);
  assert.equal((await h.j(await put(`/app/clients/${id}`, { name: "   " }))).name, null);
  const r = await h.j(await get("/app/clients"));
  assert.equal(r.clients.length, 1); assert.equal(r.clients[0].unlabelled, true);
  await put(`/app/clients/${id}`, { name: "Again" });
  await put(`/app/clients/${id}`, {});
  assert.equal((await h.j(await get("/app/clients"))).clients.length, 1);
});
test("clients: a domain can be moved between clients and the old client disappears when empty", async () => {
  const { h, ids, put, get } = await rig();
  const id = ids["acme.com.au"];
  await put(`/app/clients/${id}`, { name: "One" });
  await put(`/app/clients/${id}`, { name: "Two" });
  assert.deepEqual((await h.j(await get("/app/clients"))).clients.map((c: any) => c.name), ["Two", ""]);
});
test("clients: without the store the API says so (503), it does not pretend", async () => {
  const { h, ids, get, put } = await rig({ noClients: true });
  assert.equal((await get("/app/clients")).status, 503);
  assert.equal((await h.j(await put(`/app/clients/${ids["acme.com.au"]}`, { name: "x" }))).error, "clients_unavailable");
});
test("clients: another method or path shape falls through to not found", async () => {
  const { h, ids, me } = await rig();
  assert.equal((await h.req("DELETE", `/app/clients/${ids["acme.com.au"]}`, { token: me.session })).status, 404);
  assert.equal((await h.req("POST", "/app/clients", { token: me.session, body: {} })).status, 404);
});
test("clients: copy has no em or en dash", async () => {
  const { h, get } = await rig();
  assert.doesNotMatch(JSON.stringify(await h.j(await get("/app/clients"))), /[–—]/);
});
