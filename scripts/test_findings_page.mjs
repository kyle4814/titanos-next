// test_findings_page.mjs - /app/findings: filter, state counts, per-card action rules, honest copy. Run via npm test.
import { readFileSync } from "node:fs";
import { actionFor, canHire, applyFilters, stateCounts, domainOptions, emptyNote, questIndex, questKey, STATE_ORDER, PILL_TEXT, HIRE_PROMISE } from "../app/app/findings/model.ts";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} (got ${JSON.stringify(a)})`);
const row = (domainId, domain, check, state) => ({ domainId, domain, check, state });
const rows = [row("d1", "a.com.au", "SPF", "REGRESSED"), row("d1", "a.com.au", "DMARC", "OPEN"), row("d2", "b.com.au", "SPF", "PROVEN_FIXED"), row("d2", "b.com.au", "DKIM", "MONITORING"), row("d2", "b.com.au", "MTA-STS", "UNKNOWN")];

eq(applyFilters(rows, "all", "all").length, 5, "no filter returns all");
eq(applyFilters(rows, "d1", "all").map((f) => f.check), ["SPF", "DMARC"], "domain filter");
eq(applyFilters(rows, "all", "OPEN").map((f) => f.check), ["DMARC"], "state filter");
eq(applyFilters(rows, "d2", "OPEN").length, 0, "both filters combine");
eq(stateCounts(rows), { all: 5, REGRESSED: 1, OPEN: 1, UNKNOWN: 1, MONITORING: 1, PROVEN_FIXED: 1 }, "state counts");
eq(domainOptions(rows, [{ id: "d3", domain: "c.com.au" }]).map((d) => d.domain), ["a.com.au", "b.com.au", "c.com.au"], "domain options sorted, include unscanned");

eq(actionFor({ state: "OPEN" }, { kind: "auto" }), "auto", "open + auto quest = one tap");
eq(actionFor({ state: "REGRESSED" }, { kind: "auto" }), "auto", "regressed + auto quest = one tap");
eq(actionFor({ state: "OPEN" }, { kind: "guided" }), "guide", "guided quest never offers a fix");
eq(actionFor({ state: "OPEN" }, undefined), "guide", "no quest = guide only, never a fix");
for (const s of ["PROVEN_FIXED", "MONITORING", "UNKNOWN"]) { eq(actionFor({ state: s }, { kind: "auto" }), "none", `${s} offers no fix`); ok(!canHire({ state: s }), `${s} offers no hire`); }
ok(canHire({ state: "OPEN" }) && canHire({ state: "REGRESSED" }), "hire offered for open and returned");
eq(questIndex([{ domainId: "d1", check: "SPF", kind: "auto" }]).get(questKey("d1", "SPF")).kind, "auto", "quest index by domain and check");

ok(/not a clean domain/.test(emptyNote(0, 0, false)), "never scanned is not worded as clean");
ok(/No findings match/.test(emptyNote(5, 0, true)), "filtered-out note");
eq(emptyNote(5, 2, true), null, "no note when cards show");
eq(STATE_ORDER, ["REGRESSED", "OPEN", "UNKNOWN", "MONITORING", "PROVEN_FIXED"], "worst first order");
ok(/proven fixed/i.test(PILL_TEXT.PROVEN_FIXED) && !/fixed/i.test(PILL_TEXT.OPEN + PILL_TEXT.MONITORING + PILL_TEXT.UNKNOWN + PILL_TEXT.REGRESSED), "only PROVEN_FIXED uses the word fixed");
ok(/ask only/.test(HIRE_PROMISE) && /nothing is charged/.test(HIRE_PROMISE), "hire copy says ask only, no charge");

const dir = new URL("../app/app/findings/", import.meta.url);
const client = readFileSync(new URL("client.tsx", dir), "utf8");
ok(/requestHire/.test(client) && !/hireAPro|startCheckout|stripe/i.test(client), "hire uses the ask-only API, no payment path");
ok(/listFindings/.test(client) && /oneTapFix/.test(client) && /listQuests/.test(client), "wired to findings, quests and one-tap fix");
for (const f of ["client.tsx", "model.ts", "page.tsx"]) ok(!/[–—]/.test(readFileSync(new URL(f, dir), "utf8")), `no dashes in ${f}`);
ok(!/complete\(|anthropic/i.test(client), "no model call");
if (fail) { console.error(`${fail} failed`); process.exit(1); }
console.log("test_findings_page: all passed");
