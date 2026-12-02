// App shell model: tabs, active tab, auth routes, welcome label, and the marketing chrome being suppressed under /app. Run via npm test.
import { readFileSync } from "node:fs";
import { TABS, MORE_LINKS, MORE_GROUPS, backToAccount, activeMore, activeTab, isAuthPath, isAppPath, normalisePath, welcomeName } from "../components/app/shellModel.ts";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const eq = (a, b, m) => ok(a === b, `${m} (got ${JSON.stringify(a)})`);

eq(TABS.map((t) => t.label).join(","), "Home,Domains,Shop,Connect,Account", "five tabs in order");
eq(TABS.map((t) => t.href).join(","), "/app,/app/estate,/app/shop,/app/connect,/app/account", "tab hrefs");
eq(activeTab("/app"), "home", "/app is Home");
eq(activeTab("/app/"), "home", "/app/ is Home");
eq(activeTab("/app/estate"), "domains", "estate is Domains");
eq(activeTab("/app/billing"), "account", "billing sits under Account");
for (const k of ["findings", "quests", "reports", "autofix", "scans", "hire"]) { eq(activeTab("/app/" + k), "account", k + " sits under Account"); eq(activeMore("/app/" + k + "/"), k, k + " is a More link"); }
eq(activeMore("/app/estate"), null, "estate is not a More link");
eq(activeMore("/app/findingsx"), null, "prefix boundary");
eq(TABS.length, 5, "phone keeps five bottom tabs");
ok(MORE_LINKS.every((m) => m.href.startsWith("/app/") && !m.href.includes("—")), "More hrefs are app paths");
eq(activeTab("/app/keys"), "account", "keys sits under Account");
eq(activeTab("/app/partner/x"), "account", "partner sits under Account");
eq(activeTab("/app/shop/item"), "shop", "shop sub-route");
eq(activeTab("/app/login"), null, "login has no active tab");
eq(activeTab("/pricing"), null, "marketing page has no tab");
eq(activeTab("/application"), null, "/application is not /app");
ok(isAuthPath("/app/login/") && isAuthPath("/app/reset") && isAuthPath("/app/signup") && isAuthPath("/app/forgot"), "auth paths incl. trailing slash");
ok(!isAuthPath("/app") && !isAuthPath("/app/account") && !isAuthPath("/loginx"), "non-auth paths");
ok(isAppPath("/app") && isAppPath("/app/keys") && !isAppPath("/apple") && !isAppPath(null), "isAppPath boundaries");
eq(normalisePath("/app/login/?x=1#y"), "/app/login", "normalise strips query, hash, slash");
eq(welcomeName([{ domain: "smith.com.au" }], "a@b.co"), "smith.com.au", "welcome uses first domain");
eq(welcomeName([], "a@b.co"), "a@b.co", "welcome falls back to email");
eq(welcomeName(null, null), null, "welcome null when nothing known");


// saas-06: the fifteen new routes, groups tools and insight, side:false by default, Back to Account rule.
const NEW = ["team", "notifications", "schedule", "export", "activity", "audit-log", "key-usage", "clients", "status-page", "changelog", "search", "level-history", "hours-ledger", "pro-board", "agent-tools"];
for (const k of NEW) {
  const m = MORE_LINKS.find((x) => x.key === k);
  ok(!!m, `${k} is a More link`);
  ok(m && m.href === "/app/" + k && (m.group === "tools" || m.group === "insight") && m.side === false, `${k} is /app/${k}, group tools or insight, side:false`);
  eq(activeTab("/app/" + k), "account", k + " sits under Account");
  eq(activeMore("/app/" + k + "/x"), k, k + " sub-route resolves to its key");
  ok(backToAccount("/app/" + k)?.href === "/app/account" && backToAccount("/app/" + k)?.label === "Back to Account", `${k} shows Back to Account`);
}
eq(activeMore("/app/key-usage"), "key-usage", "key-usage is not shadowed by keys");
eq(activeMore("/app/keys"), "keys", "keys still resolves");
eq(backToAccount("/app/account"), null, "the hub has no Back to Account");
eq(backToAccount("/app/estate"), null, "a tab page has no Back to Account");
eq(MORE_GROUPS.map((g) => g.key).join(","), "plan,account,tools,insight", "hub groups in order");
ok(MORE_LINKS.every((m) => MORE_GROUPS.some((g) => g.key === m.group)), "every link sits in a listed group");
eq(MORE_LINKS.filter((m) => m.group === "tools").length + MORE_LINKS.filter((m) => m.group === "insight").length, 15, "fifteen links in tools and insight");
eq(new Set(MORE_LINKS.map((m) => m.key)).size, MORE_LINKS.length, "More keys are unique");

// Structural: marketing chrome is suppressed under /app, and the header no longer offers Log in when signed in.
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
for (const f of ["components/Nav.tsx", "components/Footer.tsx", "components/StickyMobileCta.tsx"]) ok(/isAppPath\(usePathname\(\)\)\) return null/.test(read(f)), `${f} returns null under /app`);
{ const hn = read("components/home-redesign/HomeNav.tsx");
  ok(/signedIn\s*\?\s*<Link href="\/app" className="[^"]*pe-nav__login">Dashboard<\/Link>\s*:\s*<Link href="\/app\/login"[^>]*>Log in<\/Link>/.test(hn), "HomeNav: signed in shows Dashboard (/app), signed out shows Log in");
  ok(!/\{!signedIn && <Link href="\/app\/login"/.test(hn), "HomeNav never leaves the phone header with no way into the app (regression 2026-12-01)"); }
ok(/AppShell/.test(read("app/app/layout.tsx")), "app/app/layout.tsx renders AppShell");
{ const ac = read("app/app/account/client.tsx");
  ok(/MORE_LINKS/.test(ac), "account hub renders every More link (phone route to the plan pages)");
  ok(["keys", "partner", "findings", "quests", "reports", "autofix", "scans", "hire", "billing"].every((k) => MORE_LINKS.some((m) => m.key === k)), "hub covers keys, partner, billing and all plan pages"); }
// Regression: the audit log page lives at app/app/audit-log (saas-15). A link to /app/audit would 404.
eq(MORE_LINKS.find((m) => m.key === "audit-log")?.href, "/app/audit-log", "audit log links to the real route /app/audit-log");
ok(!MORE_LINKS.some((m) => m.href === "/app/audit"), "no link to the non-existent /app/audit");
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
