// Regression for the seo-fact-3 review of wave 4 lane seo-24. Plain node, reads source text only.
// Privacy Act 1988 s 6D(1) and (3): a business with turnover of AU$3 million or less is a small business, and its operator is INSIDE the small business exemption.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "lib/seo2/essential-eight-for");
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log(`FAIL ${m}`); } else console.log(`PASS ${m}`); };
for (const n of fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "_manifest.ts" && f !== "index.ts")) {
  const t = fs.readFileSync(path.join(dir, n), "utf8");
  ok(!/(three million dollars|AU\$3 million|\$3 million)[^.]{0,80}(is|are) usually outside the Privacy Act's small business exemption/i.test(t), `${n}: turnover of AU$3m or less is not described as outside the small business exemption`);
}
console.log(fail ? `${fail} FAILED` : "all passed");
process.exit(fail ? 1 : 0);
