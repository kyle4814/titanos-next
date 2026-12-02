// test_portal_checkout.mjs - C2: the four /order pages are a checkout path, not an enquiry form; the browser client talks
// the portal API's contract; the catalogue the pages offer matches the product ids the Worker sells.
// Run: node scripts/test_portal_checkout.mjs   (part of npm test)
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

const PAGES = ["monitor", "compliance", "ai", "leads"];
for (const p of PAGES) {
  t(`order/${p}: uses PortalCheckout, no OrderForm, no mailto`, () => {
    const c = read(`app/order/${p}/client.tsx`), pg = read(`app/order/${p}/page.tsx`);
    assert.match(c, /PortalCheckout/); assert.doesNotMatch(c, /OrderForm/);
    assert.doesNotMatch(c + pg, /mailto:/);
    assert.doesNotMatch(pg, /Enquiry →/);
  });
}
const worker = read("portal-api/src/catalogue.ts");
const workerIds = new Set([...worker.matchAll(/^\s{2}(\w+): \{ id: "(\w+)"/gm)].map((m) => m[2]));
t("every product id the pages sell exists in the Worker catalogue (and keeps its domain rule)", () => {
  for (const p of PAGES) {
    const c = read(`app/order/${p}/client.tsx`);
    for (const m of c.matchAll(/id: "(\w+)", label: .*?needsDomain: (true|false)/g)) {
      assert.ok(workerIds.has(m[1]), `${p}: ${m[1]} not sold by the Worker`);
      const line = worker.split("\n").find((l) => l.includes(`id: "${m[1]}"`));
      assert.match(line, new RegExp(`needsVerifiedDomain: ${m[2]}`), `${m[1]} domain rule differs from the Worker`);
    }
  }
});
t("client posts the field names the Worker reads (email, token, domain, product, purchaseId, confirm)", () => {
  const lib = read("lib/portal.ts"), idx = read("portal-api/src/index.ts");
  for (const [route, field] of [["/auth/request", "email"], ["/auth/verify", "token"], ["/domains", "domain"], ["/checkout", "product"], ["/checkout", "domain"]]) {
    assert.ok(lib.includes(route), route);
    assert.ok(new RegExp(`\\b${field}\\b`).test(lib), field);
  }
  assert.match(idx, /\(await body\(req\)\)\.email/); assert.match(idx, /\.token[;)]/); assert.match(idx, /b\.product, b\.domain/);
  assert.match(read("app/app/billing/client.tsx"), /purchaseId/); assert.match(idx, /body\(req\)\)\.purchaseId/);
  assert.match(read("app/app/billing/client.tsx"), /confirm: "DELETE"/); assert.match(idx, /\.confirm\)/);
});
t("the login token lives in the URL fragment and is stripped after use", () => {
  const c = read("app/app/login/client.tsx"); assert.match(c, /location\.hash/); assert.match(c, /replaceState/);
  assert.match(read("portal-api/src/service.ts"), /\/app\/login#token=/);
});
t("password auth client functions hit the four endpoints with the agreed bodies and store the session", () => {
  const c = read("lib/portal.ts");
  assert.match(c, /"\/auth\/signup", name \? \{ email, password, name \} : \{ email, password \}/);
  assert.match(c, /"\/auth\/login", \{ email, password \}/);
  assert.match(c, /"\/auth\/forgot", \{ email \}/);
  assert.match(c, /"\/auth\/reset", \{ token, password \}/);
  assert.equal((c.match(/storeSession\(api/g) ?? []).length, 5); // definition + verify, confirmSignup, login, reset
  for (const [p, re] of [["app/app/login/client.tsx", /current-password/], ["app/app/signup/client.tsx", /new-password/], ["app/app/reset/client.tsx", /new-password/]]) assert.match(read(p), re);
  assert.match(read("app/app/reset/client.tsx"), /replaceState/);
});
t("client matches the backend password contract (links, token shapes, min length, no session stored from signup)", () => {
  const c = read("lib/portal.ts"), l = read("app/app/login/client.tsx");
  assert.match(c, /"\/auth\/signup\/confirm", \{ token \}/); assert.match(c, /MIN_PASSWORD = 10/);
  assert.match(c, /signup=\(su_/); assert.match(c, /\(\?:reset\|token\)=\(pr_/);
  assert.match(c, /typeof r\.session !== "string"/);
  assert.doesNotMatch(c, /storeSession\(api, await call\(api, "POST", "\/auth\/signup", /);
  assert.match(l, /reset=pr_/); assert.match(l, /confirmSignup/);
  const m = (h) => h.match(/(?:reset|token)=(pr_[0-9a-f]+)/)?.[1] ?? null;
  assert.equal(m("#reset=pr_" + "ab12".repeat(12)), "pr_" + "ab12".repeat(12)); assert.equal(m("#token=<script>"), null);
});
t("portal pages are noindex and not in the sitemap", () => {
  for (const p of ["app/app/login/page.tsx", "app/app/signup/page.tsx", "app/app/forgot/page.tsx", "app/app/reset/page.tsx", "app/app/billing/page.tsx"]) assert.match(read(p), /robots: \{ index: false/);
  assert.doesNotMatch(read("app/sitemap.ts"), /\/app\//);
});
t("CSP connect-src already allows the API origin the client calls", () => {
  assert.match(read("app/layout.tsx"), /connect-src 'self'( https:\/\/cloudflare-dns\.com)? https:\/\/api\.titanos\.tech/); // C1 added the DoH host ahead of the API
  // 2026-11-30: the portal API is mounted same-origin (titanos.tech/api/portal), so connect-src 'self' covers it.
  assert.match(read("lib/config.ts"), /PORTAL = \{\s*API_BASE: "https:\/\/titanos\.tech\/api\/portal"/);
});
t("checkout signs in with email + password (log in / create account), keeps the email link as secondary, skips auth when signed in", () => {
  const c = read("components/PortalCheckout.tsx"), css = read("components/PortalCheckout.module.css");
  assert.match(c, /loginPassword\(browserApi\(\)/); assert.match(c, /signup\(browserApi\(\)/);
  assert.match(c, /current-password/); assert.match(c, /new-password/); assert.match(c, /MIN_PASSWORD/);
  assert.match(c, /Create an account/); assert.match(c, /Email me a login link instead/); assert.match(c, /requestLogin\(/);
  assert.doesNotMatch(c, /No password/);
  assert.match(c, /if \(signedIn\(browserApi\(\)\)\) setStep\("buy"\)/);
  assert.match(c, /PortalCheckout\.module\.css/); assert.ok(css.includes(".btn"));
  assert.doesNotMatch(c + css, /[–—]/);
  // signup never stores a session (email-verified), so it must not jump to the pay step
  assert.doesNotMatch(c, /signup\(browserApi\(\)[^;]*;[^;]*setStep\("buy"\)/);
});
t("no em dashes or en dashes in the new client-facing files", () => {
  for (const p of ["components/PortalCheckout.tsx", "components/PortalCheckout.module.css", "lib/portal.ts", "app/app/login/client.tsx", "app/app/login/authkit.tsx", "app/app/signup/client.tsx", "app/app/forgot/client.tsx", "app/app/reset/client.tsx", "app/app/billing/client.tsx", ...PAGES.flatMap((x) => [`app/order/${x}/client.tsx`, `app/order/${x}/page.tsx`])])
    assert.doesNotMatch(read(p), /[–—]/, p);
});
t("the Worker never calls a live Stripe key from a non-live mode (guard present)", () => {
  assert.match(read("portal-api/src/stripe.ts"), /stripe_key_mode_mismatch/);
});
console.log(`\n${passed} passed`);
