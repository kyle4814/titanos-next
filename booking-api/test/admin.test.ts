import test from "node:test";
import assert from "node:assert/strict";
import { handleAdmin, isDayBlocked, applyBlocked, brisbaneDateOf } from "../src/admin.ts";

class MemKV {
  m = new Map<string, string>();
  async get(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  async put(k: string, v: string) { this.m.set(k, v); }
  async delete(k: string) { this.m.delete(k); }
  async list(o: { prefix?: string }) {
    const keys = [...this.m.keys()].filter((k) => k.startsWith(o.prefix || "")).sort().map((name) => ({ name }));
    return { keys, list_complete: true };
  }
}
const TOKEN = "t".repeat(24);
const mk = () => { const kv = new MemKV(); return { kv, env: { BOOKINGS: kv, ADMIN_TOKEN: TOKEN } }; };
const req = (path: string, method = "GET", token: string | null = TOKEN) =>
  new Request("https://x.test" + path, { method, headers: token ? { authorization: "Bearer " + token } : {} });
const rec = (id: string, start_iso: string, extra = {}) =>
  JSON.stringify({ id, name: "A", email: "a@b.co", start_iso, status: "booked", cancel_token: "secret", ...extra });

test("non-admin path returns null", async () => {
  assert.equal(await handleAdmin(req("/slots"), mk().env), null);
});
test("admin disabled without a strong token", async () => {
  const kv = new MemKV();
  assert.equal((await handleAdmin(req("/admin/bookings"), { BOOKINGS: kv }))!.status, 404);
  assert.equal((await handleAdmin(req("/admin/bookings"), { BOOKINGS: kv, ADMIN_TOKEN: "short" }))!.status, 404);
});
test("missing or wrong token is 401", async () => {
  const { env } = mk();
  assert.equal((await handleAdmin(req("/admin/bookings", "GET", null), env))!.status, 401);
  assert.equal((await handleAdmin(req("/admin/bookings", "GET", "x".repeat(24)), env))!.status, 401);
});
test("lists bookings sorted, filters, hides cancel_token", async () => {
  const { kv, env } = mk();
  kv.m.set("booking:b", rec("b", "2026-12-02T06:00:00Z"));
  kv.m.set("booking:a", rec("a", "2026-12-01T07:00:00Z"));
  kv.m.set("booking:c", rec("c", "2026-12-03T07:00:00Z", { status: "cancelled" }));
  kv.m.set("booking:bad", "not json");
  const r = await handleAdmin(req("/admin/bookings"), env);
  const j: any = await r!.json();
  assert.deepEqual(j.bookings.map((b: any) => b.id), ["a", "b", "c"]);
  assert.ok(j.bookings.every((b: any) => !("cancel_token" in b)));
  const f: any = await (await handleAdmin(req("/admin/bookings?status=cancelled"), env))!.json();
  assert.deepEqual(f.bookings.map((b: any) => b.id), ["c"]);
  const d: any = await (await handleAdmin(req("/admin/bookings?from=2026-12-02&to=2026-12-02"), env))!.json();
  assert.deepEqual(d.bookings.map((b: any) => b.id), ["b"]);
  assert.equal((await handleAdmin(req("/admin/bookings?from=nope"), env))!.status, 400);
});
test("Brisbane date rolls over at 14:00 UTC", () => {
  assert.equal(brisbaneDateOf("2026-12-01T13:59:00Z"), "2026-12-01");
  assert.equal(brisbaneDateOf("2026-12-01T14:00:00Z"), "2026-12-02");
});
test("block, list, check, unblock", async () => {
  const { kv, env } = mk();
  assert.equal((await handleAdmin(req("/admin/block/2026-12-25", "PUT"), env))!.status, 200);
  assert.equal(kv.m.get("blocked:2026-12-25"), "1");
  assert.equal(await isDayBlocked(kv, "2026-12-25"), true);
  assert.equal(await isDayBlocked(kv, "2026-12-26"), false);
  assert.equal(await isDayBlocked(kv, "2026-12-25T08:00:00Z"), true); // 18:00 Brisbane
  const l: any = await (await handleAdmin(req("/admin/blocked"), env))!.json();
  assert.deepEqual(l.blocked, ["2026-12-25"]);
  await handleAdmin(req("/admin/block/2026-12-25", "DELETE"), env);
  assert.equal(await isDayBlocked(kv, "2026-12-25"), false);
});
test("block rejects impossible dates and bad auth", async () => {
  const { env } = mk();
  assert.equal((await handleAdmin(req("/admin/block/2026-02-31", "PUT"), env))!.status, 400);
  assert.equal((await handleAdmin(req("/admin/block/2026-12-25", "PUT", null), env))!.status, 401);
});
test("applyBlocked marks only the blocked Brisbane day unavailable", async () => {
  const { kv } = mk();
  kv.m.set("blocked:2026-12-02", "1");
  const slots = [
    { start_iso: "2026-12-01T06:00:00Z", end_iso: "", available: true }, // 1 Dec 16:00
    { start_iso: "2026-12-02T06:00:00Z", end_iso: "", available: true }, // 2 Dec 16:00
  ];
  const out = await applyBlocked(kv, slots);
  assert.deepEqual(out.map((s) => s.available), [true, false]);
});
