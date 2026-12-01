// Public status page: opt-in only, unguessable slug, five fields and nothing else, same 404 for off and unknown.
// Store is the real D1StatusPageStore over FakeD1 (real SQLite, the real migrations). Synthetic domains only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { D1StatusPageStore, MemoryStatusPageStore, SLUG_RE, newSlug } from "../src/statuspage.ts";
import { healthy } from "./owner_harness.ts";

async function rig() {
  const h = make();
  const domain = "acme.com.au";
  const zone = new MemoryZone(healthy(domain));
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"];
  const owner = new MemoryOwnerStore();
  h.deps.owner = { store: owner, doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const db = new FakeD1(), store = new D1StatusPageStore(db);
  h.deps.statusPages = { store };
  const me = await h.login("owner@acme.com.au");
  const id = (await h.verifiedDomain(me.session, domain)).d.id as string;
  const put = (body: unknown, token = me.session) => h.req("PUT", "/app/status-page", { token, body });
  const list = async (token = me.session) => h.j(await h.req("GET", "/app/status-page", { token }));
  const pub = (slug: string) => h.req("GET", `/status/${slug}`);
  return { h, me, id, domain, db, store, owner, put, list, pub };
}

test("status page: routes need a session, the public route does not", async () => {
  const { h, pub } = await rig();
  assert.equal((await h.req("GET", "/app/status-page")).status, 401);
  assert.equal((await h.req("PUT", "/app/status-page", { body: { domainId: "x", enabled: true } })).status, 401);
  assert.equal((await pub("abcdefghijklmnop")).status, 404, "unknown slug is 404, not 401");
});
test("status page: off by default for every verified domain, and no row is written until the owner opts in", async () => {
  const { list, id, db, domain } = await rig();
  const l = await list();
  assert.equal(l.pages.length, 1);
  assert.deepEqual(l.pages[0], { domainId: id, domain, enabled: false, slug: null, path: null });
  assert.equal((db.db.prepare("SELECT COUNT(*) AS n FROM status_pages").get() as any).n, 0);
});
test("status page: slug is 16 unguessable characters, not derived from the domain, and differs per switch-on", async () => {
  const { h, put, id, domain } = await rig();
  const on = await h.j(await put({ domainId: id, enabled: true }));
  assert.equal(on.enabled, true);
  assert.match(on.slug, SLUG_RE);
  assert.equal(on.path, `/status?s=${on.slug}`);
  assert.ok(!on.slug.includes(domain.split(".")[0]) && !on.slug.includes(id.replace(/\W/g, "")));
  const again = await h.j(await put({ domainId: id, enabled: true }));
  assert.equal(again.slug, on.slug, "switching on twice keeps the same slug");
  const seen = new Set(Array.from({ length: 2000 }, () => newSlug()));
  assert.equal(seen.size, 2000, "no collisions in 2000 draws");
  for (const s of seen) assert.match(s, SLUG_RE);
});
test("status page: the public answer is exactly five fields and leaks no findings, evidence or ids", async () => {
  const { h, put, id, pub, owner, domain } = await rig();
  await h.req("POST", `/app/domains/${id}/scan`, { token: (await h.login("owner@acme.com.au")).session });
  const on = await h.j(await put({ domainId: id, enabled: true }));
  const r = await pub(on.slug);
  assert.equal(r.status, 200);
  const raw = await r.text();
  const j = JSON.parse(raw);
  assert.deepEqual(Object.keys(j).sort(), ["domain", "grade", "lastScanAt", "level", "levelName"]);
  assert.equal(j.domain, domain);
  assert.ok(typeof j.grade === "string" && typeof j.lastScanAt === "number" && typeof j.level === "number");
  const st = (await owner.get(id))!;
  assert.ok(Object.keys(st.findings).length > 0, "the domain does have findings in its state");
  for (const f of Object.values(st.findings)) { assert.ok(!raw.includes(f.detail), "no finding detail"); }
  for (const bad of ["SPF", "DMARC", "finding", "evidence", "detail", id, "owner@acme.com.au", "accountId", "domainId", "xp", "fixes"]) assert.ok(!raw.includes(bad), `leaks ${bad}`);
  assert.equal(r.headers.get("cache-control"), "no-store");
});
test("status page: a domain never scanned shows no level and no grade rather than invented values", async () => {
  const { h, put, id, pub } = await rig();
  const on = await h.j(await put({ domainId: id, enabled: true }));
  const j = await h.j(await pub(on.slug));
  assert.deepEqual({ level: j.level, levelName: j.levelName, lastScanAt: j.lastScanAt, grade: j.grade }, { level: null, levelName: null, lastScanAt: null, grade: null });
});
test("status page: disable returns the same 404 as an unknown slug, and re-enabling issues a new slug (old link stays dead)", async () => {
  const { h, put, id, pub, list } = await rig();
  const on = await h.j(await put({ domainId: id, enabled: true }));
  assert.equal((await pub(on.slug)).status, 200);
  const off = await h.j(await put({ domainId: id, enabled: false }));
  assert.deepEqual({ enabled: off.enabled, slug: off.slug, path: off.path }, { enabled: false, slug: null, path: null });
  const dead = await pub(on.slug), unknown = await pub("zzzzzzzzzzzzzzzz");
  assert.equal(dead.status, 404); assert.equal(unknown.status, 404);
  assert.equal(await dead.text(), await unknown.text(), "byte-identical body for disabled and unknown");
  const back = await h.j(await put({ domainId: id, enabled: true }));
  assert.notEqual(back.slug, on.slug);
  assert.equal((await pub(on.slug)).status, 404, "the old link does not come back");
  assert.equal((await pub(back.slug)).status, 200);
  assert.equal((await list()).pages[0].slug, back.slug);
});
test("status page: malformed slugs are the same 404 and never reach the store", async () => {
  const { h, db } = await rig();
  const before = db.log.length;
  const bodies = new Set<string>();
  for (const s of ["a", "ABCDEFGHIJKLMNOP", "abcdefghijklmnop1", "abcdefghijklmno%27", "..%2F..%2Fapp", "0000000000000000"]) {
    const r = await h.req("GET", `/status/${s}`); assert.equal(r.status, 404, s); bodies.add(await r.text());
  }
  assert.equal(bodies.size, 1);
  assert.equal(db.log.length, before, "no query ran for a malformed slug");
});
test("status page: only a verified domain of your own can be switched on; input is validated", async () => {
  const { h, me, id, put } = await rig();
  const other = await h.login("intruder@evil.com.au");
  assert.equal((await put({ domainId: id, enabled: true }, other.session)).status, 404, "a foreign domain looks absent");
  assert.equal((await h.req("GET", "/app/status-page", { token: other.session }).then((r) => r.json()) as any).pages.length, 0);
  const added = await h.j(await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } }));
  assert.equal((await put({ domainId: added.id, enabled: true })).status, 403);
  assert.equal((await put({ domainId: id })).status, 400);
  assert.equal((await put({ domainId: id, enabled: "yes" })).status, 400);
  assert.equal((await put({ enabled: true })).status, 400);
});
test("status page: another account cannot turn a page off", async () => {
  const { h, put, id, pub } = await rig();
  const on = await h.j(await put({ domainId: id, enabled: true }));
  const other = await h.login("intruder@evil.com.au");
  assert.equal((await put({ domainId: id, enabled: false }, other.session)).status, 404);
  assert.equal((await pub(on.slug)).status, 200);
});
test("status page: a domain that loses its verification stops answering publicly", async () => {
  const { h, put, id, pub, store } = await rig();
  const on = await h.j(await put({ domainId: id, enabled: true }));
  const row = await h.deps.store.domainById(id);
  assert.ok(row);
  (row as any).verifiedAt = undefined;
  assert.equal((await pub(on.slug)).status, 404);
  assert.ok(store);
});
test("status page: not configured is 503 for the owner and an indistinguishable 404 for the public", async () => {
  const { h, me, id } = await rig();
  delete (h.deps as any).statusPages;
  assert.equal((await h.req("GET", "/app/status-page", { token: me.session })).status, 503);
  assert.equal((await h.req("PUT", "/app/status-page", { token: me.session, body: { domainId: id, enabled: true } })).status, 503);
  assert.equal((await h.req("GET", "/status/abcdefghijklmnop")).status, 404);
});
test("status page: memory store follows the same contract as D1 (re-key on re-enable, disable keeps the row)", async () => {
  for (const mk of [() => new MemoryStatusPageStore(), () => new D1StatusPageStore(new FakeD1())]) {
    const s = mk();
    assert.equal(await s.byDomain("a", "d"), null);
    const r1 = await s.enable("a", "d", "aaaaaaaaaaaaaaaa", 1);
    assert.deepEqual([r1.slug, r1.enabled], ["aaaaaaaaaaaaaaaa", true]);
    const r2 = await s.enable("a", "d", "bbbbbbbbbbbbbbbb", 2);
    assert.equal(r2.slug, "aaaaaaaaaaaaaaaa", "already on keeps its slug");
    await s.disable("a", "d");
    assert.equal((await s.bySlug("aaaaaaaaaaaaaaaa"))!.enabled, false);
    const r3 = await s.enable("a", "d", "cccccccccccccccc", 3);
    assert.deepEqual([r3.slug, r3.enabled], ["cccccccccccccccc", true]);
    assert.equal(await s.bySlug("aaaaaaaaaaaaaaaa"), null, "old slug is gone");
  }
});
test("statuspage: CORS preflight allows PUT (the page calls PUT /app/status-page cross-origin, a missing PUT blocks it in the browser)", async () => {
  const h = make();
  const r = await (await import("../src/index.ts")).handle(new Request("https://api.test/app/status-page", { method: "OPTIONS", headers: { origin: "https://titanos.tech" } }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, h.deps);
  assert.match(r.headers.get("access-control-allow-methods") ?? "", /\bPUT\b/);
});
