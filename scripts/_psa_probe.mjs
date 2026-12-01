// TEMPORARY probe (removed before the final commit)
import { spawnSync } from "node:child_process";
const r = spawnSync("sh", ["-c", "cd portal-api && node --experimental-strip-types --test --test-reporter=tap test/psa_routes.test.ts test/psapage.test.ts 2>&1"], { encoding: "utf8", maxBuffer: 1 << 28 });
const L = r.stdout.split("\n"); const out = [];
for (let i = 0; i < L.length; i++) if (/not ok/.test(L[i])) { out.push(L[i].trim().slice(0, 120)); for (let j = i + 1; j < Math.min(i + 30, L.length); j++) { if (/^\s*(error|code|stack|expected|actual|message|operator):?/.test(L[j]) || /^\s+at /.test(L[j]) && out.length < 40 || /^\s+[|>]?-?\s*\S/.test(L[j]) && /(rror|expected|actual|!==|==)/.test(L[j])) out.push("  " + L[j].trim().slice(0, 140)); if (/^\s*\.\.\.$/.test(L[j])) break; } }
console.log(out.slice(0, 18).join("\n"));
