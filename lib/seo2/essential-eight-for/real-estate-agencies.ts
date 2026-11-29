import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "real-estate-agencies",
  label: "Real estate agencies",
  title: "Essential Eight for Real Estate Agencies",
  metaDescription: "A practical Essential Eight maturity level one plan for sales and property management agencies, covering tenant data, trust payments and AUSTRAC.",
  h1: "The Essential Eight for real estate agencies and property managers",
  intro: [
    "A real estate agency should start with Essential Eight maturity level one, and the first three jobs are multi-factor authentication, separate administrator accounts and tested backups. Those three address the way most agencies actually lose money or data: a stolen login, a shared password and a rent roll nobody can restore.",
    "Agencies hold rental applications, trust money and settlement instructions, run on a mix of office computers and phones, and now fall inside AUSTRAC's regime. This page sets out what level one means for that mix.",
  ],
  sections: [
    {
      h2: "The data an agency collects",
      body: [
        "A rental application can include a driver licence or passport, payslips, bank statements, employer and referee details and sometimes details about household members and children. Owners add bank accounts, ownership documents and sometimes a power of attorney. A sales campaign adds vendor identity documents and buyer finance details.",
        "None of this is unusual in itself. What matters is volume and spread: the same applicant's documents may sit in the property management system, a shared inbox, a mobile phone camera roll and a download folder on a front-office computer.",
      ],
    },
    {
      h2: "How an agency typically gets caught",
      body: [
        "Three patterns recur in agency work. The first is an attacker with access to a mailbox who sends a believable change of bank details to a tenant, owner or buyer's conveyancer. The second is a shared login for the property management system that was handed to a departing employee and never changed. The third is an out of date front-desk computer used by casual staff, with no separation between that machine and the trust ledger.",
        "ASD's level one text addresses each pattern: multi-factor authentication stops a stolen password working alone, dedicated administrator accounts limit what a hijacked everyday account can do, and patching removes the known weaknesses an opportunistic attacker scans for.",
      ],
    },
    {
      h2: "Level one in agency terms",
      body: [
        "The maturity model sets requirements for workstations, servers, online services and network devices. It does not set rules for mobile phones, so agents who work from a phone need written rules of your own that follow the same ideas.",
      ],
      table: {
        caption: "Level one requirements and the agency task each one becomes",
        head: ["Strategy", "Agency task"],
        rows: [
          ["Multi-factor authentication", "Property management software, email, accounting and trust systems, portals and remote access"],
          ["Restrict administrative privileges", "A principal or office manager uses a separate administrator login, not a daily one"],
          ["Patch applications and operating systems", "Front desk, back office and office router updated on a schedule; critical fixes to internet-facing systems within 48 hours"],
          ["Application control", "Shared front-office machines run only an approved list of programs"],
          ["Regular backups", "Rent roll, ledgers, contracts and inspection reports backed up and restored on a trial basis"],
          ["Macros and application hardening", "Macros blocked in files from the internet; browsers kept to the vendor's settings"],
        ],
      },
    },
    {
      h2: "AUSTRAC and the agency",
      body: [
        "AUSTRAC lists real estate professionals among the businesses it regulates from 1 July 2026 for certain designated services, and it publishes a program starter kit and a guide aimed at agents. An agency in scope must be able to show it verified who it dealt with, so identity records are no longer incidental paperwork. They are compliance evidence, and they need to be stored with the same care as trust records.",
        "Read AUSTRAC's real estate guidance to confirm which of your services are designated. That decision is separate from the Privacy Act.",
      ],
    },
    {
      h2: "Privacy Act position",
      body: [
        "Section 6D of the Privacy Act 1988 exempts a small business operator with annual turnover of AU$3 million or less, unless a listed exception applies. One exception is a business that discloses personal information about another individual for a benefit, service or advantage, without consent or legal authority. An agency that sends tenant details to a third party without the person's consent or a legal basis should take advice before relying on the exemption.",
        "Where the Act applies, APP 11 requires reasonable steps to protect personal information and to destroy or de-identify it when no longer needed, unless a law requires you to keep it. State and territory fair trading regulators set record-keeping periods for agents, so confirm yours with the regulator in your state, such as [NSW Fair Trading](https://www.fairtrading.nsw.gov.au/) or [Consumer Affairs Victoria](https://www.consumer.vic.gov.au/).",
      ],
    },
  ],
  checklistHeading: "Real estate agency Essential Eight checklist",
  checklist: [
    "List every system that touches tenant, owner, vendor and buyer information, including phones and shared inboxes.",
    "Turn on multi-factor authentication for property management software, email and any system that moves trust money.",
    "Give every agent and property manager a personal login, and remove people from every system on their last day.",
    "Keep administrator rights with one or two named people who use a separate account for that work only.",
    "Set automatic updates on office computers, the router and browsers, and replace anything that no longer receives them.",
    "Restrict front-office computers to approved programs and stop macros in files that arrive from the internet.",
    "Back up the rent roll, ledgers and contracts, keep a copy that staff cannot delete and restore a test file each quarter.",
    "Adopt a phone verification rule for every change of bank account, using a number already on file.",
    "Decide how long you keep applications from unsuccessful applicants, and delete them on schedule.",
    "Work through AUSTRAC's real estate guidance, record whether you provide a designated service and note your decision.",
  ],
  faqs: [
    {
      q: "Does an agency need to meet the Essential Eight?",
      a: "There is no general legal requirement. It is a published baseline, useful as evidence that you took reasonable steps, and an insurer, franchisor or client may ask about it.",
    },
    {
      q: "Are rental applications covered by the Privacy Act?",
      a: "They are personal information, and the Act applies if your agency is an APP entity. Check section 6D, because the small business exemption does not cover every agency.",
    },
    {
      q: "What should we do if a tenant's details are exposed?",
      a: "Contain the exposure, then assess whether it is an eligible data breach. If serious harm is likely, the entity must notify the OAIC and affected people. The assessment must be completed within 30 days.",
    },
    {
      q: "Do agents' personal phones fall inside the model?",
      a: "The level one text does not set rules for phones, so write your own: a screen lock, a password manager, updates switched on and no client documents saved to personal photo libraries.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "AUSTRAC: AML/CTF reforms", url: "https://www.austrac.gov.au/amlctf-reform/about-reforms" },
    { label: "Privacy Act 1988, section 6D and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "NSW Fair Trading", url: "https://www.fairtrading.nsw.gov.au/" },
    { label: "Consumer Affairs Victoria", url: "https://www.consumer.vic.gov.au/" },
  ],
  related: ["/industries/real-estate", "/guides/essential-eight-small-business", "/essential-eight/for/law-firms", "/offers/privacy-essential-eight-pack", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
