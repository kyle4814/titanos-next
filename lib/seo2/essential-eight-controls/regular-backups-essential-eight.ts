import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";
const GUIDE = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide";

const entry: Seo2Entry = {
  slug: "regular-backups-essential-eight",
  label: "Regular backups",
  title: "Essential Eight Regular Backups: What ASD Asks",
  metaDescription: "What the Essential Eight regular backups control requires at each maturity level, who may touch your backups, and how ASD expects restore testing to be proven.",
  h1: "Essential Eight regular backups: what each maturity level asks",
  intro: [
    "The regular backups control is the one that decides whether ransomware is an inconvenience or the end of the business. ASD's maturity model asks that backups of data, applications and settings are taken and kept to match how critical each one is, that they can be restored to a common point in time, and that a restore is tested during disaster recovery exercises. Just as important, it controls which accounts can read, change or delete the backups.",
    "This page reads the control as published in ASD's maturity model, explains the access rules that catch most small businesses out, and shows what a genuine restore test looks like. It is one of the [eight controls](/essential-eight/controls), and its sibling pages cover [multi-factor authentication](/essential-eight/controls/multi-factor-authentication) and the [maturity level one checklist](/essential-eight/controls/maturity-level-one-checklist).",
  ],
  sections: [
    {
      h2: "The four things the control protects",
      body: [
        "The first requirement is scope. Backups cover data, applications and settings, not just the documents folder. If a server dies, restoring files into an empty machine with no installed software or configuration is only a partial recovery, and ASD's wording makes that explicit.",
        "The second is retention in line with business criticality and business continuity needs. A payroll database and a folder of old marketing photos do not need the same schedule, so decide how much recent work you could afford to redo and how far back you may need to reach, then write both numbers down.",
        "The third is synchronisation. The model asks that data, applications and settings can be restored to a common point in time. ASD's assessment guide gives the reason: if the data is backed up out of step with the application that reads it, restoration is hampered and data may be lost. A database file copied at 2am and its application settings copied at noon can fail to start together.",
        "The fourth is that backups are kept in a secure and resilient manner.",
      ],
    },
    {
      h2: "Who is allowed to touch the backups",
      body: [
        "Most of the control's difficulty sits in the access rules, and they tighten at every level. They exist because ransomware runs with the permissions of whoever it infected, and the model notes that an attacker holding special privileges may destroy all data, backups included.",
      ],
      table: {
        caption: "Backup access requirements by maturity level, summarised from the ASD model",
        head: ["Account type", "Level one", "Level two", "Level three"],
        rows: [
          ["Unprivileged users (ordinary staff)", "Cannot access other users' backups; cannot modify or delete backups", "Same as level one", "Also cannot access their own backups"],
          ["Privileged users, except backup administrators", "No limit set by the model", "Cannot access other users' backups; cannot modify or delete backups", "Also cannot access their own backups"],
          ["Backup administrators", "No limit set by the model", "No limit set by the model", "Cannot modify or delete backups during the retention period"],
        ],
      },
    },
    {
      h2: "Why a normal file share fails the test",
      body: [
        "A very common small business setup is a backup drive mapped as a letter on every workstation, or a backup folder on the same server that staff already use. Anything an ordinary account can write to, ransomware running as that account can encrypt. At level one that is the exact failure the model targets, so the backup location must refuse modification and deletion from ordinary staff accounts.",
        "The assessment guide tells assessors to ask for a demonstration of effective access permissions when backups sit on a network share, and to check whether an account can take ownership of content and then change the permissions. Share permissions alone are not enough if the account can alter the ownership.",
        "Practical ways to meet it include a backup service that holds copies under credentials staff never use, storage with a retention lock so copies cannot be deleted until a set date, and versioned cloud storage where the backup tool has write access but ordinary users have none. Keep your supplier's documentation as evidence.",
      ],
    },
    {
      h2: "What a restore test has to be",
      body: [
        "The model says restoration is tested as part of disaster recovery exercises. ASD's guide is blunt about what does not count: recovering a user's deleted file on request is business-as-usual and is not sufficient. The intent is restoring a significant component of a system as part of a scheduled exercise.",
        "The guide also recommends that tests happen at least annually and that some form of after-action review or post-exercise report exists, recording what was restored, how long it took and what went wrong. For a small business, a one-page record of a rehearsal where you rebuilt the accounting data and a shared drive onto a spare machine is far more persuasive than a report that says backups completed.",
      ],
    },
    {
      h2: "Where small businesses fall short",
      body: [
        "The first gap is the cloud assumption. Staff keep work in a syncing folder and believe it is backed up, but a sync service copies deletions and encrypted files as faithfully as good ones. Check what your provider keeps, for how long, and who can delete it.",
        "The second is a backup administrator account that doubles as the day-to-day administrator. The third is a restore that has never been attempted.",
      ],
    },
  ],
  checklistHeading: "Check your backups in one afternoon",
  checklist: [
    "List the systems that hold data, applications and settings you could not rebuild quickly, and rank them by how much downtime you can bear.",
    "Write down how often each is backed up and how long copies are kept, and confirm the settings match.",
    "Check that the data, application and settings backups of one system are taken together so they restore to the same moment.",
    "Sign in as an ordinary staff member and try to open, change and delete the backup location. It should refuse.",
    "Repeat the test as a day-to-day administrator and confirm that account cannot delete backups either.",
    "Keep backup administrator credentials separate from everyday logins and protect them with multi-factor authentication.",
    "Turn on retention locking or versioning where your backup product supports it.",
    "Run one restore of a whole system component onto spare hardware or a test tenant, and time it.",
    "Write a half-page after-action note: what was restored, how long it took, what you will fix.",
    "Diarise the next exercise inside twelve months.",
  ],
  faqs: [
    { q: "Is a cloud sync folder a backup for Essential Eight purposes?", a: "Not by itself. A sync folder mirrors changes, including deletions and ransomware encryption, and the model asks for backups that ordinary accounts cannot modify or delete. A sync service can sit alongside a proper backup, but check whether your provider keeps earlier versions and who can remove them." },
    { q: "How often must we test restores?", a: "ASD's assessment guide describes the test as part of regular disaster recovery exercises and says at least annually. It must restore a significant component of a system, so retrieving one deleted file for a staff member does not count." },
    { q: "Why can't staff see their own backups at level three?", a: "At level three the model assumes an attacker who has taken over an ordinary or privileged account. If that account can read its own backups, so can the attacker, so access is limited to backup administrator accounts." },
    { q: "Do we need to keep backups offline?", a: "The model does not use the word offline. It asks that backups are retained securely and resiliently and that accounts are blocked from altering them. An offline copy is one way to meet that, and so is storage that locks copies until their retention period ends." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, regular backups requirements", url: MODEL },
    { label: "ASD Essential Eight assessment process guide, regular backups assessment guidance", url: GUIDE },
    { label: "ASD Essential Eight maturity model FAQ", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-faq" },
  ],
  related: ["/essential-eight/controls", "/templates/essential-eight-self-assessment-checklist", "/templates/data-breach-response-plan-template", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
