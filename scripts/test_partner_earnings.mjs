// Partner earnings summary: numbers come only from ledger entries; empty ledger shows no earnings.
// Run: node --no-warnings --experimental-strip-types scripts/test_partner_earnings.mjs
import assert from "node:assert/strict";
import { summariseEarnings, kindLabel, NO_EARNINGS_TEXT } from "../app/app/partner/earnings.ts";
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok  ", name); };
t("empty ledger has no earnings and zero totals", () => { const s = summariseEarnings([], 0); assert.equal(s.hasEarnings, false); assert.equal(s.earnedCents, 0); });
t("null/undefined inputs do not throw or invent numbers", () => { const s = summariseEarnings(undefined, undefined); assert.deepEqual([s.commissions, s.earnedCents, s.availableCents], [0, 0, 0]); });
t("commissions sum, clawbacks are absolute, payouts are not earnings", () => {
  const s = summariseEarnings([{ id: "a", kind: "commission", amountCents: 1500 }, { id: "b", kind: "commission", amountCents: 500 }, { id: "c", kind: "clawback", amountCents: -300 }, { id: "d", kind: "payout", amountCents: -900 }], 1100);
  assert.deepEqual([s.commissions, s.earnedCents, s.clawedBackCents, s.availableCents, s.hasEarnings], [2, 2000, 300, 1100, true]);
});
t("non-finite amounts are ignored", () => { assert.equal(summariseEarnings([{ id: "x", kind: "commission", amountCents: NaN }], 0).hasEarnings, false); });
t("labels and empty text", () => { assert.equal(kindLabel("payout_reversal"), "Payout reversed"); assert.match(NO_EARNINGS_TEXT, /first referred client/); });
console.log(`${n} passed`);
