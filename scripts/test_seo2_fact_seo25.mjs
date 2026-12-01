// Regression for the seo-fact-1 review of w51/seo-25: State Records SA moved its privacy pages; the old URL returns 404.
import e from "../lib/seo2/privacy-law/south-australia-information-privacy-principles-contractors.ts";
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.error("FAIL " + m); } else console.log("ok   " + m); };
ok(!e.sources.some((s) => /archives\.sa\.gov\.au\/managing-government-records/.test(s.url)), "SA page does not cite the dead State Records URL");
ok(e.sources.some((s) => s.url === "https://archives.sa.gov.au/managing-information/privacy-in-south-australia/contracting-and-the-ippi"), "SA page cites the live State Records contracted service providers page");
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
