// Regression for the seo-fact-1 review of w51/seo-01: two FAQ answers on the aspf/adkim page were 60 characters or fewer,
// which test_seo2.mjs rejects (answers must be longer than 60 characters).
import e from "../lib/seo2/email-errors/dmarc-aspf-adkim-strict-vs-relaxed.ts";
import fs from "node:fs";
import path from "node:path";
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.error("FAIL " + m); } else console.log("ok   " + m); };
ok(e.faqs.every((f) => f.q.trim().endsWith("?") && f.a.length > 60), "every aspf/adkim FAQ answer is longer than 60 characters");
const dir = path.resolve(import.meta.dirname, "../lib/seo2/email-errors");
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".ts") && !x.startsWith("_") && x !== "index.ts")) {
  const m = (await import(path.join(dir, f))).default;
  if (m?.faqs) ok(m.faqs.every((q) => q.a.length > 60), `${f} FAQ answers longer than 60 characters`);
}
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
