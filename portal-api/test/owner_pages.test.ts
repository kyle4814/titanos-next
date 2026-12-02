// Owner plan pages API: cross-domain findings, quests, reports, scan history, hire requests. Synthetic domains only (example.com.au).
// Hire store is the real D1HireStore over FakeD1 (real SQLite, the real migrations). The Telegram notifier is a mock; nothing leaves the process.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { D1HireStore } from "../src/owner/hire.ts";
import { healthy } from "./owner_harness.ts";

async function rig(opts: { notify?: (t: string) => Promise<void>; noHire?: boolean } = {}) {
  const h = make();
  const sent: string[] = [], logs: string[] = [];
  const domain = "acme.com.au", domain2 = "bolt.com.au";
  const zone = new MemoryZone(healthy(domain));
  zone.world.txt![domain] = ["v=spf1 include:_spf.google.com ~all"];
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const db = new FakeD1(), store = new D1HireStore(db);
  if (!opts.noHire) h.deps.hire = { store, notify: opts.notify ?? (async (t: string) => { sent.push(t); }), log: (l) => logs.push(l) };
  const me = await h.login("owner@acme.com.au");
  const a = (await h.verifiedDomain(me.session, domain)).d.id as string;
  const b = (await h.verifiedDomain(me.session, domain2)).d.id as string;
  const get = async (p: string, token = me.session) => h.req("GET", p, { token });
  const post = async (p: string, body?: unknown, token = me.session) => h.req("POST", p, { token, body });
  return { h, me, a, b, domain, domain2, sent, logs, db, store, get, post, zone };
}

test("pages: every route needs a session", async () => {
  const { h } = await rig();
  for (const [m, p] of [["GET", "/app/findings"], ["GET", "/app/quests"], ["GET", "/app/reports"], ["GET", "/app/hire"], ["POST", "/app/hire"]] as const) assert.equal((await h.req(m, p)).status, 401, p);
});
test("pages: findings and quests span all the owner's domains, worst first, with proof state", async () => {
  const { h, a, get, post } = await rig();
  await post(`/app/domains/${a}/scan`);
  const f = await h.j(await get("/app/findings"));
  assert.ok(f.findings.length > 0);
  assert.ok(f.findings.every((x: any) => x.domainId && x.domain && x.check && x.state));
  assert.ok(new Set(f.findings.map((x: any) => x.domain)).size >= 1);
  const rank = (s: string) => ["REGRESSED", "OPEN", "UNKNOWN", "MONITORING", "PROVEN_FIXED"].indexOf(s);
  for (let i = 1; i < f.findings.length; i++) assert.ok(rank(f.findings[i - 1].state) <= rank(f.findings[i].state), "worst first");
  assert.equal(f.counts.total, f.findings.length);
  const spf = f.findings.find((x: any) => x.check === "SPF" && x.domain === "acme.com.au");
  assert.equal(spf.state, "OPEN");
  const q = await h.j(await get("/app/quests"));
  assert.equal(q.open.find((x: any) => x.check === "SPF").domain, "acme.com.au");
  assert.equal(q.done.length, 0);
  await post(`/app/domains/${a}/fix`, { check: "SPF" });
  const q2 = await h.j(await get("/app/quests"));
  assert.equal(q2.done.find((x: any) => x.check === "SPF").domainId, a, "done only after the re-scan proved it");
  assert.equal((await h.j(await get("/app/findings"))).findings.find((x: any) => x.check === "SPF").state, "PROVEN_FIXED");
});
test("pages: reports list is honest about not being an archive and points at the existing download routes", async () => {
  const { h, a, get, post } = await rig();
  await post(`/app/domains/${a}/scan`);
  const r = await h.j(await get("/app/reports"));
  assert.equal(r.archived, false);
  const mine = r.reports.find((x: any) => x.domainId === a);
  assert.equal(mine.markdownPath, `/app/domains/${a}/report?format=md`);
  assert.equal((await get(mine.markdownPath)).status, 200);
  assert.doesNotMatch(r.note, /[–—]/);
});
test("pages: scan history lists scans newest first and parses grade and score", async () => {
  const { h, a, get, post } = await rig();
  await post(`/app/domains/${a}/scan`);
  h.clock.t += 61_000; await post(`/app/domains/${a}/scan`);
  const s = await h.j(await get(`/app/domains/${a}/scans`));
  assert.equal(s.domain, "acme.com.au");
  assert.ok(s.scans.length >= 2);
  assert.ok(s.scans[0].at >= s.scans[1].at);
  assert.equal(s.scans[0].cause, "owner scan");
  assert.ok(typeof s.scans[0].grade === "string" && typeof s.scans[0].score === "number");
  assert.equal(s.lastScan.at, s.scans[0].at);
});
test("pages: tenant isolation: another account sees none of it and cannot read scans or hire against a foreign domain", async () => {
  const { h, a, get, post, store } = await rig();
  await post(`/app/domains/${a}/scan`);
  const other = await h.login("intruder@evil.com.au");
  assert.equal((await h.j(await get("/app/findings", other.session))).findings.length, 0);
  assert.equal((await h.j(await get("/app/quests", other.session))).open.length, 0);
  assert.equal((await h.j(await get("/app/reports", other.session))).reports.length, 0);
  assert.equal((await get(`/app/domains/${a}/scans`, other.session)).status, 404);
  assert.equal((await post("/app/hire", { domainId: a, check: "SPF" }, other.session)).status, 404);
  assert.deepEqual(await store.listFor("anything", 10), []);
});
test("pages: scan history refuses an unverified domain (403)", async () => {
  const { h, me, get } = await rig();
  const added = await h.j(await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } }));
  assert.equal((await get(`/app/domains/${added.id}/scans`)).status, 403);
});
test("hire: stores the request, alerts Kyle in plain text, lists it, and is idempotent per domain and check", async () => {
  const { h, a, sent, get, post, store, me } = await rig();
  const r = await post("/app/hire", { domainId: a, check: "SPF", note: "Please do this one for me" });
  assert.equal(r.status, 201);
  const j = await h.j(r);
  assert.equal(j.duplicate, false); assert.equal(j.request.alerted, true); assert.equal(j.request.check, "SPF"); assert.equal(j.request.status, "open");
  assert.equal(sent.length, 1);
  assert.match(sent[0], /Domain: acme\.com\.au/); assert.match(sent[0], /Fix: SPF/); assert.match(sent[0], /owner@acme\.com\.au/);
  const again = await post("/app/hire", { domainId: a, check: "SPF" });
  assert.equal(again.status, 200); assert.equal((await h.j(again)).duplicate, true); assert.equal(sent.length, 1, "no second alert for a duplicate");
  const l = await h.j(await get("/app/hire"));
  assert.equal(l.requests.length, 1); assert.equal(l.requests[0].id, j.request.id);
  assert.equal((await store.listFor((await h.j(await get("/me"))).id, 10)).length, 1);
  assert.ok(me);
});
test("hire: no notifier means stored only and alerted is false; a failing notifier still stores", async () => {
  const x = await rig({ notify: async () => { throw new Error("telegram_unreachable"); } });
  const j = await x.h.j(await x.post("/app/hire", { domainId: x.a }));
  assert.equal(j.request.alerted, false); assert.equal(j.request.check, null);
  assert.equal(x.logs.length, 1);
  assert.equal((await x.h.j(await x.get("/app/hire"))).requests.length, 1);
  const y = await rig();
  y.h.deps.hire!.notify = undefined;
  assert.equal((await y.h.j(await y.post("/app/hire", { domainId: y.a, check: "DMARC" }))).request.alerted, false);
});
test("hire: validation and the open-request cap", async () => {
  const { h, a, b, post, store } = await rig();
  assert.equal((await post("/app/hire", {})).status, 400);
  assert.equal((await post("/app/hire", { domainId: a, check: "spf; drop" })).status, 400);
  assert.equal((await post("/app/hire", { domainId: a, note: 5 })).status, 400);
  assert.equal((await post("/app/hire", { domainId: a, note: "x".repeat(1001) })).status, 400);
  assert.equal((await post("/app/hire", { domainId: "nope" })).status, 404);
  assert.equal((await post("/app/hire", { domainId: a })).status, 201);
  assert.equal((await post("/app/hire", { domainId: b })).status, 201);
  const id = (await h.j(await h.req("GET", "/me", { token: (await h.login("owner@acme.com.au")).session }))).id as string;
  for (let i = 0; i < 18; i++) await store.insert({ id: `seed${i}`, accountId: id, domainId: a, domain: "acme.com.au", check: `C${i}`.padEnd(3, "X").toUpperCase().replace(/[0-9]/g, "A") + "-" + i, note: "", status: "open", createdAt: 1, notifiedAt: null });
  assert.equal(await store.countOpen(id), 20);
  assert.equal((await post("/app/hire", { domainId: a, check: "DKIM" })).status, 429, "21st open request refused");
  assert.equal((await post("/app/hire", { domainId: a })).status, 200, "a duplicate of an existing open request is still returned");
});
test("hire: 503 when the hire door is not wired", async () => {
  const { h, a, post, get } = await rig({ noHire: true });
  assert.equal((await post("/app/hire", { domainId: a })).status, 503);
  assert.equal((await get("/app/hire")).status, 503);
  assert.ok(h);
});
test("hire store contract: D1 and memory agree on one-open-per-key, counts, order and notified", async () => {
  const { MemoryHireStore } = await import("../src/owner/hire.ts");
  for (const s of [new D1HireStore(new FakeD1()), new MemoryHireStore()]) {
    const row = (id: string, check: string, at: number) => ({ id, accountId: "acc1", domainId: "d1", domain: "x.example.com.au", check, note: "n", status: "open" as const, createdAt: at, notifiedAt: null });
    assert.equal(await s.insert(row("h1", "SPF", 1)), true);
    assert.equal(await s.insert(row("h2", "SPF", 2)), false, "second open for the same key refused");
    assert.equal(await s.insert(row("h3", "", 3)), true);
    assert.equal(await s.countOpen("acc1"), 2); assert.equal(await s.countOpen("acc2"), 0);
    assert.deepEqual((await s.listFor("acc1", 10)).map((r) => r.id), ["h3", "h1"]);
    assert.equal((await s.findOpen("acc1", "d1", "SPF"))?.id, "h1"); assert.equal(await s.findOpen("acc2", "d1", "SPF"), null);
    await s.markNotified("h1", 99); assert.equal((await s.findOpen("acc1", "d1", "SPF"))?.notifiedAt, 99);
  }
});
test("hire: successful posts are rate limited per IP and per account (each Telegram alert costs Kyle attention)", async () => {
  const { h, a, me } = await rig();
  const { Throttle } = await import("../src/throttle.ts");
  h.deps.throttle = new Throttle({ maxFailures: 5, windowMs: 900_000, lockoutMs: 900_000, now: () => Date.now() });
  const codes: number[] = [];
  for (let i = 0; i < 8; i++) codes.push((await h.req("POST", "/app/hire", { token: me.session, body: { domainId: a, check: `C${"ABCDEFGH"[i]}X` } })).status);
  assert.deepEqual(codes.slice(0, 5), [201, 201, 201, 201, 201]);
  assert.ok(codes.slice(5).every((c) => c === 429), String(codes));
});
