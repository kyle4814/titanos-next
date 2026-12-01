// test_notifications_page.mjs - lane ntf: the signed-in Notifications page is wired to the Worker's notifier routes, is private, keeps secrets out
// of state and storage, and its copy is clean. Behaviour is tested in portal-api/test/notificationspage.test.ts and notify_*.test.ts.
// Run: node scripts/test_notifications_page.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const FILES = ["app/app/notifications/page.tsx", "app/app/notifications/client.tsx", "lib/notificationsPage.ts"];

t("page is noindex, not in the sitemap, canonical is /app/notifications", () => {
  const pg = read("app/app/notifications/page.tsx");
  assert.match(pg, /robots: \{ index: false, follow: false \}/); assert.match(pg, /https:\/\/titanos\.tech\/app\/notifications/);
  assert.doesNotMatch(read("app/sitemap.ts"), /\/app\//);
});
t("client calls exactly the routes the Worker serves", () => {
  const lib = read("lib/notificationsPage.ts"), rt = read("portal-api/src/notify/routes.ts"), idx = read("portal-api/src/index.ts");
  for (const m of [/"GET", "\/app\/notifiers"/, /"POST", "\/app\/notifiers"/, /"PATCH", `\/app\/notifiers\/\$\{/, /"DELETE", `\/app\/notifiers\/\$\{/, /\/test`/, /"\/notify\/confirm"/, /"\/notify\/unsubscribe"/]) assert.match(lib, m);
  assert.match(rt, /app\\\/notifiers/); assert.match(rt, /notify\\\/\(confirm\|unsubscribe\)/);
  assert.match(idx, /notifyRoute\(req, path, d,/);
});
t("the page uses the shared portal call and session (no second client)", () => {
  const c = read("app/app/notifications/client.tsx"); assert.match(c, /from "@\/lib\/portal"/); assert.match(c, /browserApi\(\)/); assert.doesNotMatch(c, /\bfetch\(/);
});
t("secrets: password-type inputs, no storage, no logging, form cleared after send, the token link is removed from the address bar", () => {
  const c = read("app/app/notifications/client.tsx"), lib = read("lib/notificationsPage.ts");
  assert.match(c, /type="password" autoComplete="off" value=\{url\}/); assert.match(c, /type="password" autoComplete="off" value=\{token\}/);
  assert.match(c, /setUrl\(""\); setToken\(""\)/); assert.match(c, /history\.replaceState/);
  for (const src of [c, lib]) assert.doesNotMatch(src, /console\.|localStorage\.setItem|sessionStorage|document\.cookie/);
});
t("closed state: 'not open yet' and the add form only when the store answered", () => {
  const c = read("app/app/notifications/client.tsx"); assert.match(c, /status === "closed"/); assert.match(c, /not open yet/); assert.match(c, /status === "ready" && \(<>/);
});
t("the account hub and shell list the page", () => {
  assert.match(read("components/app/shellModel.ts"), /key: "notifications", label: "Notifications", href: "\/app\/notifications"/);
  assert.match(read("app/app/account/client.tsx"), /notifications: Bell/);
  assert.match(read("scripts/export_pages.json"), /"app\/notifications\.html"/);
});
t("no unverified vendor claims: every channel says the customer creates the destination, and there is no logo, endorsement or partner wording", () => {
  const lib = read("lib/notificationsPage.ts"), c = read("app/app/notifications/client.tsx");
  assert.match(lib, /TITANOS never asks for your Slack password/); assert.match(lib, /The bot is yours/);
  for (const s of [lib, c]) assert.doesNotMatch(s, /<img|\.svg|official partner|certified|endorsed|partnership/i);
});
t("client-facing copy: no em or en dashes, no AI-tell words", () => {
  for (const p of FILES) { const s = read(p); assert.doesNotMatch(s, /[–—]/, p); assert.doesNotMatch(s, /\b(delve|leverage|robust|holistic|landscape|cutting-edge|synergy|ecosystem|streamline)\b/i, p); }
});
console.log(`${passed} passed`);
