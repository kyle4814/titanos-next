import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "backup-vs-disaster-recovery-for-small-business",
  label: "Backup or disaster recovery",
  title: "Backup vs Disaster Recovery for a Small Business",
  metaDescription: "A backup is a copy of your data, disaster recovery is the plan and tools to run again. Compare them using recovery time and recovery point objectives.",
  h1: "Backup or disaster recovery: recovery time and recovery point explained",
  intro: [
    "A backup is a copy of your data that you can restore. Disaster recovery is the wider plan for getting the business running again, including systems, people and order of work. You need the first to have the second, but a backup alone does not tell you how long you will be down.",
    "Two measures separate them. The recovery point objective is how much recent data you can afford to lose. The recovery time objective is how long you can afford to be offline. This page explains both, compares the options, and gives a pick by business type. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The two numbers that matter",
      body: [
        "Recovery point objective, or RPO, is measured backwards from the incident. If you back up each night, you could lose up to a day of work. If a day of invoices or bookings is too much to re-enter, your RPO needs to be shorter and your backups more frequent.",
        "Recovery time objective, or RTO, is measured forwards. It is the time from the incident to the point the business is working again. A backup file on a drive tells you nothing about this until you have practised a restore, and a restore of a large data set or a rebuild of servers can take far longer than people expect.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Both belong in a plan. They answer different questions."],
      table: {
        caption: "Backup compared with disaster recovery for a small business",
        head: ["Question", "Backup", "Disaster recovery"],
        rows: [
          ["What it is", "Copies of files, databases and settings.", "A documented plan, with the systems and people to restore service."],
          ["Answers", "Can I get my data back, and from when?", "How long until we can work, and in what order?"],
          ["Measured by", "Recovery point, the age of the newest good copy.", "Recovery time, the delay before service returns."],
          ["Covers", "Data loss from deletion, ransomware or hardware failure.", "Loss of premises, systems, internet or key suppliers."],
          ["Effort", "Set up, monitor and test restores.", "Document, assign roles, set priorities and rehearse."],
          ["Common failure", "A backup that was never restored in a test.", "A plan no one has read or practised."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "ASD's Essential Eight includes regular backups as a strategy, and the maturity model expects backups of important data, software and configuration settings to be taken, stored disconnected and retained, with restoration tested when the organisation is set up and whenever its infrastructure changes. Disconnected storage is a ransomware rule: a backup that stays attached to the network can be encrypted alongside the originals.",
        "Disaster recovery comes from the response side. ASD's small business guidance recommends an incident response plan that is written down and tested. It names who decides, who calls the insurer and the provider, and which systems return first. Without a plan, a good backup still sits idle while people argue about where to start.",
        "The Privacy Act links both to reasonable steps. APP 11 covers protecting personal information from loss as well as misuse. Losing the only copy of client records is a loss under that wording, even if nobody else sees them.",
      ],
    },
    {
      h2: "A pick by business type",
      body: ["Match the recovery point and time to what a day of downtime costs you."],
      bullets: [
        "A sole trader with files in a cloud service: a tested backup of that service, and a one page recovery note.",
        "A clinic or office with a practice system: frequent backups, offline or immutable copies, and a plan for working on paper for a day.",
        "An online store taking orders around the clock: a short RPO, a plan for the site and payment provider, and a clear order of restore.",
        "A professional firm with large client files: backups that keep older versions, so you can go back before an infection.",
        "A business that depends on one supplier or system: ask the supplier for its own recovery commitments in writing.",
      ],
    },
  ],
  checklistHeading: "How to set recovery targets and test them",
  checklist: [
    "List the systems and data the business cannot run without, in order of importance.",
    "For each, decide how much data you can afford to lose, as a number of hours.",
    "For each, decide how long you can be down before the damage becomes serious.",
    "Set backup frequency to match the first number.",
    "Keep at least one copy disconnected from the network and keep several versions.",
    "Restore a real file and a whole system from backup, and time it.",
    "Compare the time with your target and adjust the plan or the tools.",
    "Write a one to two page recovery plan with names, phone numbers and the restore order.",
    "Store the plan where you can reach it with email and the network down.",
    "Rehearse once a year and after major changes to your systems.",
  ],
  faqs: [
    {
      q: "Is cloud sync a backup?",
      a: "Not on its own. Sync copies changes, including deletions and encrypted files. A backup keeps earlier versions so you can go back to a point before the problem.",
    },
    {
      q: "How often should I back up?",
      a: "As often as your recovery point objective demands. If losing a day of work is unacceptable, back up more than once a day.",
    },
    {
      q: "Do I need a disaster recovery plan if I am small?",
      a: "A short one helps. It can be a page that lists what comes back first, who does what and how to contact suppliers.",
    },
    {
      q: "What do the Essential Eight say about backups?",
      a: "ASD expects important data to be backed up, stored disconnected and restore tested. See our page on [regular backups](/essential-eight/controls/regular-backups-essential-eight).",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Implement and test cyber security incident response plans", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/implement-and-test-cyber-security-incident-response-plans" },
    { label: "ASD: Ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "OAIC: APP 11 Security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/essential-eight/controls/regular-backups-essential-eight", "/cyber-insurance/backups-requirement-for-cyber-insurance", "/cyber-insurance/incident-response-plan-requirement", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
