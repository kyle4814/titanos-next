// Free audit form gate: lib/forms.ts logic (validation, mailto default, payloads, tracking), source wiring (honeypot, consent,
// dataLayer events, CSP), and with an out dir the built /free-audit and /privacy-care pages.
// Usage: node --experimental-strip-types --no-warnings scripts/test_free_audit_form.mjs [outDir]
import fs from "node:fs";
import * as F from "../lib/forms.ts";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail = 1; };
const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

const good = { url: "https://www.Shop.example.com.au/products?x=1", name: "Sam", email: "sam@example.com", businessType: "online-store", message: "", honeypot: "", source: "t" };
ok(F.FORM_CONFIG.provider === "api", "default provider is the booking Worker API");
ok(F.FORM_CONFIG.to === "kyle@titanos.tech", "mailto goes to kyle@titanos.tech");
ok(F.endpointFor() === "https://book-api.titanos.tech/audit", "api provider posts to API_BASE/audit");
ok(F.endpointFor({ provider: "mailto", accessKey: "", to: "a@b.co" }) === null, "mailto provider has no network endpoint");
const ap = F.buildPayload(good);
ok(ap.url === "shop.example.com.au" && ap.name === "Sam" && ap.business_type === "online-store" && ap.honeypot === "" && !("access_key" in ap), "api payload matches the /audit contract");
ok(F.endpointFor({ provider: "web3forms", accessKey: "k", to: "a@b.co" }) === F.WEB3FORMS_URL, "web3forms with a key uses the web3forms endpoint");
ok(F.endpointFor({ provider: "web3forms", accessKey: "", to: "a@b.co" }) === null, "web3forms without a key falls back to mailto");
ok(F.endpointFor({ provider: "formsubmit", accessKey: "", to: "a@b.co" }) === F.FORMSUBMIT_URL + "a@b.co", "formsubmit endpoint");
ok(F.normaliseUrl(good.url) === "shop.example.com.au", "url is normalised to a host");
ok(Object.keys(F.validateAudit(good)).length === 0, "valid input passes");
for (const [k, v] of [["url", "nope"], ["name", " "], ["email", "x@y"], ["businessType", "pirate"]]) ok(!!F.validateAudit({ ...good, [k]: v })[k], `bad ${k} is rejected`);
ok(!!F.validateAudit({ ...good, message: "x".repeat(2001) }).message, "overlong message is rejected");
ok(F.BUSINESS_TYPES.map((b) => b.value).join() === "online-store,health-practice,legal-financial,other", "four business types");
const m = F.buildMailto({ ...good, message: "hello & bye" });
ok(m.startsWith("mailto:kyle@titanos.tech?subject=Free%20privacy%20audit%20request&body="), "mailto subject and recipient");
ok(decodeURIComponent(m).includes("Website: shop.example.com.au") && decodeURIComponent(m).includes("hello & bye") && decodeURIComponent(m).includes("Online store"), "mailto body is pre-filled");
const w = F.buildPayload(good, { provider: "web3forms", accessKey: "KEY", to: "x@y.co" });
ok(w.access_key === "KEY" && w.botcheck === "" && w.email === "sam@example.com", "web3forms payload carries key, botcheck and fields");

// tracking
globalThis.window = {};
F.pushEvent("free_audit_submit", { a: 1 });
ok(window.dataLayer.length === 1 && window.dataLayer[0].event === "free_audit_submit", "pushEvent writes to window.dataLayer");
delete globalThis.window;
let threw = false; try { F.pushEvent("x"); } catch { threw = true; }
ok(!threw, "pushEvent never throws without a window");

// source wiring
const form = read("components/FreeAuditForm.tsx");
ok(/company_website/.test(form) && /tabIndex=\{-1\}/.test(form) && /aria-hidden="true"/.test(form), "honeypot field is hidden and unfocusable");
ok(form.includes("We&apos;ll use these details to run your free audit and reply by email. Privacy policy: <a href=\"/privacy\">/privacy</a>"), "explicit consent line present");
ok(form.includes('"free_audit_submit"') && /Thank you/.test(form), "free_audit_submit event and thank-you state");
ok(read("components/BuyButton.tsx").includes('"begin_checkout"'), "Stripe buy buttons fire begin_checkout");
const pc = read("app/privacy-care/page.tsx");
ok((pc.match(/<FreeAuditForm /g) || []).length === 2, "form appears twice on /privacy-care (top and bottom)");
ok(!/<AnimatedButton[^>]*buy\.stripe|<AnimatedButton href=\{PRIVACY_CARE\.links/.test(pc), "no untracked Stripe buttons on /privacy-care");
ok(/free_audit_submit|FreeAuditForm/.test(read("app/free-audit/page.tsx")), "/free-audit page renders the form");
ok(read("app/privacy-care/page.tsx").includes("href=\"/free-audit\""), "/privacy-care links to /free-audit (no orphan page)");
ok(/connect-src[^;]*api\.web3forms\.com/.test(read("app/layout.tsx")), "CSP connect-src allows web3forms");
ok(/connect-src[^;]*book-api\.titanos\.tech/.test(read("app/layout.tsx")), "CSP connect-src allows the booking API");
ok(/buildMailto\(v\)\);\s*setStatus\("error"\)/.test(form), "API failure falls back to the mailto link");
ok(fs.existsSync(new URL("../docs/FREE_AUDIT_FORM.md", import.meta.url)), "docs/FREE_AUDIT_FORM.md exists");
for (const f of ["lib/forms.ts", "components/FreeAuditForm.tsx", "components/BuyButton.tsx", "app/free-audit/page.tsx", "docs/FREE_AUDIT_FORM.md"]) ok(!/[–—]/.test(read(f)), `no em or en dash in ${f}`);
ok(!/\b(delve|leverage|robust|holistic|seamless|cutting-edge|streamline)\b/i.test(read("app/free-audit/page.tsx") + form), "no AI-tell words in the copy");

const out = process.argv[2];
if (out) {
  for (const p of ["free-audit", "privacy-care"]) {
    const h = fs.readFileSync(`${out}/${p}.html`, "utf8");
    ok(/name="url"/.test(h) && /name="email"/.test(h) && /name="businessType"/.test(h) && /name="company_website"/.test(h), `built /${p} carries the form fields and honeypot`);
    ok(h.includes("run your free audit and reply by email"), `built /${p} carries the consent line`);
  }
  const pc2 = fs.readFileSync(`${out}/privacy-care.html`, "utf8");
  ok((pc2.match(/name="company_website"/g) || []).length === 2, "built /privacy-care has the form twice");
}
process.exit(fail);
