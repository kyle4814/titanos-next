import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "backups-requirement-for-cyber-insurance",
  label: "Backups requirement",
  title: "Cyber Insurance Backup Requirements: What Insurers Mean",
  metaDescription: "Cyber insurance forms ask about offline or immutable backups and tested restores. What each term means, what ASD expects and how to answer truthfully.",
  h1: "Backups and cyber insurance: offline, immutable and tested",
  intro: [
    "A cyber insurance proposal form usually asks three things about backups: whether you have them, whether at least one copy is kept where ransomware cannot reach it, and whether you have actually restored from them. A truthful yes needs all three. A backup that exists but has never been restored is a hope, and an insurer reading your claim after a ransomware attack will treat it that way.",
    "This page explains the vocabulary on the form, what the Australian Signals Directorate (ASD) expects of a backup in its Essential Eight maturity model, and how to write down the evidence before you answer. General information, not insurance or legal advice. Your policy wording decides what counts.",
  ],
  sections: [
    {
      h2: "What the backup question is really testing",
      body: [
        "Ransomware crews know that a business with a working backup will not pay. So the attack often starts with finding and deleting or encrypting the backups, using the same stolen administrator login that gave them access to everything else. ASD says as much in its maturity model, noting that malicious actors may destroy data, including backups, when they hold an account with special privileges.",
        "The insurer's question is therefore a proxy for one thing: after an attack, can you restore without paying and without a long outage? Business interruption and extortion are the largest costs in a ransomware claim, and a clean restore removes most of both. That is why backup answers can affect both whether you are offered cover and the price.",
      ],
    },
    {
      h2: "Offline, offsite, immutable: the words on the form",
      body: [
        "Forms use these terms loosely, so ask your broker how your insurer defines them. The usual meanings are below.",
      ],
      table: {
        caption: "Common backup terms and what a form usually means by them",
        head: ["Term", "Usual meaning", "Example"],
        rows: [
          ["Offsite", "A copy held somewhere other than the office or the production server, so a fire, flood or theft does not take both.", "A cloud backup service, or a drive kept at another location."],
          ["Offline or air-gapped", "A copy not reachable from your network during normal operation, so malware on your network cannot touch it.", "A rotated external drive that is unplugged after the job runs."],
          ["Immutable", "A copy that nobody, including an administrator, can change or delete until a set retention period ends.", "Cloud storage with object lock or write-once retention switched on."],
          ["Tested restore", "A recorded exercise in which you recovered real data or a real system from the backup.", "Restoring last night's accounting file to a spare computer and opening it."],
        ],
      },
    },
    {
      h2: "What ASD expects of a backup",
      body: [
        "ASD's Essential Eight maturity model has a Regular backups control. At the first maturity level it asks that backups of data, applications and settings are performed and retained in line with business criticality, synchronised so you can restore to a common point in time, and kept in a secure and resilient manner. It asks that restoration is tested as part of disaster recovery exercises, that unprivileged accounts cannot access backups belonging to other accounts, and that unprivileged accounts cannot modify or delete backups.",
        "Higher maturity levels tighten these ideas. Privileged accounts, other than backup administrators, are also blocked from changing or deleting backups, and at the top level even backup administrator accounts cannot modify or delete backups during their retention period. That last requirement is the same idea as an immutable copy, described in ASD's own terms.",
      ],
    },
    {
      h2: "The gaps small businesses most often have",
      body: [
        "The first gap is scope. The ASD small business handbook tells owners to think about every place important information lives, including email and cloud accounts, and to ask who manages the backups, where they are stored, how long they are kept and how often they are tested. A file server backup that leaves out the cloud accounting package or the mailboxes answers only part of the question.",
        "The second gap is the connected backup. A network drive that stays plugged in and mapped on every computer is reachable by ransomware running under a normal staff login. The third is the untested restore, found when the job has been failing silently for months.",
      ],
      bullets: [
        "Cloud services such as Microsoft 365 and Google Workspace keep your data available, but check what the provider retains and for how long; many businesses add a separate backup of mailboxes and files.",
        "Point of sale, booking and practice management systems are often hosted by a supplier. Ask the supplier in writing how they back up and how fast they can restore.",
      ],
    },
    {
      h2: "How to answer the form",
      body: [
        "Answer each part separately. If you have a nightly cloud backup that nobody has restored from, the honest answer to the tested restore question is no, even though the backup question is yes. The duty to disclose in section 21 of the Insurance Contracts Act 1984 covers matters you know, or that a reasonable person in your position would be expected to know, are relevant to the insurer's decision.",
        "A no with a date is far better than a rounded-up yes. Run a restore this week, write down the result and answer from fact. If the restore fails, you have found the problem for the price of an afternoon instead of during an attack.",
      ],
    },
  ],
  checklistHeading: "Get your backups to a truthful yes",
  checklist: [
    "List every system holding important data: files, accounting, email, customer records, hosted software.",
    "Write down for each one what is backed up, how often, where it is stored, who manages it and how long copies are kept.",
    "Keep at least one copy that ordinary logins cannot reach: offline, or in storage with write-once retention.",
    "Make sure staff accounts cannot modify or delete backups, and keep backup administrator logins separate with multi-factor authentication switched on.",
    "Restore a real file and a real system from the backup, and time how long it takes.",
    "Record the date, who did it, what was restored and the result.",
    "Fix any failed job alerts and make sure someone receives them.",
    "Ask hosted software suppliers how they back up and how fast they restore, and file the reply.",
    "Answer the form part by part, matching each answer to the evidence.",
    "Repeat the restore test at least once a year and after any major change.",
  ],
  faqs: [
    { q: "Is cloud storage such as OneDrive or Dropbox a backup?", a: "Usually not on its own. Sync tools copy changes, including deletions and encrypted files, so ransomware can spread through them. Some plans keep version history for a set period, which helps, but check how long and whether you can restore the whole account." },
    { q: "Do I need an offline copy to get cyber insurance?", a: "It depends on the insurer and your size. Many forms ask about an offline or immutable copy because it is the strongest answer to ransomware. If you do not have one, tell your broker and ask what alternative the insurer accepts." },
    { q: "How often should I test a restore?", a: "ASD's maturity model asks that restoration is tested as part of disaster recovery exercises without fixing a frequency. A sensible small business pattern is a quick file restore every quarter and a full system restore at least yearly." },
    { q: "Will good backups mean I do not have to notify a data breach?", a: "No. Restoring data does not undo a theft of it. If attackers copied personal information before encrypting it, the Privacy Act notifiable data breaches test still applies." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model (Regular backups control)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD small business cyber security handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "ASD, ransomware guidance", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/incident-response-plan-requirement", "/templates/incident-response-plan-template", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
