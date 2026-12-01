// TEMPORARY probe (removed before the final commit): run the portal-api suite and print only the failing tests.
import { spawnSync } from "node:child_process";
const r = spawnSync("node", ["--test", "--experimental-strip-types", ...process.argv.slice(2).length ? process.argv.slice(2) : (await import("node:fs")).readdirSync("portal-api/test").filter((f) => f.endsWith(".test.ts")).map((f) => "test/" + f)], { cwd: "portal-api", encoding: "utf8", shell: false, maxBuffer: 1 << 28 });
const out = (r.stdout ?? "") + (r.stderr ?? "");
const lines = out.split("\n"); const res = [];
for (let i = 0; i < lines.length; i++) if (/^\s*not ok /.test(lines[i])) {
  let msg = ""; for (let j = i + 1; j < Math.min(i + 40, lines.length); j++) if (/^\s*(error|message|expected|actual):/.test(lines[j]) || /AssertionError|Error:/.test(lines[j])) { msg += lines[j].trim().slice(0, 170) + " | "; if (msg.length > 340) break; }
  res.push(lines[i].trim().slice(0, 110) + " => " + msg);
}
console.log(`exit ${r.status}, failures ${res.length}`); for (const x of res.slice(0, 14)) console.log(x);
