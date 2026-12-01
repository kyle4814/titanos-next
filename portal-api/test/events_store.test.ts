import { test } from "node:test";
import assert from "node:assert/strict";
import { FakeD1 } from "./fake_d1.ts";
import { D1EventStore, MemoryEventStore, redact, type EventStore } from "../src/events/store.ts";
import { API_VERSION, EVENT_TYPES, EMITTED, envelope, type NewEvent } from "../src/events/types.ts";

// Synthetic data only (example domains, fake ids). Both stores run the same contract.
const kinds: [string, () => EventStore][] = [["memory", () => new MemoryEventStore()], ["d1", () => new D1EventStore(new FakeD1(["0031_events_outbox.sql"]))]];
const ev = (id: string, o: Partial<NewEvent> = {}): NewEvent => ({ id, accountId: "acc_a", domainId: "dom_1", domain: "acme.example", type: "scan.completed", occurredAt: 1000, data: { grade: "A" }, ...o });

for (const [name, mk] of kinds) {
  test(`${name}: append is idempotent on the deterministic id and seq only moves forward`, async () => {
    const s = mk();
    assert.equal(await s.append(ev("evt_1")), true);
    assert.equal(await s.append(ev("evt_1")), false, "a replay writes nothing");
    assert.equal(await s.append(ev("evt_2", { type: "finding.opened" })), true);
    const all = await s.listAfter(0, 10);
    assert.deepEqual(all.map((r) => r.id), ["evt_1", "evt_2"]);
    assert.ok(all[0].seq < all[1].seq);
    assert.equal(all[0].apiVersion, API_VERSION);
    assert.deepEqual((await s.byId("evt_2"))?.type, "finding.opened");
    assert.deepEqual((await s.listAfter(all[0].seq, 10)).map((r) => r.id), ["evt_2"], "the cursor skips what the consumer already has");
  });
  test(`${name}: list is account scoped (a foreign account sees nothing), filters and limits hold`, async () => {
    const s = mk();
    await s.append(ev("evt_a1")); await s.append(ev("evt_a2", { type: "finding.fixed" })); await s.append(ev("evt_b1", { accountId: "acc_b", domainId: "dom_9" }));
    assert.deepEqual((await s.list("acc_a", 0, 50)).map((r) => r.id), ["evt_a1", "evt_a2"]);
    assert.deepEqual((await s.list("acc_b", 0, 50)).map((r) => r.id), ["evt_b1"]);
    assert.deepEqual((await s.list("acc_nobody", 0, 50)), []);
    assert.deepEqual((await s.list("acc_a", 0, 50, { type: "finding.fixed" })).map((r) => r.id), ["evt_a2"]);
    assert.deepEqual((await s.list("acc_a", 0, 50, { domainId: "dom_9" })), [], "a domain filter never reaches another account's domain");
    assert.equal((await s.list("acc_a", 0, 1)).length, 1);
    assert.equal((await s.list("acc_a", 0, 100000)).length, 2, "limit is clamped");
  });
  test(`${name}: unknown types are refused, secrets are redacted, oversize payloads are replaced`, async () => {
    const s = mk();
    await assert.rejects(() => s.append(ev("evt_x", { type: "not.a.type" as never })), /event_type_not_in_catalogue/);
    await s.append(ev("evt_s", { data: { detail: "key tk_0123456789abcdef and whsec_ABCDEFGHIJKLMNOP and tsl1.kid.iv.ct and sk_live_abc123", nested: [{ t: "ss_0123456789abcdef0123" }] } }));
    const row = JSON.stringify((await s.byId("evt_s"))?.data);
    for (const bad of ["tk_0123", "whsec_ABC", "tsl1.", "sk_live_", "ss_0123"]) assert.ok(!row.includes(bad), bad);
    assert.match(row, /\[redacted\]/);
    await s.append(ev("evt_big", { data: { blob: "x".repeat(70_000) } }));
    assert.deepEqual((await s.byId("evt_big"))?.data, { truncated: true, note: "payload too large; fetch the resource by id" });
  });
  test(`${name}: cursor, prune in bounded batches, erase an account`, async () => {
    const s = mk();
    assert.equal(await s.cursor("dom_1"), undefined);
    await s.setCursor("dom_1", "acc_a", 50); assert.equal(await s.cursor("dom_1"), 50);
    await s.setCursor("dom_1", "acc_b", 99); assert.equal(await s.cursor("dom_1"), 50, "another account cannot move a domain's cursor");
    for (let i = 0; i < 5; i++) await s.append(ev(`evt_o${i}`, { occurredAt: 10 + i }));
    await s.append(ev("evt_new", { occurredAt: 9999 })); await s.append(ev("evt_other", { accountId: "acc_b", occurredAt: 9999 }));
    assert.equal(await s.prune(100, 3), 3); assert.equal(await s.prune(100, 3), 2); assert.equal(await s.prune(100, 3), 0);
    assert.equal(await s.eraseAccount("acc_a"), 1);
    assert.deepEqual((await s.listAfter(0, 50)).map((r) => r.id), ["evt_other"]);
    assert.equal(await s.cursor("dom_1"), undefined);
  });
}
test("envelope is the documented public shape", async () => {
  const s = new MemoryEventStore(); await s.append(ev("evt_e", { tenantId: "ten_1" }));
  const e = envelope((await s.byId("evt_e"))!);
  assert.deepEqual(Object.keys(e).sort(), ["account_id", "api_version", "created", "data", "domain", "id", "seq", "tenant_id", "type"]);
  assert.deepEqual(e.domain, { id: "dom_1", name: "acme.example" }); assert.equal(e.created, "1970-01-01T00:00:01.000Z");
});
test("redact leaves ordinary text alone", () => { assert.equal(redact("SPF is v=spf1 -all on tk.example"), "SPF is v=spf1 -all on tk.example"); });
test("catalogue: types are unique, dotted, and every emitted type is in it", () => {
  assert.equal(new Set(EVENT_TYPES).size, EVENT_TYPES.length);
  for (const t of EVENT_TYPES) assert.match(t, /^[a-z]+(\.[a-z_]+)+$/, t);
  for (const t of EMITTED) assert.ok((EVENT_TYPES as readonly string[]).includes(t), t);
});
test("migration 0031 stays additive: no DROP, no ALTER of an existing table", async () => {
  const { readFileSync } = await import("node:fs");
  const sql = readFileSync(new URL("../migrations/0031_events_outbox.sql", import.meta.url), "utf8");
  assert.doesNotMatch(sql, /\b(DROP|DELETE|UPDATE|ALTER)\b/i);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS event_log/); assert.match(sql, /CREATE TABLE IF NOT EXISTS domain_emit_cursor/);
});
