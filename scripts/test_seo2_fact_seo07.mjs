// Regression for the seo-fact-1 review of w51/seo-07. Spam Act 2003 (C2004A01214): infringement notices are Schedule 3 (Part 5 is
// Injunctions) and Schedule 3 has no "not an admission" provision, so the page must not say either of those wrong things.
import e from "../lib/seo2/spam-act/acma-formal-warnings-and-infringement-notices.ts";
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.error("FAIL " + m); } else console.log("ok   " + m); };
const text = [...e.intro, ...e.sections.flatMap((s) => s.body), ...e.faqs.map((f) => f.a)].join(" ");
ok(!/Part 5 of the Act sets out how ACMA may issue/.test(text), "infringement notices are not attributed to Part 5");
ok(/Schedule 3/.test(text), "infringement notices are attributed to Schedule 3");
ok(!/not an admission/i.test(text), "no unsupported 'not an admission' claim");
ok(/discharges your liability/.test(text), "payment effect stated as discharge of liability (Schedule 3 clause 7)");
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
