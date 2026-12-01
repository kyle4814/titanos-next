// test_owner_reports.mjs - /app/reports: the markdown parser never emits HTML or unsafe links, the page uses only the existing owner client, and copy has no dashes.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import ts from "typescript";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const src = read("app/app/reports/md.ts");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { parseMarkdown, parseInline, reportFileName } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
const client = read("app/app/reports/client.tsx"), page = read("app/app/reports/page.tsx");
t("headings, lists, code and paragraphs parse", () => {
  const b = parseMarkdown("# Title\n\nHello **bold** and `x`\nsecond line\n\n- a\n- b\n\n1. one\n2. two\n\n```\ncode <b>\n```\n---");
  assert.deepEqual(b.map((x) => x.t), ["h", "p", "ul", "ol", "code", "hr"]);
  assert.equal(b[2].items.length, 2); assert.equal(b[4].v, "code <b>");
  assert.equal(b[1].inl.some((i) => i.t === "strong"), true);
});
t("javascript: links are dropped to plain text, https links kept", () => {
  assert.equal(parseInline("[x](javascript:alert(1))").some((i) => i.t === "link"), false);
  assert.equal(parseInline("[x](https://titanos.tech)").some((i) => i.t === "link"), true);
});
t("raw html stays literal text (no injection path)", () => { assert.doesNotMatch(client, /dangerouslySetInnerHTML/); assert.equal(parseInline("<script>x</script>")[0].v, "<script>x</script>"); });
t("file name is safe and dated", () => { assert.equal(reportFileName("Ex ample.com/../x", Date.UTC(2026, 11, 1), 0), "titanos-report-ex-ample.com-..-x-2026-12-01.md"); });
t("page uses only the existing owner client functions", () => { assert.match(client, /listReports/); assert.match(client, /reportMarkdown/); assert.doesNotMatch(client, /api\.stripe|\/checkout/); });
t("page states reports are not archived (note from API shown)", () => { assert.match(client, /data\.note/); });
t("noindex and no dashes in copy", () => { assert.match(page, /index: false/); for (const s of [client, page, src]) assert.doesNotMatch(s, /[–—]/); });
console.log(`\ntest_owner_reports: ${passed} passed`);
