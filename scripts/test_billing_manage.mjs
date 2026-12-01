// test_billing_manage.mjs - Manage subscription link, refund policy text and request form on the billing page.
// Usage: node --experimental-strip-types scripts/test_billing_manage.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const r = await import(path.join(ROOT, "lib/refund.ts"));
const api = await import(path.join(ROOT, "portal-api/src/catalogue.ts"));
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };

await t("displayed refund window equals the server window", () => assert.equal(r.REFUND_WINDOW_DAYS_SHOWN, api.REFUND_WINDOW_DAYS));
await t("every product maps to the policy kind the server verdict uses", () => {
  for (const [id, p] of Object.entries(api.PRODUCTS)) {
    const k = r.refundPolicyKind(id);
    assert.equal(k, p.kind === "compliance" ? "compliance" : p.kind === "monitor" ? "monitor" : "scoped", id);
  }
});
await t("compliance policy states 14 days and no deliverable; monitor states no refund for current period", () => {
  assert.match(r.REFUND_POLICY.compliance, /14 days/); assert.match(r.REFUND_POLICY.compliance, /no deliverable/);
  assert.match(r.REFUND_POLICY.monitor, /not refunded for the current billing period/);
});
await t("manage component labels the portal link Manage subscription and is honest with no portal", () => {
  const m = read("app/app/billing/manage.tsx");
  assert.match(m, />Manage subscription</); assert.match(m, /href=\{portalUrl\}/); assert.match(m, /data-testid="manage-none"/);
  assert.match(m, /id="refunds"/); assert.match(m, /disabled=\{!ok\}/);
});
await t("client wires manage, refund form and policy; still posts /refunds and cancel", () => {
  const c = read("app/app/billing/client.tsx");
  assert.match(c, /<ManageSubscription portalUrl=\{data\.portalUrl\}/); assert.match(c, /<RefundRequest/); assert.match(c, /<RefundPolicyCard/);
  assert.match(c, /"\/refunds"/); assert.match(c, /\/subscriptions\/\$\{id\}\/cancel/);
});
await t("no em or en dashes or price literals in the new copy", () => {
  for (const f of ["app/app/billing/manage.tsx", "lib/refund.ts"]) assert.doesNotMatch(read(f), /[–—]/, f);
  assert.doesNotMatch(read("app/app/billing/manage.tsx"), /AU\$\s?\d/);
});
process.exit(fail);
