// test_search.mjs - /app/search: ranking, grouping, case-insensitive match, regex-character escaping, empty query, static wiring.
import { readFileSync } from "node:fs";
import { buildItems, search, groupResults, highlight, escapeRegExp, normaliseQuery, tokens, summaryLine, isTypingTarget, DEBOUNCE_MS, KIND_ORDER, MAX_QUERY } from "../app/app/search/model.ts";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} (got ${JSON.stringify(a)})`);

const findings = [
  { domainId: "d1", domain: "acme.com.au", check: "SPF", state: "REGRESSED", detail: "SPF record has too many lookups" },
  { domainId: "d1", domain: "acme.com.au", check: "DMARC", state: "OPEN", detail: "No DMARC record published. Mail can be spoofed." },
  { domainId: "d2", domain: "spf-shop.com.au", check: "DKIM", state: "PROVEN_FIXED", detail: "Selector found" },
  { domainId: "d2", domain: "spf-shop.com.au", check: "MTA-STS", state: "UNKNOWN", detail: "Could not read policy (timeout)" },
];
const quests = [{ id: "q1", domainId: "d1", domain: "acme.com.au", check: "SPF", title: "Fix your SPF record", evidence: "Too many DNS lookups", state: "OPEN" }];
const domains = [{ id: "d1", domain: "acme.com.au", level: 3, levelName: "Guarded", openQuests: 2 }, { id: "d2", domain: "spf-shop.com.au", level: 1, levelName: "Starter", openQuests: 1 }];
const hires = [{ id: "h1", domainId: "d1", domain: "acme.com.au", check: "DMARC", note: "Please set this up", status: "open" }];
const items = buildItems({ findings, quests, domains, hires });
const ids = (r) => r.map((x) => x.item.id);

eq(items.length, 8, "one item per source row");
eq(search(items, ""), [], "empty query returns nothing");
eq(search(items, "   \t "), [], "blank query returns nothing");
eq(search([], "spf"), [], "no items returns nothing");

// case-insensitive
eq(ids(search(items, "DMARC")), ids(search(items, "dmarc")), "case-insensitive");
ok(search(items, "ACME.COM.AU").length === 5, "uppercase domain query finds every acme row");

// ranking: check id on a domain row outranks a domain-name substring, exact beats prefix beats substring, detail last
const r = search(items, "spf");
ok(ids(r)[0] === "f:d1:SPF" || ids(r)[0] === "q:d1:SPF:q1", "exact check id match ranks first");
ok(r.every((x) => x.score > 0) && r.every((x, i) => i === 0 || r[i - 1].score >= x.score), "scores are non-increasing");
const dm = search(items, "dmarc");
ok(dm[0].item.check === "DMARC" || dm[0].item.title.includes("DMARC"), "check id match beats detail-only match");
const dom = search(items, "acme");
ok(dom.length > 0 && dom.every((x) => x.item.domain === "acme.com.au"), "domain substring finds only acme rows");
const ex = search([{ id: "a", kind: "finding", domain: "x.au", check: "SPF", title: "SPF", detail: "", pill: { tone: "OPEN", text: "Open" } }, { id: "b", kind: "finding", domain: "x.au", check: "SPFX", title: "SPFX", detail: "", pill: { tone: "OPEN", text: "Open" } }, { id: "c", kind: "finding", domain: "x.au", check: "ASPF", title: "ASPF", detail: "", pill: { tone: "OPEN", text: "Open" } }], "spf");
eq(ids(ex), ["a", "b", "c"], "exact, then prefix, then inner substring");
const dw = search([{ id: "d", kind: "finding", domain: "n.au", check: "Z", title: "Z", detail: "has spf here", pill: { tone: "OPEN", text: "Open" } }, { id: "e", kind: "finding", domain: "n.au", check: "SPFLONG", title: "SPFLONG", detail: "", pill: { tone: "OPEN", text: "Open" } }], "spf");
eq(ids(dw), ["e", "d"], "check id beats detail text");
// multi token is AND
eq(ids(search(items, "acme dmarc")).includes("d:d2"), false, "multi word query needs every word");
ok(search(items, "acme dmarc").length >= 2, "multi word query matches across fields");
eq(search(items, "acme zzzz"), [], "one missing word means no match");
eq(tokens("  SPF   spf Dmarc "), ["spf", "dmarc"], "tokens dedupe and lower case");
eq(normaliseQuery("x".repeat(500)).length, MAX_QUERY, "query length capped");

// regex characters are plain text
for (const q of ["(", "[", "*", "+", "?", "\\", "^$", ".*", "a|b", "{1}", "(timeout)"]) {
  let threw = false; try { search(items, q); highlight("a.b (c)", q); } catch { threw = true; }
  ok(!threw, `regex character query ${JSON.stringify(q)} does not throw`);
}
eq(search(items, ".*"), [], "'.*' is not a wildcard");
eq(ids(search(items, "(timeout)")), ["f:d2:MTA-STS"], "parentheses match literally");
eq(search(items, "acme.com.au").length, 5, "dot matches a literal dot");
eq(search([{ id: "z", kind: "domain", domain: "acmeXcom.au", check: "", title: "acmeXcom.au", detail: "", pill: { tone: "NEUTRAL", text: "Level 1" } }], "acme.com"), [], "dot is not any-character");
eq(escapeRegExp("a.b*c(d)[e]"), "a\\.b\\*c\\(d\\)\\[e\\]", "escapeRegExp escapes metacharacters");
eq(highlight("Acme SPF record", "spf"), [{ text: "Acme ", hit: false }, { text: "SPF", hit: true }, { text: " record", hit: false }], "highlight keeps original case, splits parts");
eq(highlight("a<b>c", "<b>").map((p) => p.text).join(""), "a<b>c", "highlight returns text intact, no html");
eq(highlight("plain", ""), [{ text: "plain", hit: false }], "highlight with empty query");

// grouping
const g = groupResults(search(items, "acme"));
eq(g.map((x) => x.kind), ["finding", "quest", "domain", "hire"], "groups in fixed kind order");
eq(g.map((x) => x.total), [2, 1, 1, 1], "group totals");
ok(g.every((x) => x.href.startsWith("/app/") && x.label), "each group has a label and link");
eq(groupResults(search(items, "mta"))[0].kind, "finding", "empty groups are dropped");
eq(groupResults([]), [], "no results, no groups");
eq(groupResults(search(items, "acme"), 1).map((x) => [x.rows.length, x.total]), [[1, 2], [1, 1], [1, 1], [1, 1]], "cap keeps the true total");
ok(KIND_ORDER.length === 4, "four kinds");
ok(/^5 results in 4 groups\.$/.test(summaryLine(g)) && summaryLine([{ total: 1 }]) === "1 result in 1 group.", "summary line");

// pills: proof states only on findings and quests; same words as the findings page
eq(items.find((i) => i.id === "f:d1:SPF").pill, { tone: "REGRESSED", text: "Fault returned" }, "finding pill uses proof state");
eq(items.find((i) => i.id === "f:d2:DKIM").pill.text, "Proven fixed", "proven fixed wording");
ok(items.filter((i) => i.kind === "domain" || i.kind === "hire").every((i) => i.pill.tone === "NEUTRAL"), "domains and hire requests never show a proof state");
ok(!/fixed/i.test(items.filter((i) => i.pill.tone !== "PROVEN_FIXED").map((i) => i.pill.text).join(" ")), "only PROVEN_FIXED uses the word fixed");

// keyboard + debounce
eq(DEBOUNCE_MS, 150, "debounce is 150ms");
ok(isTypingTarget({ tagName: "INPUT" }) && isTypingTarget({ tagName: "textarea" }) && isTypingTarget({ tagName: "DIV", isContentEditable: true }) && !isTypingTarget({ tagName: "BUTTON" }) && !isTypingTarget(null), "slash is ignored only while typing");

// static wiring
const dir = new URL("../app/app/search/", import.meta.url);
const read = (f) => readFileSync(new URL(f, dir), "utf8");
const client = read("client.tsx");
ok(/listFindings/.test(client) && /listQuests/.test(client) && /listOwnerDomains/.test(client) && /listHireRequests/.test(client), "reads the four existing endpoints");
ok(/DEBOUNCE_MS/.test(client) && /key !== "\/"/.test(client) && /EmptyState/.test(client) && /StatePill/.test(client), "debounce, slash key, empty state and pill wired");
ok(!/dangerouslySetInnerHTML|new RegExp\(raw|eval\(/.test(client), "no raw html or unescaped regex in the client");
ok(!/fetch\(|api\.stripe|anthropic|complete\(/i.test(client), "no new network call, payment or model call");
ok(/role="search"/.test(client) && /aria-live/.test(client) && /<h1>Search<\/h1>/.test(client), "landmarks and one h1");
ok(/noindex|index: false/.test(read("page.tsx")), "page is noindex");
for (const f of ["client.tsx", "model.ts", "page.tsx", "search.module.css"]) {
  const t = read(f);
  ok(!/[–—]/.test(t), `no dashes in ${f}`);
  ok(!/\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline)\b/i.test(t), `no banned words in ${f}`);
}
if (fail) { console.error(`${fail} failed`); process.exit(1); }
console.log("test_search: all passed");
