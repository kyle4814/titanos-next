// test_webhooks_page.mjs: the signed-in Webhooks page is wired to the routes the Worker serves, is private, never stores the secret, and is honest.
// Run: node scripts/test_webhooks_page.mjs. Behaviour is tested in portal-api/test/webhooks_page.test.ts and webhooks_service.test.ts.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const FILES = ["app/app/webhooks/page.tsx", "app/app/webhooks/client.tsx", "lib/webhooksPage.ts", "docs/webhooks/README.md"];

t("page is noindex, not in the sitemap, canonical is /app/webhooks, listed in the static export", () => {
  const pg = read("app/app/webhooks/page.tsx");
  assert.match(pg, /robots: \{ index: false, follow: false \}/); assert.match(pg, /https:\/\/titanos\.tech\/app\/webhooks/);
  assert.doesNotMatch(read("app/sitemap.ts"), /\/app\//); assert.ok(JSON.parse(read("scripts/export_pages.json")).pages?.includes?.("app/webhooks.html") ?? read("scripts/export_pages.json").includes('"app/webhooks.html"'));
});
t("the controller calls exactly the routes the Worker serves", () => {
  const lib = read("lib/webhooksPage.ts"), rt = read("portal-api/src/webhooks/routes.ts"), idx = read("portal-api/src/index.ts");
  for (const m of [/"GET", "\/webhooks"\)/, /"GET", "\/webhooks\/catalogue"/, /"POST", "\/webhooks", body/, /"POST", `\/webhooks\/\$\{id\}\/rotate-secret`/, /"PATCH", `\/webhooks\/\$\{id\}`/, /"DELETE", `\/webhooks\/\$\{id\}`/, /"POST", `\/webhooks\/\$\{id\}\/test`/, /`\/webhooks\/\$\{id\}\/deliveries/, /"POST", `\/deliveries\/\$\{deliveryId\}\/replay`/]) assert.match(lib, m);
  for (const m of [/"rotate-secret"/, /"test"/, /"deliveries"/, /"replay"/, /"catalogue"/]) assert.match(rt, m);
  assert.match(idx, /seg\[0\] === "webhooks" \|\| seg\[0\] === "deliveries"/);
});
t("the page uses the same portal call and session as the keys page (no second client, no raw fetch)", () => {
  const c = read("app/app/webhooks/client.tsx"); assert.match(c, /from "@\/lib\/portal"/); assert.match(c, /browserApi\(\)/); assert.doesNotMatch(c, /\bfetch\(/);
});
t("secret handling: read-only input, no storage, no logging, not in a URL, cleared on leave", () => {
  const c = read("app/app/webhooks/client.tsx"), lib = read("lib/webhooksPage.ts");
  assert.match(c, /readOnly/); assert.match(c, /dismissFresh\(\); \}, \[ctl\]/);
  for (const src of [c, lib]) assert.doesNotMatch(src, /console\.|localStorage\.setItem|sessionStorage|document\.cookie|history\.(push|replace)State/);
});
t("closed state shows 'not open yet' and no form unless the API answered", () => {
  const c = read("app/app/webhooks/client.tsx"); assert.match(c, /status === "closed"/); assert.match(c, /not open yet/); assert.match(c, /status === "ready" && \(<>/);
});
t("planned events are labelled planned in the picker (honesty rule)", () => {
  const c = read("app/app/webhooks/client.tsx"); assert.match(c, /planned, not sent yet/); assert.match(c, /sent today/);
});
t("the Account hub links to the page", () => {
  const m = read("components/app/shellModel.ts"); assert.match(m, /key: "webhooks"[^}]*href: "\/app\/webhooks"/); assert.match(m, /"\/app\/webhooks"/);
});
t("client-facing copy: no em or en dashes, no AI-tell words", () => {
  for (const p of FILES) { const s = read(p); assert.doesNotMatch(s, /[–—]/, p); assert.doesNotMatch(s, /\b(delve|leverage|robust|holistic|landscape|cutting-edge|synergy|ecosystem|streamline)\b/i, p); }
});
console.log(`${passed} passed`);
