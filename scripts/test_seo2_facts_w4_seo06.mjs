// Regression for the seo-fact-3 review of wave 4 lane seo-06 (Spam Act pages). Reads the entry files as text, no TS loader.
// Source of truth: Spam Act 2003 (C2004A01214) Schedule 1 clauses 2 to 4 and Schedule 2 clauses 2, 4 and 6.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "lib/seo2/spam-act");
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log(`FAIL ${m}`); } else console.log(`PASS ${m}`); };
const read = (n) => fs.readFileSync(path.join(dir, n + ".ts"), "utf8");

const charity = read("spam-act-and-charity-and-political-emails");
// Schedule 1 names a government body, a registered political party, a registered charity and (clause 4) educational institutions. No religious category.
ok(!/religious organisations?,/i.test(charity) && !/religious organisations? and/i.test(charity), "charity page does not list religious organisations as a designated sender");
ok(!/charities or charitable institutions/i.test(charity), "charity page uses the Act's term registered charity");
// The test is goods or services the body supplies, not 'charitable purpose' or 'functions'.
ok(!/charitable (work|purpose)/i.test(charity) && !/relate[sd]? to the body's (functions|charitable)/i.test(charity), "charity page does not invent a charitable purpose or functions test");
ok(/goods or services/i.test(charity) && /supplier or prospective supplier/i.test(charity), "charity page states the goods or services and supplier conditions");
ok(!/charity that sells merchandise[^.]*is sending something else/i.test(charity), "charity page does not say a charity selling its own merchandise falls outside Schedule 1");

// Factual information rule is Schedule 1 clause 2, consent is Schedule 2.
const recruit = read("spam-act-for-recruitment-and-hr-emails");
ok(!/factual exceptions in Schedule 2/i.test(recruit), "recruitment page does not put the factual rule in Schedule 2");
ok(/Schedule 1/.test(recruit), "recruitment page cites Schedule 1 for the factual rule");
for (const n of fs.readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  const t = fs.readFileSync(path.join(dir, n), "utf8");
  ok(!/factual (information )?(exception|rule)s? (in|under) Schedule 2/i.test(t), `${n}: no factual rule attributed to Schedule 2`);
}
console.log(fail ? `${fail} FAILED` : "all passed");
process.exit(fail ? 1 : 0);
