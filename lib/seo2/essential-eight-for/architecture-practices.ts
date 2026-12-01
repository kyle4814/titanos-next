import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "architecture-practices",
  label: "Architecture practices",
  title: "Essential Eight for Architecture Practices",
  metaDescription: "A plain guide to the ASD Essential Eight for an architecture practice: BIM and drawing files, client portals, likely expectations, threats and a checklist.",
  h1: "The Essential Eight for architecture practices",
  intro: [
    "An architecture practice can start with maturity level one across the eight strategies in the Australian Signals Directorate's (ASD) Essential Eight, and it can usually do so without new hardware. The point of level one is to stop the most common attacks, which rely on weak passwords, unpatched software and files that run code when opened.",
    "Your files are the asset: concept sketches, BIM models, drawing sets, specifications and the correspondence that proves who approved what. This page covers where those files sit, what tends to go wrong, what a client may ask of you, and the first steps. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Where an architect's data sits",
      body: [
        "A typical studio has design software on high-spec desktops, a file server or cloud drive holding live projects, a rendering machine, a project tool, mail, accounting and payroll, and a way of sharing drawings with builders, engineers and councils. Many practices also let staff work from home on a personal laptop for part of the week.",
        "That spread makes the number of logins and devices larger than the headcount suggests. Each one needs the same basic care, and the quiet ones, such as the render box and the old file server, are the ones that get forgotten.",
      ],
    },
    {
      h2: "What goes wrong",
      body: [
        "Three patterns show up often. First, a staff member signs in to a fake Microsoft 365 page and the attacker reads mail and sends convincing messages to clients. Second, someone impersonates a builder or consultant and asks for payment to a new account. Third, ransomware encrypts the project share and the practice cannot reach a drawing set before a lodgement date.",
        "ASD's Essential Eight pages explain that the strategies are chosen because they blunt these ordinary methods. Scamwatch publishes warning signs for payment redirection that are worth sharing with whoever approves invoices.",
      ],
    },
    {
      h2: "What a client, insurer or council may expect",
      body: [
        "There is no general rule setting a maturity level for a private design studio. Expectations arrive through contracts, security questionnaires from large developers or government clients, and professional indemnity or cyber insurance forms. Ask for the wording in writing and compare it with the model rather than guessing.",
        "Level one is a reasonable starting point for a small studio. A practice working on sensitive facilities, or one whose clients pass down security schedules, may be asked for level two, which adds items such as stronger multi-factor authentication and central logging.",
      ],
    },
    {
      h2: "The eight strategies in studio terms",
      body: [
        "This page uses the November 2023 edition of the maturity model, the edition shown on ASD's page when we checked. Look at the page for a newer edition before you set a target.",
      ],
      table: {
        caption: "Essential Eight strategies and what they mean in a studio",
        head: ["Strategy", "In practice"],
        rows: [
          ["Application control", "Only approved software runs on studio machines"],
          ["Patch applications", "Browsers, PDF tools and design software updated on ASD's timetable"],
          ["Configure Microsoft Office macro settings", "Macros from the internet blocked"],
          ["User application hardening", "Browsers and readers set to block risky content"],
          ["Restrict administrative privileges", "Admin rights held by few people, on separate accounts"],
          ["Patch operating systems", "Windows and macOS updated, unsupported versions replaced"],
          ["Multi-factor authentication", "Required for mail, cloud storage and remote access"],
          ["Regular backups", "Project files backed up, with a restore tested"],
        ],
      },
    },
    {
      h2: "Personal information in design files",
      body: [
        "Client contact details, site photographs showing people and staff records are personal information. Whether the Privacy Act covers your practice depends on turnover and activities, and the Office of the Australian Information Commissioner (OAIC) explains the test. If you are covered, Australian Privacy Principle 11 asks for reasonable steps to protect that information, and the notifiable data breaches scheme sets out when to tell people.",
      ],
    },
  ],
  checklistHeading: "Architecture practice Essential Eight checklist",
  checklist: [
    "Map every place drawings and models are stored, including laptops, external drives, the render machine and cloud folders.",
    "Enable multi-factor authentication on email, cloud storage, the project platform and any remote desktop or VPN.",
    "Retire shared logins so every person, including students and contractors, has their own account.",
    "Put administrator rights on a separate account held by one or two people.",
    "Turn on automatic updates for operating systems and browsers, then list design tools that need manual updates and who owns each.",
    "Block macros from the internet and set PDF readers and browsers to the hardened options in ASD guidance.",
    "Use application control on reception and admin machines first, then extend to the design desktops.",
    "Back up the project share daily, keep an offline copy and restore one live drawing set each quarter.",
    "Agree a rule that any change to bank details is confirmed by phone on a known number.",
    "Write down your level for each strategy, the model edition used and the next review date.",
  ],
  faqs: [
    {
      q: "Do small architecture studios need the Essential Eight?",
      a: "No law requires it for most private studios, but it is a sound baseline and clients or insurers may ask about it.",
    },
    {
      q: "Will this slow down our design software?",
      a: "Level one controls are mostly about accounts, updates and backups, so day to day design work is usually unaffected. Test application control on one machine first.",
    },
    {
      q: "Is a cloud drive enough for backups?",
      a: "Not on its own. Sync can copy a deletion or encrypted file, so keep a separate backup that ordinary accounts cannot change.",
    },
    {
      q: "Where do we start if we have nothing in place?",
      a: "Multi-factor authentication on email and cloud storage, then backups, then updates. Those three remove a large share of everyday risk.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/essential-eight/for/builders-and-construction", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
