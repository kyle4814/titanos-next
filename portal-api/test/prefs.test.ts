// Notification preferences: defaults, strict validation, per-account scoping, D1 round trip (real SQLite via FakeD1 + the real migrations).
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { D1PrefsStore, DEFAULT_PREFS, MemoryPrefsStore, validatePatch } from "../src/prefs.ts";

async function rig(kind: "d1" | "memory" | "none" = "d1") {
  const h = make();
  if (kind === "d1") h.deps.prefs = new D1PrefsStore(new FakeD1());
  if (kind === "memory") h.deps.prefs = new MemoryPrefsStore();
  const me = await h.login("owner@acme.com.au"), other = await h.login("other@bolt.com.au");
  const get = (t = me.session) => h.req("GET", "/app/notify-prefs", { token: t });
  const put = (body: unknown, t = me.session) => h.req("PUT", "/app/notify-prefs", { token: t, body });
  return { h, me, other, get, put };
}

test("prefs: needs a session", async () => {
  const { h } = await rig();
  assert.equal((await h.req("GET", "/app/notify-prefs")).status, 401);
  assert.equal((await h.req("PUT", "/app/notify-prefs", { body: { prefs: { fault: { email: false } } } })).status, 401);
});
test("prefs: defaults match what is sent today and say they are defaults", async () => {
  for (const k of ["d1", "memory"] as const) {
    const { h, get } = await rig(k);
    const r = await h.j(await get());
    assert.deepEqual(r.prefs, DEFAULT_PREFS);
    assert.equal(r.isDefault, true); assert.equal(r.updatedAt, null);
  }
});
test("prefs: a partial PUT changes only what was named and persists", async () => {
  for (const k of ["d1", "memory"] as const) {
    const { h, get, put } = await rig(k);
    const r = await put({ prefs: { weekly: { email: true }, fault: { inapp: false } } });
    assert.equal(r.status, 200);
    const b = await h.j(r);
    assert.equal(b.prefs.weekly.email, true); assert.equal(b.prefs.weekly.inapp, false);
    assert.equal(b.prefs.fault.inapp, false); assert.equal(b.prefs.fault.email, true);
    assert.deepEqual(b.prefs.scan, DEFAULT_PREFS.scan);
    assert.equal(b.isDefault, false);
    const again = await h.j(await get());
    assert.deepEqual(again.prefs, b.prefs); assert.equal(again.updatedAt, b.updatedAt);
    await put({ prefs: { weekly: { email: false } } });
    assert.equal((await h.j(await get())).prefs.fault.inapp, false, "an earlier choice survives a later partial save");
  }
});
test("prefs: validation rejects unknown kinds, channels, non-booleans and empty bodies", async () => {
  const { h, put, get } = await rig();
  const bad: unknown[] = [undefined, null, {}, { prefs: null }, { prefs: [] }, { prefs: {} }, { prefs: { fault: {} } }, { prefs: { fault: "yes" } },
    { prefs: { nope: { email: true } } }, { prefs: { fault: { sms: true } } }, { prefs: { fault: { email: "true" } } }, { prefs: { fault: { email: 1 } } },
    { prefs: { fault: { email: true }, __proto__x: { email: true } } }, { prefs: { fault: [true] } }];
  for (const b of bad) { const r = await put(b); assert.equal(r.status, 400, JSON.stringify(b)); assert.equal((await h.j(r)).error, "invalid_prefs"); }
  assert.equal((await h.j(await get())).isDefault, true, "a rejected save stores nothing");
  assert.throws(() => validatePatch({ prefs: { fault: { email: null } } }));
});
test("prefs: one account never sees or changes another's", async () => {
  const { h, me, other, get, put } = await rig();
  await put({ prefs: { fault: { email: false, inapp: false } } });
  const theirs = await h.j(await get(other.session));
  assert.deepEqual(theirs.prefs, DEFAULT_PREFS); assert.equal(theirs.isDefault, true);
  await put({ prefs: { scan: { email: true } } }, other.session);
  const mine = await h.j(await get(me.session));
  assert.equal(mine.prefs.scan.email, false); assert.equal(mine.prefs.fault.email, false);
});
test("prefs: an account id in the body or query is ignored", async () => {
  const { h, me, other, get } = await rig();
  await h.req("PUT", `/app/notify-prefs?accountId=${other.account.id}`, { token: me.session, body: { accountId: other.account.id, prefs: { fault: { email: false } } } });
  assert.equal((await h.j(await get(other.session))).isDefault, true);
  assert.equal((await h.j(await get(me.session))).prefs.fault.email, false);
});
test("prefs: no store wired answers 503, not a fake default save", async () => {
  const { h, get, put } = await rig("none");
  assert.equal((await get()).status, 503);
  assert.equal((await put({ prefs: { fault: { email: false } } })).status, 503);
  void h;
});
test("prefs: a corrupt or future stored row still loads as defaults plus known keys", async () => {
  const db = new FakeD1(); const s = new D1PrefsStore(db);
  await db.prepare("INSERT INTO notify_prefs (account_id, prefs, updated_at) VALUES ('a1', ?, 5)").bind(JSON.stringify({ fault: { email: false, sms: true }, extra: 1 })).run();
  const r = await s.get("a1");
  assert.equal(r!.prefs.fault.email, false); assert.equal(r!.prefs.fault.inapp, true);
  await db.prepare("INSERT INTO notify_prefs (account_id, prefs, updated_at) VALUES ('a2', 'not json', 5)").run();
  assert.equal(await s.get("a2"), null);
});
test("prefs: CORS preflight allows PUT", async () => {
  const h = make();
  const r = await (await import("../src/index.ts")).handle(new Request("https://api.test/app/notify-prefs", { method: "OPTIONS", headers: { origin: "https://titanos.tech" } }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, h.deps);
  assert.match(r.headers.get("access-control-allow-methods") ?? "", /\bPUT\b/);
});
