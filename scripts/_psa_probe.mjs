// TEMPORARY probe (removed before the final commit): run portal-api tests and print a compact failure digest (the runner shows only 20 lines).
import { spawnSync } from "node:child_process";
const only = process.argv.slice(2);
const files = only.length ? only : ["test/*.test.ts"];
const r = spawnSync("sh", ["-c", `cd portal-api && node --experimental-strip-types --test --test-reporter=tap ${files.join(" ")} 2>&1`], { encoding: "utf8", maxBuffer: 1 << 28 });
const lines = r.stdout.split("\n"); const byFile = new Map(); let cur = null, name = "";
for (let i = 0; i < lines.length; i++) {
  const m = /^(\s*)not ok \d+ - (.*)$/.exec(lines[i]); if (m) { cur = { name: m[2], file: "", err: "" }; name = m[2]; for (let j = i + 1; j < Math.min(i + 40, lines.length); j++) { const f = /location: '.*\/(test\/[^:']+)/.exec(lines[j]); if (f) cur.file = f[1]; const e = /error: (.*)$/.exec(lines[j]); if (e && !cur.err) cur.err = e[1].slice(0, 110); if (/^\s*\.\.\.$/.test(lines[j])) break; } const k = cur.file || "?"; if (!byFile.has(k)) byFile.set(k, []); byFile.get(k).push(cur); }
}
const out = [...byFile.entries()].map(([f, a]) => `${f} x${a.length} :: ${a[0].name.slice(0, 50)} :: ${a[0].err}`);
console.log(out.slice(0, 17).join("\n")); console.log("files failing:", byFile.size);
process.exit(0);
