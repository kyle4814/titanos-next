import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";
const GUIDE = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide";
const FAQ = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-faq";

const entry: Seo2Entry = {
  slug: "maturity-level-one-checklist",
  label: "Maturity level one checklist",
  title: "Essential Eight Maturity Level One Checklist, Control by Control",
  metaDescription: "A control-by-control checklist for Essential Eight maturity level one: patch timeframes, MFA, admin accounts, application control, macros, hardening, backups.",
  h1: "Essential Eight maturity level one: the checklist for a small business",
  intro: [
    "Maturity level one is the entry level of the Essential Eight, and ASD's FAQ says it may be suitable for small to medium enterprises. It is aimed at attackers who use widely available tools: a public exploit for an unpatched service, or a stolen, reused or guessed password. To claim level one you need all eight mitigation strategies in place, because the assessment guide treats the Essential Eight as a package.",
    "This checklist turns the level one requirements in ASD's maturity model into things you can see and show. It is the baseline page for the family, so read it before [moving from level one to level two](/essential-eight/controls/moving-from-maturity-level-one-to-two), and compare it with the [self-assessment template](/templates/essential-eight-self-assessment-checklist).",
  ],
  sections: [
    {
      h2: "The eight controls at level one",
      body: [
        "The table below states each control in the model's own terms and the proof a small business can produce for it. Timeframes are the ones in the model; check the version date on ASD's page, because the model is updated from time to time.",
      ],
      table: {
        caption: "Maturity level one requirements and the evidence that supports them, summarised from the ASD model",
        head: ["Control", "What level one asks", "What you can show"],
        rows: [
          ["Patch applications", "Critical fixes for online services within 48 hours, other fixes within two weeks; office suites, browsers, email clients, PDF software and security products within two weeks; unsupported versions removed", "Scan reports and an update log with dates"],
          ["Patch operating systems", "Internet-facing servers and network devices within 48 hours for critical fixes and two weeks otherwise; workstations and internal servers within one month; unsupported systems replaced", "Device list with operating system versions and last update dates"],
          ["Multi-factor authentication", "MFA on online services holding sensitive data, including third-party services and customer-facing ones", "A register of services, users and the method used"],
          ["Restrict administrative privileges", "Privileged access validated when requested; dedicated admin accounts; admin accounts blocked from email and web browsing; separate admin and everyday environments", "List of admin accounts and the approvals behind them"],
          ["Application control", "Enforced on workstations, covering user profiles and temporary folders, limited to an approved set", "Policy export and a blocked-launch test"],
          ["Restrict Microsoft Office macros", "Disabled for users without a business need; blocked from the internet; antivirus scanning on; settings locked", "Policy screenshots and a test file"],
          ["User application hardening", "Internet Explorer 11 off; no Java or web adverts in browsers; browser settings locked", "Browser policy export"],
          ["Regular backups", "Backups taken, synchronised, secure and tested; ordinary users cannot reach others' backups or alter any", "A restore test record and access test"],
        ],
      },
    },
    {
      h2: "The scanning requirements people miss",
      body: [
        "Patching at level one is not only about applying updates. The model also asks for an automated method of asset discovery at least fortnightly, and a vulnerability scanner with a current vulnerability database. The scanner must run at least daily against online services, weekly against office suites, browsers, email clients, PDF software and security products, and fortnightly against operating systems of workstations and internal servers.",
        "A small business without its own scanner can meet this through a managed service or the scanning built into an endpoint product, as long as the reports show dates, scope and the update time of the vulnerability database. ASD's guide suggests the database be refreshed within 24 hours of the scan.",
      ],
    },
    {
      h2: "How the level is claimed",
      body: [
        "For each control the assessment guide uses standardised outcomes, among them effective, alternate control, ineffective and no visibility. To claim a mitigation strategy, every control under it must be effective or an accepted alternate control. One ineffective control means the level cannot be claimed, and risk acceptance cannot stand in for an entire strategy.",
        "That rule is why partial effort is hard to read from the outside. Seven strong controls and one missing control is maturity level zero by ASD's definition, which exists to record that level one is not met. Treat the eighth control as the priority rather than polishing the other seven.",
      ],
    },
    {
      h2: "A sensible order for a small team",
      body: [
        "Start with the changes that cost the least. Turn on multi-factor authentication everywhere it is missing, lock down Office macro settings, and set browser policies, because those are policy switches rather than projects. Next, separate administrator accounts from everyday ones and confirm who really needs privileged access.",
        "Then move to the work that needs scheduling: patching cadence and scanning, application control, and the backup access and restore test. Application control is usually the slowest, so pilot it on a handful of machines in audit mode before enforcing it.",
        "ASD's FAQ also says organisations may choose to implement some higher-level requirements early when it saves rework, and that nobody is penalised for exceeding the level assessed. If you are buying new security keys, there is little reason to buy codes you will replace at the next level.",
      ],
    },
  ],
  checklistHeading: "Maturity level one in eight steps",
  checklist: [
    "Inventory every workstation, server, network device and online service, and agree who owns each.",
    "Set automatic updates and a scanning schedule that meets the daily, weekly and fortnightly rhythms in the model, and keep the reports.",
    "Enable multi-factor authentication on email, accounting, banking, website admin, domain registrar and any service holding client data.",
    "Give each administrator a separate privileged account that cannot browse the web or read email, and record who approved it.",
    "Deploy application control on workstations in audit mode, then enforce it for user profiles and temporary folders.",
    "Disable Office macros for staff without a business reason, block macros from the internet and stop users changing the settings.",
    "Lock browser settings, switch off Java and web adverts handling, and remove Internet Explorer 11.",
    "Prove backups: test that ordinary accounts cannot alter them, then complete one restore and write it up.",
    "Collect the evidence for each control in one folder with dates.",
    "Rehearse the assessment by asking someone outside the IT role to sample five machines against this list.",
  ],
  faqs: [
    { q: "Is maturity level one enough for a small business?", a: "ASD's FAQ says level one may be suitable for small to medium enterprises, while level two may suit large enterprises. The right target depends on how attractive your data is to attackers and how badly you would be hurt by losing it, so a business holding health or financial records may reasonably aim higher." },
    { q: "Can we implement level two for some controls and level one for others?", a: "ASD says organisations should progressively implement each level, but may adopt individual higher-level requirements early when that is more efficient. A claim of a given level still needs every control at that level to be effective." },
    { q: "What is maturity level zero?", a: "Level zero records that the requirements of level one are not met, in whole or in part. It is not a score to avoid discussing; it is the honest starting point for many businesses and tells you where the weaknesses are." },
    { q: "Does level one apply to staff laptops and phones?", a: "The model refers to workstations, servers and network devices, and ASD's FAQ says the Essential Eight was designed for internet-connected networks rather than enterprise mobility. Laptops count as workstations in the assessment guide, so include them in your inventory." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, Appendix A maturity level one", url: MODEL },
    { label: "ASD Essential Eight assessment process guide", url: GUIDE },
    { label: "ASD Essential Eight maturity model FAQ", url: FAQ },
  ],
  related: ["/essential-eight/controls", "/templates/essential-eight-self-assessment-checklist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
