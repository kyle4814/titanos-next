// Regression for the seo-fact-1 review of w51/seo-16: the cyber.gov.au small business page cited by six question pages returns 404.
// The live landing page is /small-business-hub. Offline check: no seo2 source may point at the dead path.
import fs from "node:fs";
import path from "node:path";
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.error("FAIL " + m); } else console.log("ok   " + m); };
const DEAD = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security";
const dir = path.resolve(import.meta.dirname, "../lib/seo2/questions");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".ts"));
const bad = files.filter((f) => fs.readFileSync(path.join(dir, f), "utf8").includes(DEAD));
ok(bad.length === 0, `no questions page cites the dead ASD small business URL${bad.length ? ": " + bad.join(", ") : ""}`);
for (const f of ["do-i-need-an-it-security-policy", "how-often-should-staff-do-cyber-security-training"]) {
  ok(fs.readFileSync(path.join(dir, f + ".ts"), "utf8").includes("https://www.cyber.gov.au/small-business-hub"), `${f} cites the live small business hub`);
}
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
