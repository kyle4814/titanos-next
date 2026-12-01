// TEMPORARY: summarise failing portal-api tests in <= 19 lines (cloud_check only shows tail -20). Removed before the final commit.
import { spawnSync } from "node:child_process"; import { readdirSync, symlinkSync, existsSync } from "node:fs"; import { join } from "node:path";
const nm = join(process.env.HOME, "gates/nm-cache"); const api = readdirSync(nm).filter((n) => n.startsWith("api-")).map((n) => join(nm, n, "node_modules"))[0];
if (api && !existsSync("portal-api/node_modules")) symlinkSync(api, "portal-api/node_modules");
const r = spawnSync("node", ["--test", "--experimental-strip-types", "--test-reporter=tap", ...readdirSync("portal-api/test").filter((f) => f.startsWith("events_") && f.endsWith(".test.ts")).map((f) => "test/" + f)], { cwd: "portal-api", encoding: "utf8", maxBuffer: 1 << 28 });
const lines = r.stdout.split("\n"); const out = [];
for (let i = 0; i < lines.length; i++) if (/^\s*not ok /.test(lines[i])) { const k = lines.slice(i, i + 40).findIndex((l) => /error:/.test(l)); const e = k < 0 ? "" : lines.slice(i + k, i + k + 9).map((l) => l.trim()).join(" "); out.push((lines[i].trim() + " || " + e.trim()).slice(0, 700)); }
console.log("FAILING:", out.length); for (const l of out.slice(0, 8)) console.log(l); process.exit(0);
