import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "phishing-report-and-triage-procedure-template",
  label: "Phishing report and triage procedure",
  title: "Phishing Report and Triage Procedure Template",
  metaDescription: "A phishing report and triage procedure template for Australian small business: how staff report, how you sort real threats from noise, and who acts.",
  h1: "A phishing report and triage procedure template for staff and owners",
  intro: [
    "A phishing report and triage procedure tells staff exactly what to do with a suspicious message and tells the person receiving it how to sort it. It has two halves: a one step reporting path for staff, and a short decision process for whoever triages. Both fit on a page.",
    "This template follows the reporting channels the Australian Government provides. It is a starting structure, general information and not legal advice.",
  ],
  sections: [
    {
      h2: "What the procedure is for",
      body: [
        "Phishing succeeds when a person clicks, replies or pays before anyone else sees the message. A reporting path turns each staff member into a sensor, and triage makes sure a report is looked at the same day rather than sitting in someone's inbox.",
        "Staff should never be blamed for reporting. If the procedure punishes a false alarm, people stop reporting, and the one real message goes unseen.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Write the procedure in this order.",
      ],
      bullets: [
        "Purpose and scope: who it applies to and which channels it covers, including email, SMS, phone and social media messages.",
        "Staff steps: do not click, open attachments or reply; report using one named button or address; if you already clicked, say so at once.",
        "Triage owner and backup: named people, with hours of cover and how to reach them.",
        "Triage decisions: the table below, with an action for each outcome.",
        "Escalation: when a report becomes an incident under your incident response plan.",
        "External reporting: which reports go to ReportCyber and Scamwatch, and who submits them.",
        "Feedback: how the reporter hears the outcome.",
      ],
    },
    {
      h2: "Triage decisions",
      body: [
        "The triager looks at the sender, links, attachment and request, and checks whether anyone else received the same message. The aim is a clear outcome within a stated time.",
      ],
      table: {
        caption: "Triage outcomes and the action to take",
        head: ["Outcome", "What it looks like", "Action"],
        rows: [
          ["Genuine", "Expected sender, nothing odd after a check by another route", "Tell the reporter; no further action"],
          ["Spam or marketing", "Unwanted, no attack", "Block or unsubscribe; close"],
          ["Phishing, nobody clicked", "Credential or payment lure", "Delete from all mailboxes, block the sender, report externally"],
          ["Phishing, someone clicked or replied", "Reporter entered details or opened a file", "Treat as an incident: reset the password, check the mailbox and escalate"],
        ],
      },
    },
    {
      h2: "Reporting outside the business",
      body: [
        "ASD's ReportCyber service takes reports of cyber crime and incidents from individuals and businesses. The Scamwatch service, run by the ACCC, collects reports about scams and publishes warnings. Decide in advance who files these and what details they record, such as the sender address, the message text and the time received.",
        "If the message pretends to be your own business, also see the spoofed domain notification checklist, since customers may receive it too.",
      ],
    },
    {
      h2: "Mistakes that make a copied procedure fail",
      body: [
        "The usual failure is reporting to an inbox nobody triages. Name a person and a backup, and test that the address works.",
        "Another is a procedure that only covers email. Fake invoices arrive by text and calls, and staff need a path for those too.",
        "A third is no feedback. Staff who never hear back stop reporting.",
        "Last, many documents say report incidents but never say what counts as one. Define when a report moves to your incident response plan, such as any click or entry of details.",
      ],
    },
  ],
  checklistHeading: "Setting up the procedure",
  checklist: [
    "Pick a single reporting method, such as a report button or a named mailbox.",
    "Name a triage owner and a backup, with the hours they cover.",
    "Write the three things staff must not do with a suspicious message.",
    "Tell staff to report a click or a reply straight away, with no blame.",
    "Agree a target time for the first reply to a report.",
    "List the triage outcomes and the action for each.",
    "Link the procedure to your incident response plan for clicks and entered details.",
    "Decide who files reports to ReportCyber and Scamwatch.",
    "Send the reporter the outcome, and keep a simple log of reports.",
    "Run a test report each quarter to confirm the path works.",
  ],
  faqs: [
    {
      q: "Where do we report phishing in Australia?",
      a: "You can report cyber crime and incidents through ASD's ReportCyber service, and scams through the ACCC's Scamwatch. Reporting helps agencies see patterns and issue warnings.",
    },
    {
      q: "Should staff forward the suspicious email?",
      a: "Use the single method you set. Forwarding to colleagues spreads the risk, so a report button or one named mailbox is safer.",
    },
    {
      q: "What if someone clicked but nothing happened?",
      a: "Treat it as a possible incident anyway. Reset the account password, check for new mailbox rules and review the sign in history, and record what you found.",
    },
    {
      q: "Do we have to tell anyone outside the business?",
      a: "Reporting to ReportCyber or Scamwatch is voluntary. Separate obligations may apply if personal information was accessed, so see the notifiable data breach checklist.",
    },
  ],
  sources: [
    { label: "ASD: Report cyber crime and incidents, ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "ACCC Scamwatch: Report a scam (scamwatch.gov.au)", url: "https://www.scamwatch.gov.au/report-a-scam" },
    { label: "ASD: Cyber security guidance for small business (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-and-medium-business" },
  ],
  related: ["/templates/incident-response-plan-template", "/templates/staff-cyber-security-training-checklist", "/templates/ndb-notification-checklist", "/templates/spoofed-domain-notification-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
