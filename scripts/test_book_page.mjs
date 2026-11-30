// /book (2026-11-12): source and built-output checks for the booking page, the confirmation page and the primary-CTA change.
// Usage: node scripts/test_book_page.mjs [outDir=out]    (needs a built export)
import fs from "node:fs";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail = 1; };
const out = process.argv[2] || "out";
const rd = (f) => fs.readFileSync(f, "utf8");
const txt = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

// ---- built output
const book = rd(`${out}/book.html`);
for (const [id, name] of [["bk-name", "name"], ["bk-business", "business"], ["bk-email", "email"], ["bk-phone", "phone"], ["bk-topic", "topic"], ["bk-consent", "consent"]]) {
  ok(new RegExp(`<label[^>]*for="${id}"`).test(book) && new RegExp(`id="${id}"[^>]*name="${name}"|name="${name}"[^>]*id="${id}"`).test(book), `field ${name} has a label and a name`);
}
ok(/name="website"[^>]*tabindex="-1"|tabindex="-1"[^>]*name="website"/.test(book), "honeypot field present and out of the tab order");
ok(/Book my call/.test(book), "submit button present");
ok(/<link rel="canonical" href="https:\/\/titanos\.tech\/book"/.test(book), "canonical /book");
ok(!/[–—]/.test(txt(book)), "no em or en dashes on /book");
const conf = rd(`${out}/book/confirmed.html`);
ok(/noindex/.test(conf), "/book/confirmed is noindex");
ok(!/[–—]/.test(txt(conf)), "no em or en dashes on /book/confirmed");
ok(/href="\/privacy"/.test(book), "/book links the privacy page");

// ---- the API host the page calls must be in the CSP connect-src
const bk = rd("lib/booking.ts");
const apiBase = /API_BASE\s*=\s*"(https:\/\/[^"]+)"/.exec(bk)?.[1];
const layout = rd("app/layout.tsx");
// 2026-11-30: the API is mounted same-origin (https://titanos.tech/api/book), which connect-src 'self' already covers.
const sameOrigin = !!apiBase && apiBase.startsWith("https://titanos.tech/") && /connect-src 'self'/.test(layout);
ok(!!apiBase && (sameOrigin || new RegExp(`connect-src[^;\\n]*${apiBase.replace(/[.]/g, "\\.")}`).test(layout)), `CSP connect-src allows ${apiBase}`);
ok(/BookingPage/.test(rd("app/book/page.tsx")) && /\$\{API_BASE\}\/slots/.test(bk) && /\$\{API_BASE\}\/book/.test(bk) && /\$\{API_BASE\}\/cancel/.test(bk), "the page calls /slots, /book and /cancel through lib/booking.ts API_BASE");
ok(!/https:\/\/book-api/.test(["BookingPage", "BookingForm", "Confirmation", "SlotPicker"].map((n) => rd(`components/booking/${n}.tsx`)).join("")), "API_BASE is the one constant: no component hard codes the host");
ok(/0414 244 544/.test(bk) && /kyle@titanos\.tech/.test(bk), "outage fallback carries the phone and email");
ok(/"\/book":/.test(rd("lib/routes.ts")), "/book has an explicit sitemap priority");
ok(/<loc>https:\/\/titanos\.tech\/book<\/loc>/.test(rd(`${out}/sitemap.xml`)), "sitemap.xml lists /book");
ok(!/<loc>https:\/\/titanos\.tech\/book\/confirmed<\/loc>/.test(rd(`${out}/sitemap.xml`)), "sitemap.xml omits the noindex /book/confirmed");

// ---- tap targets: every control on the new pages is at least 44 px (source level; the rendered sweeps cover the rest)
const form = ["BookingPage", "BookingForm", "Confirmation", "SlotPicker"].map((n) => rd(`components/booking/${n}.tsx`)).join("");
const mins = [...form.matchAll(/minHeight:\s*(\d+)/g)].map((m) => +m[1]);
ok(mins.length >= 4 && mins.every((n) => n >= 44), `every declared minHeight is 44 or more (${mins.join(",")})`);
ok(/fontSize:\s*16\b/.test(form), "inputs use 16 px text so phones do not zoom on focus");
ok(!/transition|animation|@keyframes/.test(form), "the booking components add no motion of their own (reduced-motion safe)");

// ---- primary CTA is Book a call, Telegram stays secondary
const cb = rd("components/ContactButtons.tsx");
const iBook = cb.indexOf("href={BOOK_HREF}"), iTg = cb.indexOf("href={CONTACT.TELEGRAM_URL}");
ok(iBook > 0 && iTg > iBook, "ContactButtons: Book a call comes first");
ok(/href=\{BOOK_HREF\} variant="primary"/.test(cb) && /variant="secondary"/.test(cb.slice(iTg, iTg + 200)), "ContactButtons: Book a call is primary, Telegram is secondary");
ok(/href=\{BOOK_HREF\}/.test(rd("components/home-redesign/HomeNav.tsx")) && !/AUDIT_MESSAGE_HREF/.test(rd("components/home-redesign/HomeNav.tsx")), "Nav book CTA (mobile drawer) goes to /book; /book is also in the desktop More menu via lib/navLinks.ts");
ok(/href=\{BOOK_HREF\}/.test(rd("components/StickyMobileCta.tsx")), "sticky mobile CTA goes to /book");
const home = rd(`${out}/index.html`);
ok(/href="\/book"/.test(home) && /Book a free call with Kyle/.test(txt(home)), "homepage carries the Book a call CTA");
ok(!/Message Kyle for a free consultation and report/.test(txt(home)), "homepage no longer leads with Message Kyle");
const pages = JSON.parse(rd("scripts/export_pages.json")).pages;
ok(pages.includes("book.html") && pages.includes("book/confirmed.html"), "export manifest lists /book and /book/confirmed");
// ---- every "book a call" CTA points at /book (cta-rewire lane, 2026-11-29)
ok(!/Book%20a%20call/.test(rd("app/engineering/page.tsx")) && /href="\/book"[^>]*>\s*Book a call/.test(rd("app/engineering/page.tsx")), "/engineering Book a call CTA goes to /book, not mailto");
for (const f of ["lib/blog-seo/austender.ts", "lib/blog-seo/breach-email.ts"]) ok(/"BOOK A FREE CALL →", "\/book"\)/.test(rd(f)), `${f} BOOK A FREE CALL CTA goes to /book`);
for (const f of ["app/page.tsx", "app/audit/page.tsx", "app/ai-delivery/page.tsx", "components/home/PricingGlance.tsx", "components/home-redesign/HomeFooter.tsx", "app/privacy-care/page.tsx"]) ok(/href=\{BOOK_HREF\}|href="\/book"/.test(rd(f)), `${f} book CTA goes to /book`);
process.exit(fail);
