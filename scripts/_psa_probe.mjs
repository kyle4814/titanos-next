// TEMPORARY probe (removed before the final commit)
import { spawnSync } from "node:child_process";
const r = spawnSync("sh", ["-c", "cd portal-api && node --experimental-strip-types --test --test-reporter=tap test/psa_*.test.ts test/psapage.test.ts 2>&1"], { encoding: "utf8", maxBuffer: 1 << 28 });
const L = r.stdout.split("\n"); const out = [];
for (let i = 0; i < L.length; i++) if (/not ok|SyntaxError/.test(L[i])) { out.push(L[i].trim().slice(0, 130)); for (let j = i + 1; j < i + 14; j++) if (/error:|expected|actual|at .*psa/.test(L[j] ?? "")) out.push("   " + L[j].trim().slice(0, 130)); }
console.log(out.slice(0, 15).join("\n")); console.log(L.filter((l) => /^# (tests|pass|fail)/.test(l)).join(" "));
