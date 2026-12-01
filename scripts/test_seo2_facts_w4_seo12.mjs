// Regression for the seo-fact-3 review of wave 4 lane seo-12. Plain node, reads source text only.
// The ASD page /resources-business-and-government/essential-cyber-security/small-business-cyber-security returns HTTP 404 (checked 2026-12-02);
// the live small business pages are /small-business-hub and /publication/small-business-cyber-security-handbook.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const base = path.join(root, "lib/seo2");
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log(`FAIL ${m}`); } else console.log(`PASS ${m}`); };
const DEAD = ["https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security"];
let files = 0;
for (const d of fs.readdirSync(base, { withFileTypes: true }).filter((e) => e.isDirectory())) {
  for (const n of fs.readdirSync(path.join(base, d.name)).filter((f) => f.endsWith(".ts"))) {
    const t = fs.readFileSync(path.join(base, d.name, n), "utf8");
    files++;
    for (const u of DEAD) if (t.includes(u)) ok(false, `${d.name}/${n} cites a dead URL ${u}`);
  }
}
ok(files > 0, `scanned ${files} seo2 files for known dead source URLs`);
console.log(fail ? `${fail} FAILED` : "all passed");
process.exit(fail ? 1 : 0);
