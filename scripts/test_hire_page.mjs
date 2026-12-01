// test_hire_page.mjs - /app/hire: price rule honest (catalogue only, else "we will quote"), page uses requestHire, states what happens next, no dashes.
// Usage: node --experimental-strip-types scripts/test_hire_page.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };
const src = read("app/app/hire/logic.ts"), client = read("app/app/hire/client.tsx");
const catalogue = read("app/app/billing/catalogue.ts");

await t("every mapped job product exists in the published catalogue", () => {
  const m = src.match(/JOB_PRODUCTS: Record<string, string> = (\{[^}]*\})/);
  assert.ok(m, "JOB_PRODUCTS found");
  const map = Function(`return (${m[1]})`)();
  for (const [check, id] of Object.entries(map)) assert.match(catalogue, new RegExp(`\\b${id}:`), `${check} -> ${id}`);
});
await t("a job with no catalogue product says we will quote, with no invented number", () => {
  assert.match(src, /kind: "quote"/); assert.match(src, /We will quote/);
  assert.doesNotMatch(src, /AU\$\s?\d/); assert.doesNotMatch(client, /AU\$\s?\d/);
});
await t("page submits through requestHire and caps the note at 1000", () => {
  assert.match(client, /requestHire\(/); assert.match(src, /NOTE_MAX = 1000/);
});
await t("page says it is an ask only, no charge, reply by email, and how a duplicate is handled", () => {
  assert.match(client, /ask only/); assert.match(client, /Nothing is charged/); assert.match(client, /reply by email/); assert.match(src, /already have an open request/);
});
await t("page is honest when the alert did not go out and does not promise a reply time", () => {
  assert.match(client, /alert did not go out/); assert.match(client, /do not promise a reply time/);
});
await t("proven-fixed findings are not offered", () => { assert.match(src, /state !== "PROVEN_FIXED"/); });
await t("no Stripe, checkout or model call on the page", () => {
  for (const s of [src, client]) assert.doesNotMatch(s, /stripe|startCheckout|checkout|anthropic|\.complete\(/i);
});
await t("no em or en dashes in hire copy", () => { for (const f of ["logic.ts", "client.tsx", "page.tsx", "hire.module.css"]) assert.doesNotMatch(read("app/app/hire/" + f), /[–—]/, f); });
process.exit(fail);
