// Regression for the seo-fact-1 review of w51/seo-13, checked against the live ASD Essential Eight maturity model (November 2023).
import backups from "../lib/seo2/essential-eight-controls/immutable-and-offline-backups-for-ransomware.ts";
import patch from "../lib/seo2/essential-eight-controls/patching-timeframes-for-internet-facing-services.ts";
import scan from "../lib/seo2/essential-eight-controls/vulnerability-scanning-for-essential-eight.ts";
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.error("FAIL " + m); } else console.log("ok   " + m); };
const all = (e) => [...e.intro, ...e.sections.flatMap((s) => [...s.body, ...(s.bullets ?? []), ...(s.table ? s.table.rows.flat() : [])]), ...e.faqs.map((f) => f.a)].join(" ");
ok(!/break glass/i.test(all(backups)), "backups page does not invent a break glass exception (ML3: backup administrator accounts are blocked during retention)");
ok(/backup administrator accounts are also prevented/.test(all(backups)), "backups page states the ML3 backup administrator rule");
ok(!/Known Exploited Vulnerabilities/i.test(all(patch)), "patching page does not attribute a Known Exploited Vulnerabilities list to ASD");
const rows = scan.sections.find((s) => s.table).table.rows;
ok(!rows.some((r) => /Other applications and operating systems/.test(r[0])), "scan table no longer lumps operating systems with applications");
const ws = rows.find((r) => /workstations/.test(r[0]));
ok(ws && /fortnightly/.test(ws[2]) && !/higher/.test(ws[1]), "workstation operating system scans are fortnightly from level one");
const apps = rows.find((r) => r[0] === "Other applications");
ok(apps && /level two/.test(apps[1]), "other applications scan from level two");
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
