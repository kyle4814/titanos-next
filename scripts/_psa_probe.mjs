// TEMPORARY probe (removed before the final commit)
import { spawnSync } from "node:child_process";
const r = spawnSync("sh", ["-c", "cd portal-api && node --experimental-strip-types --test test/psa_*.test.ts test/psapage.test.ts 2>&1"], { encoding: "utf8", maxBuffer: 1 << 28 });
const L = r.stdout.split("\n"); const out = [];
for (let i = 0; i < L.length; i++) if (/✖|SyntaxError/.test(L[i])) out.push(L[i].trim().slice(0, 150));
const sum = L.filter((l) => /^ℹ (tests|pass|fail)/.test(l)).join(" ");
console.log(out.slice(0, 15).join("\n")); console.log(sum);
