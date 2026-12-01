// test_autofix_page.mjs - /app/autofix uses the existing oneTapFix/undoFix, never claims a fix without a proven or partial result,
// states plainly where undo comes from, calls no Stripe or model, and has no dashes in its copy.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (n, fn) => { fn(); passed++; console.log("ok  ", n); };
const r = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const client = r("app/app/autofix/client.tsx"), model = r("app/app/autofix/model.ts"), page = r("app/app/autofix/page.tsx"), css = r("app/app/autofix/autofix.module.css");
t("uses the existing fix and undo client calls", () => { assert.match(client, /oneTapFix\(/); assert.match(client, /undoFix\(/); assert.match(client, /listQuests\(/); });
t("only records an undoable fix on a proven or partial result", () => { assert.match(client, /r\.result === "proven" \|\| r\.result === "partial"/); });
t("undo copy says exact previous records, and the source of undo is stated", () => { assert.match(model, /exact previous records|exact records we replaced/); assert.match(client, /this browser keeps/); });
t("page is noindex and canonical", () => { assert.match(page, /index: false/); assert.match(page, /\/app\/autofix/); });
t("no Stripe, no model call, no raw secrets", () => { for (const s of [client, model]) assert.doesNotMatch(s, /stripe|anthropic|\.complete\(/i); });
t("no em or en dashes in copy or css", () => { for (const s of [client, model, page, css]) assert.doesNotMatch(s, /[–—]/); });
t("no hype words in copy", () => { for (const s of [client, model]) assert.doesNotMatch(s, /\b(revolutionary|cutting-edge|seamless|powerful|robust)\b/i); });
console.log(`\ntest_autofix_page: ${passed} passed`);
