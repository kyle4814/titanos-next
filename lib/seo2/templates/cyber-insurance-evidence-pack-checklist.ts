import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-evidence-pack-checklist",
  label: "Cyber insurance evidence pack checklist",
  title: "Cyber Insurance Evidence Pack Checklist for Small Business",
  metaDescription: "The documents a cyber insurer may ask you to produce at proposal or claim time, and how to keep one evidence pack current. A checklist for small business.",
  h1: "A cyber insurance evidence pack checklist for Australian small business",
  intro: [
    "An evidence pack is a folder of dated records that shows your controls are in place as you described them on the proposal form. Insurers vary in what they ask for, so this list is a starting structure drawn from common proposal questions and ASD guidance, not a promise of what your insurer will accept. Read your own proposal form and policy wording first.",
    "General information, not legal or insurance advice.",
  ],
  sections: [
    {
      h2: "Why an evidence pack matters",
      body: [
        "Answers on a proposal form are statements of fact that your insurer can test after an incident. If a claim arises and the records do not match the answers, the insurer may question the cover. Keeping the evidence ready makes the form easier to complete honestly, and it speeds up your response when the worst day arrives.",
        "The pack also doubles as the base of your Essential Eight record and your answers to customer security questionnaires, so one folder does three jobs.",
      ],
    },
    {
      h2: "What to put in the pack",
      body: [
        "Group the records by topic. Each one should carry a date, the name of the person who produced it and the system it came from.",
      ],
      table: {
        caption: "Evidence an insurer may ask for, by control area",
        head: ["Area", "Record to keep", "Typical form"],
        rows: [
          ["Multi-factor authentication", "Settings showing it is enforced for email, remote access and admin accounts", "Dated screenshots or exported policy"],
          ["Backups", "Backup schedule, location, and the latest restore test result", "Job report and restore test log"],
          ["Patching", "Update settings and a recent patch status report", "Management console export"],
          ["Endpoint protection", "Coverage list showing which devices run it", "Console device list"],
          ["Email security", "SPF, DKIM and DMARC records for your domains", "DNS record export"],
          ["Training", "Attendance records and the material used", "Sign in list or platform report"],
          ["Incident response", "The plan, the contact tree and the last test", "Plan document and test note"],
          ["Privileged access", "List of admin accounts and last review date", "Account review sheet"],
          ["Suppliers", "Register of suppliers that hold your data", "Supplier register"],
        ],
      },
    },
    {
      h2: "Keeping the pack honest",
      body: [
        "Do not tick a box on the form that you cannot back up with a record. If a control is partly in place, say so and describe the gap. Where you plan to fix the gap, put the date in the pack, and update the form at renewal when the fix is done.",
        "Store the pack somewhere you can reach during an outage, such as a printed copy or an offline drive, because the systems it describes may be the ones that are down. Limit who can read it, since it describes your defences.",
      ],
    },
    {
      h2: "Review rhythm",
      body: [
        "Refresh the pack at least once before each renewal and after any major change, such as moving email provider, adding a new office or changing IT supplier. A dated review note at the front of the folder tells an insurer, and a successor in your business, how current the records are.",
      ],
    },
  ],
  checklistHeading: "Evidence pack checklist",
  checklist: [
    "Collect the current proposal form and policy wording and list every control it mentions.",
    "Create one folder with a sub folder for each control area in the table.",
    "Capture dated settings evidence for multi-factor authentication on email, remote access and admin accounts.",
    "Save the backup schedule and the result of your most recent restore test.",
    "Export the patch status and endpoint protection coverage reports.",
    "Record your SPF, DKIM and DMARC settings for each sending domain.",
    "Keep staff training attendance records with dates.",
    "File your incident response plan, the contact list and the date it was last tested.",
    "List admin accounts and record the date of the last access review.",
    "Add a front page with the review date, the reviewer and a list of known gaps.",
    "Keep an offline copy that you can open during an outage.",
  ],
  faqs: [
    {
      q: "Will my insurer accept this pack?",
      a: "That is the insurer's decision. Use the pack to answer the proposal form accurately, and ask your broker which records the insurer will want at claim time.",
    },
    {
      q: "Does the pack replace the proposal form?",
      a: "No. The form is the statement you sign. The pack is the proof behind your answers.",
    },
    {
      q: "How often should I refresh it?",
      a: "At least before each renewal and after any large change to your systems or suppliers. Dated records go stale quickly.",
    },
    {
      q: "What if a control is only partly done?",
      a: "Say so on the form and in the pack, with the date you plan to finish. A partly true answer presented as complete is a risk at claim time.",
    },
  ],
  sources: [
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "ASD: Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD: Cyber security guidance for small business (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/templates/essential-eight-self-assessment-checklist", "/templates/incident-response-plan-template", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/cyber-insurance/backups-requirement-for-cyber-insurance", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
