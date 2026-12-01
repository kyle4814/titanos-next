// TEMPORARY probe (removed before the final commit)
import { spawnSync } from "node:child_process";
const r = spawnSync("sh", ["-c", "cd portal-api && node --experimental-strip-types --test test/psa_routes.test.ts 2>&1"], { encoding: "utf8", maxBuffer: 1 << 28 });
const L = r.stdout.split("\n").filter((l) => /✖|Error|error|rror:|at .*psa|expected|actual|!==|failureType|✔/.test(l)).map((l) => l.trim().slice(0, 170));
console.log(L.slice(0, 19).join("\n"));
