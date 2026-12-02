// Level history API: one snapshot row per domain per UTC day (idempotent upsert on read), ownership, oldest-first ordering.
// Synthetic domains only. Real SQLite via FakeD1 and the real migrations. No network, no Stripe, no model.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { MemoryZone } from "../src/owner/dnsw.ts";
import { MemoryOwnerStore } from "../src/owner/engine.ts";
import { D1LevelStore, dayOf } from "../src/levelhistory.ts";
import { healthy } from "./owner_harness.ts";

const DAY = 86_400_000;
async function rig(opts: { noLevels?: boolean } = {}) {
  const h = make();
  const domain = "acme.com.au";
  const zone = new MemoryZone(healthy(domain));
  h.deps.owner = { store: new MemoryOwnerStore(), doh: () => zone.doh, zones: { zoneFor: (x) => (x === domain ? zone : undefined) } };
  const db = new FakeD1();
  if (!opts.noLevels) h.deps.levels = { store: new D1LevelStore(db) };
  const me = await h.login("owner@acme.com.au");
  const id = (await h.verifiedDomain(me.session, domain)).d.id as string;
  const get = (p: string, token = me.session) => h.req("GET", p, { token });
  return { h, me, id, domain, db, get };
}
const rows = (db: FakeD1, id: string) => db.db.prepare("SELECT * FROM level_snapshots WHERE domain_id = ? ORDER BY day").all(id) as any[];

test("level-history: needs a session", async () => {
  const { h, id } = await rig();
  assert.equal((await h.req("GET", `/app/domains/${id}/level-history`)).status, 401);
});
test("level-history: a read records one row, a second read the same day does not add another", async () => {
  const { h, id, db, get } = await rig();
  const a = await h.j(await get(`/app/domains/${id}/level-history`));
  assert.equal(a.points.length, 1);
  assert.equal(a.firstDay, dayOf(h.clock.t));
  assert.equal(a.current.level, a.points[0].level);
  await get(`/app/domains/${id}/level-history`);
  await get(`/app/domains/${id}/level-history`);
  assert.equal(rows(db, id).length, 1, "one row per day");
});
test("level-history: a new day adds a row, series is oldest first, nothing is back-filled", async () => {
  const { h, id, db, get } = await rig();
  await get(`/app/domains/${id}/level-history`);
  h.clock.t += 3 * DAY;
  await get(`/app/domains/${id}/level-history`);
  h.clock.t += 1 * DAY;
  const r = await h.j(await get(`/app/domains/${id}/level-history`));
  assert.equal(r.points.length, 3, "only the days that were read, no gap fill");
  const days = r.points.map((p: any) => p.day);
  assert.deepEqual(days, [...days].sort());
  assert.equal(new Set(days).size, 3);
  assert.equal(rows(db, id).length, 3);
});
test("level-history: the same-day row follows the latest level after a scan", async () => {
  const { h, id, db, get } = await rig();
  const first = await h.j(await get(`/app/domains/${id}/level-history`));
  h.clock.t += 61_000;
  assert.equal((await h.req("POST", `/app/domains/${id}/scan`, { token: (await h.login("owner@acme.com.au")).session })).status, 200);
  const second = await h.j(await get(`/app/domains/${id}/level-history`));
  assert.equal(second.points.length, 1, "still one row for the day");
  assert.ok(second.current.grade, "grade recorded after a scan");
  assert.ok(second.current.level >= first.current.level);
  assert.equal(rows(db, id)[0].level, second.current.level);
});
test("level-history: another account gets 404 and nothing is written for it", async () => {
  const { h, id, db } = await rig();
  const other = await h.login("other@bolt.com.au");
  const r = await h.req("GET", `/app/domains/${id}/level-history`, { token: other.session });
  assert.equal(r.status, 404);
  assert.equal(rows(db, id).length, 0);
});
test("level-history: unknown id is 404, an unverified domain is 403", async () => {
  const { h, me, get } = await rig();
  assert.equal((await get("/app/domains/nope/level-history")).status, 404);
  const add = await h.req("POST", "/domains", { token: me.session, body: { domain: "pending.com.au" } });
  const pid = (await h.j(add)).id as string;
  assert.equal((await get(`/app/domains/${pid}/level-history`)).status, 403);
});
test("level-history: without the store configured it says 503, not an empty series", async () => {
  const { id, get } = await rig({ noLevels: true });
  assert.equal((await get(`/app/domains/${id}/level-history`)).status, 503);
});
