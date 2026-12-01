// test_payment_return.mjs - Stripe return states on /app/billing: URLs match the worker, states are honest.
// Usage: node --experimental-strip-types scripts/test_payment_return.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const m = await import(path.join(ROOT, "components/app/paymentReturn.ts"));
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };
const P = { id: "pur_1", productId: "monitor_monthly", amountCents: 14900, status: "paid", paidAt: 1 };

await t("worker success and cancel URLs land on /app/billing with the params the page reads", () => {
  const svc = read("portal-api/src/service.ts");
  assert.ok(svc.includes("/app/billing?done=${purchaseId}") && svc.includes("/app/billing?cancelled=1"));
});
await t("parseReturn reads done and cancelled, rejects odd ids", () => {
  assert.deepEqual(m.parseReturn("?done=pur_1"), { done: "pur_1", cancelled: false });
  assert.deepEqual(m.parseReturn("?cancelled=1"), { done: undefined, cancelled: true });
  assert.equal(m.parseReturn("?done=<script>").done, undefined);
  assert.deepEqual(m.parseReturn(""), { done: undefined, cancelled: false });
});
await t("cancelled and none states", () => {
  assert.equal(m.returnState({ cancelled: true }, [], 0).kind, "cancelled");
  assert.equal(m.returnState({ cancelled: false }, [P], 3).kind, "none");
});
await t("paid only when the purchase reads paid", () => {
  assert.equal(m.returnState({ done: "pur_1", cancelled: false }, [P], 1).kind, "paid");
  assert.equal(m.returnState({ done: "pur_1", cancelled: false }, [{ ...P, status: "pending" }], 1).kind, "processing");
  assert.equal(m.returnState({ done: "pur_1", cancelled: false }, [{ ...P, id: "other" }], 1).kind, "processing");
});
await t("processing is waiting inside the poll window, then honest 'still processing'", () => {
  assert.equal(m.returnState({ done: "pur_1", cancelled: false }, [], 1).waiting, true);
  assert.equal(m.returnState({ done: "pur_1", cancelled: false }, [], m.POLL_MAX).waiting, false);
  assert.equal(m.returnState({ done: "pur_1", cancelled: false }, null, 0).kind, "processing");
});
await t("billing page wires PaymentReturn and polls", () => {
  const c = read("app/app/billing/client.tsx");
  assert.ok(c.includes("<PaymentReturn") && c.includes("POLL_MS") && c.includes("parseReturn"));
  assert.ok(!/[–—]/.test(read("components/app/PaymentReturn.tsx")), "no em/en dashes");
});
process.exit(fail);
