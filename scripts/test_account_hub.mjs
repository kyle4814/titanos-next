// Account hub: every MORE_LINKS href is listed once, every key has an icon, the hub renders by group, and the account actions use the real portal-api routes.
import { readFileSync } from "node:fs";
import { MORE_LINKS, MORE_GROUPS } from "../components/app/shellModel.ts";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const src = read("app/app/account/client.tsx");

// Every key has an icon entry in ICONS.
const iconBlock = src.slice(src.indexOf("export const ICONS"), src.indexOf("};", src.indexOf("export const ICONS")));
for (const m of MORE_LINKS) ok(new RegExp(`(^|[\\s,{])(${m.key}|"${m.key}")\\s*:\\s*[A-Z]\\w+`).test(iconBlock), `${m.key} has an icon`);
const iconKeys = [...iconBlock.matchAll(/(?:^|[\s,{])"?([a-z-]+)"?\s*:\s*[A-Z]\w+/g)].map((x) => x[1]);
ok(iconKeys.every((k) => MORE_LINKS.some((m) => m.key === k)), "no icon for a key that is not a More link");

// Every href is unique, so the hub lists each once (it maps MORE_LINKS by group, and every link sits in a group).
const hrefs = MORE_LINKS.map((m) => m.href);
ok(new Set(hrefs).size === hrefs.length, "every More href is listed once");
ok(MORE_LINKS.every((m) => MORE_GROUPS.some((g) => g.key === m.group)), "every link has a hub group");
ok(/MORE_GROUPS\.map/.test(src) && /MORE_LINKS\.filter\(\(m\) => m\.group === g\.key\)/.test(src), "hub renders MORE_LINKS by group");
ok(MORE_LINKS.every((m) => m.blurb && !/[–—]/.test(m.blurb + m.label)), "blurbs present, no em or en dashes");

// Account actions hit the real routes, with a named delete confirm.
ok(/"POST", "\/auth\/password"/.test(src), "password change uses POST /auth/password");
ok(/"GET", "\/account\/export"/.test(src), "export uses GET /account/export");
ok(/"DELETE", "\/account", \{ confirm: typed \}/.test(src) && /typed !== "DELETE"/.test(src), "delete sends the typed DELETE confirm and stays disabled until typed");
ok(/You are about to delete \{email/.test(src), "delete confirm names the account");
ok(!/[–—]/.test(src), "no em or en dashes in the hub copy");

// Routes in MORE_LINKS with no page.tsx yet (integrator re-checks at final merge).
const missing = MORE_LINKS.filter((m) => { try { readFileSync(new URL("../app" + m.href + "/page.tsx", import.meta.url)); return false; } catch { return true; } }).map((m) => m.href);
console.log(`INFO routes without page.tsx on this branch: ${missing.join(" ") || "none"}`);
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
