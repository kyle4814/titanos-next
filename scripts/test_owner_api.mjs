// test_owner_api.mjs - the plan-pages owner API: every client function in lib/owner.ts hits a Worker route that exists, docs/OWNER_API.md
// documents each function, the hire door is wired into the real deps builder, and the copy has no dashes. Behaviour: portal-api/test/owner_pages.test.ts.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const lib = read("lib/owner.ts"), index = read("portal-api/src/index.ts"), docs = read("docs/OWNER_API.md"), deps = read("portal-api/src/build_deps.ts");
const NEW = ["listFindings", "listQuests", "listReports", "scanHistory", "listHireRequests", "requestHire"];
t("each new client function exists and is documented with its signature", () => { for (const f of NEW) { assert.match(lib, new RegExp(`export const ${f} = `), f); assert.match(docs, new RegExp("`" + f + "\\("), f); } });
t("each new client path has a Worker route", () => {
  assert.match(index, /seg\[1\] === "findings"/); assert.match(index, /seg\[1\] === "quests"/); assert.match(index, /seg\[1\] === "reports"/);
  assert.match(index, /seg\[1\] === "hire" && m === "GET"/); assert.match(index, /seg\[1\] === "hire" && m === "POST"/); assert.match(index, /seg\[3\] === "scans" && m === "GET"/);
  for (const p of ['"/app/findings"', '"/app/quests"', '"/app/reports"', '"/app/hire"', "/scans`"]) assert.ok(lib.includes(p), p);
});
t("hire is wired into the real deps builder with the Telegram notifier and a D1 store", () => { assert.match(deps, /hire: \{ store: new D1HireStore\(db\), notify: telegramNotifier/); });
t("migration 0030 is additive only", () => { const m = read("portal-api/migrations/0030_hire_requests.sql"); assert.doesNotMatch(m, /\b(DROP|ALTER|DELETE)\b/i); assert.match(m, /CREATE TABLE IF NOT EXISTS hire_requests/); });
t("no em or en dashes in the new owner copy", () => { for (const [n, s] of [["docs", docs], ["lib", lib], ["hire.ts", read("portal-api/src/owner/hire.ts")], ["pages.ts", read("portal-api/src/owner/pages.ts")]]) assert.doesNotMatch(s, /[–—]/, n); });
t("no Stripe or model call in the owner pages module", () => { const s = read("portal-api/src/owner/pages.ts"); assert.doesNotMatch(s, /stripe|\.complete\(|anthropic/i); });
console.log(`\ntest_owner_api: ${passed} passed`);
