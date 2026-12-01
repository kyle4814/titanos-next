// test_integrations_console.mjs - w52/console: the console page is private, read-only, honest and wired to the route the Worker serves.
// Run: node scripts/test_integrations_console.mjs. Behaviour is tested in portal-api/test/console.test.ts and console_page.test.ts.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const t = (name, fn) => { fn(); console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const FILES = ["app/app/integrations/page.tsx", "app/app/integrations/client.tsx", "app/app/integrations/integrations.module.css", "lib/integrationsConsole.ts", "portal-api/src/console.ts"];

t("page is noindex, canonical /app/integrations, not in the sitemap", () => {
  const pg = read("app/app/integrations/page.tsx");
  assert.match(pg, /robots: \{ index: false, follow: false \}/); assert.match(pg, /https:\/\/titanos\.tech\/app\/integrations"/);
  assert.doesNotMatch(read("app/sitemap.ts"), /\/app\//);
});
t("client and Worker agree on the one route, and index.ts registers it once", () => {
  assert.match(read("lib/integrationsConsole.ts"), /CONSOLE_PATH = "\/app\/integrations\/console"/); assert.match(read("portal-api/src/console.ts"), /CONSOLE_PATH = "\/app\/integrations\/console"/);
  const idx = read("portal-api/src/index.ts"); assert.equal((idx.match(/consoleRoute\(/g) ?? []).length, 1);
});
t("read-only: no write verbs, no fetch, no storage, no logging in the page code", () => {
  const lib = read("lib/integrationsConsole.ts"), c = read("app/app/integrations/client.tsx"), api = read("portal-api/src/console.ts");
  assert.doesNotMatch(lib, /"(POST|PATCH|PUT|DELETE)"/); assert.doesNotMatch(c, /\bfetch\(/);
  for (const src of [lib, c]) assert.doesNotMatch(src, /console\.|localStorage|sessionStorage|document\.cookie/);
  assert.doesNotMatch(api, /\b(INSERT|UPDATE|DELETE)\b/); assert.doesNotMatch(api, /secret_sealed|prev_secret|fetch\(/);
});
t("uses the same portal call and session as the keys page", () => {
  const c = read("app/app/integrations/client.tsx"); assert.match(c, /from "@\/lib\/portal"/); assert.match(c, /browserApi\(\)/);
});
t("honest empty and closed states", () => {
  const c = read("app/app/integrations/client.tsx"); assert.match(c, /status === "closed"/); assert.match(c, /Not open yet/); assert.match(c, /x\.available && MANAGE_PAGES\.includes\(x\.href\) && <Link/);
});
t("Manage links only point at pages that exist on their lanes (no /app/integrations/webhooks style 404s)", () => {
  const api = read("portal-api/src/console.ts"), lib = read("lib/integrationsConsole.ts");
  for (const bad of ["/app/integrations/webhooks", "/app/integrations/notifiers"]) assert.ok(!api.includes(bad), bad);
  assert.match(api, /href: "\/app\/webhooks"/); assert.match(api, /href: "\/app\/notifications"/);
  for (const ok of ["/app/webhooks", "/app/notifications", "/app/integrations/psa", "/app/keys"]) assert.ok(lib.includes(`"${ok}"`), ok);
  for (const none of ["/app/integrations/siem", "/app/integrations/dns", "/app/integrations/data"]) assert.ok(!/MANAGE_PAGES[^;]*/.exec(lib)[0].includes(none), none);
});
t("the shell and account hub list the page", () => {
  assert.match(read("components/app/shellModel.ts"), /key: "integrations", label: "Integrations", href: "\/app\/integrations"/);
  assert.match(read("components/app/AppShell.tsx"), /integrations: Webhook/); assert.match(read("app/app/account/client.tsx"), /integrations: Webhook/);
});
t("existing trades guide URLs are untouched", () => {
  for (const r of ["", "/fergus", "/jobber", "/servicem8", "/simpro", "/tradify"]) assert.ok(read(`app/integrations${r}/page.tsx`).length > 100, r);
});
t("client-facing copy: no em or en dashes, no AI-tell or hype words", () => {
  for (const p of FILES) { const s = read(p); assert.doesNotMatch(s, /[–—]/, p); assert.doesNotMatch(s, /\b(delve|leverage|robust|holistic|landscape|cutting-edge|synergy|ecosystem|streamline|seamless|world-class)\b/i, p); }
});
