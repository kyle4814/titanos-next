// test_billing_design.mjs - billing page design contract (spec section 9): invoice table with phone cards, quiet danger cancel with named confirm, states.
// Presentation only: the cancel call, refund call and product ids are pinned unchanged. Usage: node scripts/test_billing_design.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const c = read("app/app/billing/client.tsx"), css = read("app/app/billing/billing.module.css");
let fail = 0;
const t = (n, f) => { try { f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };
t("invoices render as a real table with caption, column headers and data-label cells", () => {
  assert.match(c, /<table className=\{s\.table\}/); assert.match(c, /<caption/); assert.match(c, /<th scope="col">/);
  for (const l of ["Number", "Plan", "Issued", "Amount"]) assert.match(c, new RegExp(`data-label="${l}"`));
});
t("phone stacks rows as cards via data-label, desktop restores the table at 760px", () => {
  assert.match(css, /attr\(data-label\)/); assert.match(css, /@media \(min-width: 760px\)/); assert.match(css, /\.table th\.num/);
});
t("cancel is a quiet danger button with a confirm that names the plan", () => {
  assert.match(c, /function CancelControl/); assert.match(c, /Yes, cancel \{name\}/); assert.match(c, /Keep my plan/);
  assert.match(css, /\.quietDanger/); assert.doesNotMatch(c, />Cancel plan</);
});
t("cancel and refund calls are unchanged", () => {
  assert.match(c, /call\(browserApi\(\), "POST", `\/subscriptions\/\$\{id\}\/cancel`\)/);
  assert.match(c, /cancel\(plan\.id\)/); assert.match(c, /cancel\(sub\.id\)/); assert.match(c, /"\/refunds", \{ purchaseId: id \}/);
});
t("loading skeleton, error state with retry, and empty invoices state exist", () => {
  assert.match(c, /data-testid="billing-loading"/); assert.match(c, /role="alert"/); assert.match(c, /Try again/); assert.match(c, /data-testid="invoices-empty"/);
  assert.match(css, /prefers-reduced-motion/);
});
t("portal link card still rendered and plan card keeps its pill with an icon", () => {
  assert.match(c, /<ManageSubscription portalUrl=\{data\.portalUrl\}/); assert.match(c, /CheckCircle2/);
});
t("copy: no em or en dashes, no hype words", () => {
  for (const x of [c, css]) { assert.doesNotMatch(x, /[–—]/); assert.doesNotMatch(x, /\b(leverage|robust|seamless|cutting-edge|unlock)\b/i); }
});
t("touch targets and focus ring", () => { assert.match(css, /min-height: 44px/); assert.match(css, /focus-visible/); });
process.exit(fail);
