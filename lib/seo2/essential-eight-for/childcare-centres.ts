import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "childcare-centres",
  label: "Childcare centres",
  title: "Essential Eight for Childcare Centres",
  metaDescription: "What the ASD Essential Eight means for a childcare centre: enrolment and parent apps, photos, staff records, likely expectations and a numbered checklist.",
  h1: "The Essential Eight for childcare centres",
  intro: [
    "A childcare centre should aim for maturity level one on every strategy in the Essential Eight and treat the records of children and families as the thing to protect first. The Essential Eight is the Australian Signals Directorate's (ASD) list of eight mitigation strategies, and level one is designed to stop the attacks that rely on stolen passwords and unpatched software.",
    "Centres hold more sensitive detail than many owners realise: enrolment forms, custody notes, allergy and medical plans, immunisation details, photos and payment information. This page covers the systems you run, what goes wrong and the first steps. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The systems behind a centre",
      body: [
        "Most centres use a childcare management system for enrolments, attendance, fees and subsidy claims, plus a parent app for messages and daily photos. Behind that sit staff rosters and payroll, email, a shared drive, tablets used in rooms, a front office computer and sometimes security cameras connected to the network.",
        "Room tablets deserve attention. They are shared, often logged in all day and used by casual educators, so a single stolen password or unlocked device exposes a lot.",
      ],
    },
    {
      h2: "Why the data is sensitive",
      body: [
        "A family record can combine a child's name and birth date, parents' contact and payment details, court or custody information and medical plans. That is the kind of detail that makes a breach harmful and a scam convincing. An attacker who has a fee statement and a child's name can write a believable message to a parent.",
        "Common incidents are phished staff mailboxes, a parent app login reused from another breach, and ransomware on the office computer. Scamwatch lists warning signs for these scams that are useful for staff training.",
      ],
    },
    {
      h2: "Duties and expectations",
      body: [
        "Whether the Privacy Act applies depends on your size and activities. Many providers fall under it, and the Office of the Australian Information Commissioner (OAIC) explains the small business test. If it applies, Australian Privacy Principle 11 asks for reasonable steps to protect personal information, and the notifiable data breaches scheme applies when serious harm is likely. State or territory rules and licensing conditions may also touch record keeping, so check them for your site.",
        "No general rule sets an Essential Eight level for centres. A funder, a corporate group owner or an insurer may. We cannot say what any of them requires, so ask for it in writing and map it to the model.",
      ],
    },
    {
      h2: "Applying level one in a centre",
      body: [
        "This page follows the November 2023 edition of the maturity model, which was the edition on ASD's page when we checked. Look for a newer one before you set a target.",
      ],
      bullets: [
        "**Accounts.** One login per educator and director, with leavers and casuals removed promptly. No shared room logins for the management system.",
        "**Room tablets.** Short screen lock, a standard account without administrator rights, updates switched on and a way to wipe a lost device.",
        "**Photos.** Store them in the approved system only, not in personal phone galleries, and delete them under your retention rules.",
        "**Multi-factor authentication.** Required for director and office accounts, email and the management system where offered.",
        "**Backups.** Back up enrolment and attendance records and keep a copy that cannot be changed by a normal account.",
      ],
    },
    {
      h2: "Training that supports the controls",
      body: [
        "Controls only work if staff know what a suspicious message looks like. A ten minute briefing at induction and each year, covering fake fee notices and requests to change bank details, supports every strategy above.",
      ],
    },
  ],
  checklistHeading: "Childcare centre Essential Eight checklist",
  checklist: [
    "List the systems that hold family data: management system, parent app, email, drive, tablets, office computer and cameras.",
    "Turn on multi-factor authentication for director, office and email accounts, and for the management system where it is available.",
    "Give every educator a named account and remove staff and casuals the day they leave.",
    "Set room tablets to lock quickly, use standard accounts and receive automatic updates.",
    "Keep administrator rights for the director or IT provider on a separate account that never reads email.",
    "Replace unsupported operating systems and record any device that cannot be updated, with a review date.",
    "Block macros from internet files and limit which programs can be installed on the office computer.",
    "Back up family records daily, keep an offline copy and restore a sample each quarter.",
    "Brief staff at induction and yearly on fake fee notices and bank detail changes, and name who to tell.",
    "Record your level on each strategy, the model edition used and the next review date.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight required for childcare centres?",
      a: "Not by a general law. A funder, group owner or insurer may ask for it, so ask for the exact requirement.",
    },
    {
      q: "Does the Privacy Act apply to a small centre?",
      a: "It can. The small business exemption has limits, so use the OAIC test, and protect family records either way.",
    },
    {
      q: "Are parent apps our responsibility?",
      a: "You choose and configure them, so you stay responsible for who has access. Ask the vendor how they handle multi-factor authentication and breach notice.",
    },
    {
      q: "What should we do if a tablet goes missing?",
      a: "Lock or wipe it, change passwords for accounts used on it and assess whether personal information was exposed.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-act/for/childcare-centres", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
