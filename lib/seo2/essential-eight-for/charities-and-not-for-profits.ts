import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "charities-and-not-for-profits",
  label: "Charities and not-for-profits",
  title: "Essential Eight for Charities and Not-for-Profits",
  metaDescription: "Essential Eight guidance for charities and not-for-profits: donor records, volunteers, grant expectations, shared devices, threats and a numbered checklist.",
  h1: "The Essential Eight for charities and not-for-profits",
  intro: [
    "A charity or not-for-profit can reach maturity level one of the Essential Eight with modest spending, and it should begin with accounts, updates and backups. The Essential Eight is the Australian Signals Directorate's (ASD) list of eight mitigation strategies, and level one blocks the common attacks that rely on stolen passwords, unpatched software and unsafe attachments.",
    "Your risk comes from trust. Donors, clients and funders give you information because they believe you will protect it, and attackers know that volunteers, part-time staff and borrowed laptops are often less protected than a commercial office. This page covers what you run, what goes wrong and the first steps. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Systems typical of the sector",
      body: [
        "Most organisations run a donor or member database, an online donation page, an email platform for appeals, a case management or client records system, accounting software and a mix of staff and volunteer devices. Many rely on free or discounted cloud accounts and on volunteers who set things up years ago and have since moved on.",
        "The governance question is simple: who owns each account? If the answer is a former volunteer's personal email, that account is the first thing to fix.",
      ],
    },
    {
      h2: "Threats that target the sector",
      body: [
        "Typical problems include a phished mailbox used to ask supporters for money, a fake request to change the bank account on a grant payment, a compromised donation page, and ransomware on the shared drive that holds client files. Charities are also impersonated, with scammers copying an appeal to collect donations.",
        "Scamwatch publishes warning signs for impersonation and payment redirection scams, and they are worth sharing with the treasurer and the volunteer coordinator.",
      ],
    },
    {
      h2: "What funders and insurers may expect",
      body: [
        "No general law sets an Essential Eight level for charities. Expectations come from funding agreements, government grant conditions, a corporate partner's supplier checklist or an insurance proposal form. Where a grant is from a Commonwealth agency, security obligations can be passed down through the agreement. Ask for the exact clause and map it to the maturity model rather than assuming a level.",
        "Level one is a defensible baseline. Organisations that hold sensitive client information, such as family violence or health support services, have a stronger case for level two, and should record that reasoning.",
      ],
    },
    {
      h2: "Privacy duties in brief",
      body: [
        "Whether the Privacy Act applies turns on turnover and activities, and the Office of the Australian Information Commissioner (OAIC) sets out the small business test. Many not-for-profits are covered or choose to act as if they are. If it applies, Australian Privacy Principle 11 requires reasonable steps to protect personal information, and the notifiable data breaches scheme sets the duty to notify when serious harm is likely.",
      ],
    },
    {
      h2: "Level one with volunteers and shared devices",
      body: [
        "This page reads the November 2023 edition of the maturity model, the edition on ASD's page when we checked. Look for a newer edition first.",
      ],
      bullets: [
        "**Accounts.** Give volunteers their own organisation login with the least access they need, and close it when they finish.",
        "**Personal devices.** If volunteers use their own laptops, require a screen lock, updates and no local copies of client files.",
        "**Multi-factor authentication.** Turn it on for email, the donor database, the donation platform and accounting software first.",
        "**Backups.** Back up the donor and client records, not just the accounting file, and keep one copy out of reach of ordinary logins.",
        "**Administrator access.** Two named people hold it, never a shared password in a spreadsheet.",
      ],
    },
  ],
  checklistHeading: "Charity and not-for-profit Essential Eight checklist",
  checklist: [
    "Write down every online account the organisation owns and name an owner and a backup owner for each.",
    "Move accounts held on personal email addresses to organisation addresses and remove people who have left.",
    "Turn on multi-factor authentication for email, the donor or member database, the donation platform and accounting software.",
    "Give each staff member and volunteer their own login with the least access they need.",
    "Limit administrator access to two named people, using separate admin accounts.",
    "Switch on automatic updates for every organisation device and ask volunteers using their own devices to do the same.",
    "Replace operating systems that are no longer supported, or remove those machines from client data.",
    "Block macros from internet files and restrict which software staff can install.",
    "Back up donor, client and finance records, keep an offline copy and restore a test file each quarter.",
    "Record your level on each strategy, the model edition used and the next review date, and tell your board.",
  ],
  faqs: [
    {
      q: "Do charities have to follow the Essential Eight?",
      a: "Not under a general law. A funder or insurer may ask for it, so check the agreement or form.",
    },
    {
      q: "Does the Privacy Act cover small charities?",
      a: "It can. Use the OAIC small business test, and protect donor and client information either way.",
    },
    {
      q: "We rely on volunteers. Does that change the controls?",
      a: "The controls are the same, but access should be limited and removed promptly, and personal devices need clear rules.",
    },
    {
      q: "What is the cheapest first step?",
      a: "Turn on multi-factor authentication for email and the donor database, then check that you can restore a backup.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-act/for/charities-and-not-for-profits", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
