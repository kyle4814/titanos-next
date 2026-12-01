import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import type { AgentReceipt } from "../src/store.ts";

const DAY = 86_400_000;
const rcpt = (id: string, keyId: string, accountId: string, at: number, credits: number, tool = "scan_domain"): AgentReceipt =>
  ({ id, tool, keyId, accountId, at, inputSha: "i", outputSha: "o", credits, mode: credits ? "prepaid" : "free", sig: "s" });

async function fixture() {
  const h = make();
  const a = await h.login("owner@example.com.au"), b = await h.login("other@example.com.au");
  const mk = async (s: string, body: object = { scopes: ["credits:read"] }) => (await h.j(await h.req("POST", "/keys", { token: s, body }))).id as string;
  const keyA = await mk(a.session, { scopes: ["credits:read"], capDaily: 100, capTotal: 400 }), keyB = await mk(b.session);
  const now = h.clock.t, acct = a.account.id;
  await h.store.creditApply(acct, 1000, "topup", "evt_1", now - 5 * DAY);
  // ledger fixture: 10 + 20 two days ago, 30 yesterday, 15 today, then 5 given back today
  for (const [ref, at, n] of [["r1", now - 2 * DAY + 5, 10], ["r2", now - 2 * DAY + 9, 20], ["r3", now - DAY + 5, 30], ["r4", now + 5, 15]] as const) {
    await h.store.creditApply(acct, -n, "debit", ref, at, keyA);
    await h.store.putReceipt(rcpt(ref, keyA, acct, at, n, ref === "r3" ? "explain" : "scan_domain"));
  }
  await h.store.creditApply(acct, 5, "reversal", "r4", now + 8, keyA);
  await h.store.putReceipt(rcpt("r5", keyA, acct, now + 9, 0, "ping"));
  return { h, a, b, keyA, keyB };
}

test("usage: totals match the credit ledger fixture and the receipts", async () => {
  const { h, a, keyA } = await fixture();
  const r = await h.req("GET", `/keys/${keyA}/usage`, { token: a.session });
  assert.equal(r.status, 200);
  const u = await h.j(r);
  assert.equal(u.spentTotal, 70, "10+20+30+15-5"); assert.equal(u.spentToday, 10, "15 debit less 5 reversal");
  assert.equal(u.capDaily, 100); assert.equal(u.capTotal, 400);
  assert.equal(u.remainingToday, 90); assert.equal(u.remainingTotal, 330);
  assert.equal(u.calls, 5); assert.equal(u.callsCapped, false);
  assert.equal(u.lastUsedAt, h.clock.t + 9);
  assert.equal(u.days.length, 7);
  assert.deepEqual(u.days.slice(-3).map((x: any) => [x.calls, x.credits]), [[2, 30], [1, 30], [2, 10]]);
  assert.equal(u.days.reduce((n: number, x: any) => n + x.credits, 0), u.spentTotal, "day series sums to the ledger total");
  assert.deepEqual(u.byTool.map((t: any) => [t.tool, t.calls, t.credits]), [["scan_domain", 3, 45], ["explain", 1, 30], ["ping", 1, 0]]);
  assert.ok(!/hash|secret|"key"/.test(JSON.stringify(Object.keys(u))), "no secret or hash field in the output");
});

test("usage: another account's key is a 404, same as a key that does not exist", async () => {
  const { h, a, b, keyA, keyB } = await fixture();
  const cross = await h.req("GET", `/keys/${keyB}/usage`, { token: a.session });
  const none = await h.req("GET", `/keys/key_doesnotexist/usage`, { token: a.session });
  assert.equal(cross.status, 404); assert.equal(none.status, 404);
  assert.deepEqual(await cross.json(), await none.json());
  assert.equal((await h.req("GET", `/keys/${keyA}/usage`, { token: b.session })).status, 404);
});

test("usage: needs a session; a key with no calls reports null last used and zero totals; default caps apply", async () => {
  const { h, b, keyB } = await fixture();
  assert.equal((await h.req("GET", `/keys/${keyB}/usage`)).status, 401);
  const u = await h.j(await h.req("GET", `/keys/${keyB}/usage`, { token: b.session }));
  assert.equal(u.lastUsedAt, null); assert.equal(u.calls, 0); assert.equal(u.spentTotal, 0);
  assert.ok(u.capDaily > 0 && u.capTotal > 0, "never unlimited");
});

test("usage: a revoked key still reads, flagged revoked", async () => {
  const { h, a, keyA } = await fixture();
  await h.req("DELETE", `/keys/${keyA}`, { token: a.session });
  const u = await h.j(await h.req("GET", `/keys/${keyA}/usage`, { token: a.session }));
  assert.equal(u.revoked, true); assert.equal(u.spentTotal, 70);
});
