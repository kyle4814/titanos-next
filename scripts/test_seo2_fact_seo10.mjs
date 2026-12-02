// Regression for the seo-fact-1 review of w51/seo-10.
//  1. The lane shipped copy that the seo2 gate rejects ("guarantee", "limited time") and a page under 700 words.
//  2. The ransomware page published "we could not verify" instead of the law. Verified against the Cyber Security Act 2024 s 27
//     (72 hours, 60 penalty units) and the Cyber Security (Ransomware Payment Reporting) Rules 2025 s 6 ($3 million).
//  3. Three cited cyber.gov.au URLs returned 404.
//  4. The Notifiable Data Breaches scheme binds APP entities only (Privacy Act s 26WE); the pages must say so.
import fs from "node:fs";
import path from "node:path";
const dir = path.resolve(import.meta.dirname, "../lib/seo2/breach-scenarios");
const slugs = ["business-email-compromise-invoice-redirect-breach", "compromised-microsoft-365-account-inbox-rules", "credential-stuffing-cloud-account-breach", "payroll-or-employee-records-breach", "printed-records-lost-or-left-in-public", "ransomware-attack-recovery-timeline", "usb-or-external-drive-lost-with-client-data", "website-hacked-customer-data-exposed"];
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.error("FAIL " + m); } else console.log("ok   " + m); };
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const wc = (e) => { let n = 0; for (const p of e.intro) n += words(p); for (const s of e.sections) { n += words(s.h2); for (const p of s.body) n += words(p); for (const b of s.bullets ?? []) n += words(b); if (s.table) for (const r of [s.table.head, ...s.table.rows]) for (const c of r) n += words(c); } for (const c of e.checklist) n += words(c); for (const f of e.faqs) n += words(f.q) + words(f.a); return n; };
const txt = (e) => [e.title, e.metaDescription, ...e.intro, ...e.sections.flatMap((s) => [s.h2, ...s.body, ...(s.bullets ?? []), ...(s.table ? s.table.rows.flat() : [])]), ...e.checklist, ...e.faqs.flatMap((f) => [f.q, f.a])].join(" ");
const GUAR = /\b(guarantee[sd]?|100% (safe|secure|compliant)|fully compliant in)\b/i;
const FEAR = /\b(act now|limited time|last chance|don't wait|before it's too late|devastat\w*|catastroph\w*)\b/i;
const DEAD = ["https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security", "https://www.cyber.gov.au/threats/types-threats/business-email-compromise", "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/multi-factor-authentication"];
for (const s of slugs) {
  const e = (await import(path.join(dir, s + ".ts"))).default;
  const t = txt(e);
  ok(!GUAR.test(t) && !FEAR.test(t), `${s} has no guarantee or fear wording`);
  ok(wc(e) >= 700 && wc(e) <= 1200, `${s} word count ${wc(e)} within 700 to 1200`);
  ok(e.sources.every((x) => !DEAD.includes(x.url)), `${s} cites no known-404 cyber.gov.au URL`);
  ok(/APP entit/.test(t) && /AU\$3 million/.test(t), `${s} says the notification scheme binds APP entities (AU$3 million line)`);
}
const r = (await import(path.join(dir, "ransomware-attack-recovery-timeline.ts"))).default;
const rt = txt(r);
ok(!/could not verify/i.test(rt), "ransomware page does not publish an unverified-law disclaimer");
ok(/72 hours/.test(rt) && /AU\$3 million/.test(rt) && /60 penalty units/.test(rt), "ransomware page states 72 hours, AU$3 million and 60 penalty units");
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
