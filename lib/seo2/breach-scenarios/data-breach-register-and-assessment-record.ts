import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "data-breach-register-and-assessment-record",
  label: "Data breach register and assessment record",
  title: "Data Breach Register: What to Log for Every Incident",
  metaDescription: "The Privacy Act does not require a data breach register, but a record of every incident and assessment protects you. What to log, including minor events.",
  h1: "What to put in a data breach register and assessment record",
  intro: [
    "Nothing in Part IIIC of the Privacy Act tells an organisation to keep a breach register. What the Act does require is that you carry out a reasonable and expeditious assessment of a suspected eligible data breach and take reasonable steps to finish it within 30 days. When a regulator, an insurer or a customer later asks how you reached a decision, a dated record is the only way to show that you did.",
    "This page sets out what a useful register contains, how it differs from the assessment record for a single event, and why the incidents you decide not to report are the ones that most need writing down.",
  ],
  sections: [
    {
      h2: "Why a record matters even though the Act does not demand one",
      body: [
        "Section 26WH requires an assessment, and section 26WF removes the notification duty if remedial action means a reasonable person would conclude serious harm is not likely. Both rest on judgments you made at a particular time with the facts you had. Without a record, that reasoning is a memory, and memories change once the consequences become clear.",
        "A second reason is the compliance duty in APP 1.2, which requires reasonable steps to implement practices, procedures and systems that ensure you comply with the Australian Privacy Principles. A register is a simple, visible system that shows an incident process exists and is used. A third reason is the Commissioner's power under section 26WR to direct an entity to prepare a statement and notify, after inviting its submission. A prepared record lets you answer that invitation with facts and dates.",
      ],
    },
    {
      h2: "Register and assessment record are two documents",
      body: [
        "The register is a one-line-per-event list covering everything that went wrong with personal information: emails to the wrong person, a lost phone, a supplier alert, a staff member looking at a file they should not. It lets you see patterns, such as the same error in the same team every quarter.",
        "The assessment record is the file for one event. It holds the reasoning that connects the facts to the legal test. For most small events it is a single page. For a serious event it grows into a pack of logs, correspondence, containment steps, legal advice and the notice, if one is sent. Keep the register short and link each line to its file.",
      ],
      table: {
        caption: "Fields for the register and the assessment file",
        head: ["Field", "Register line", "Assessment file"],
        rows: [
          ["Event ID, date and time discovered", "Yes", "Yes"],
          ["Who reported it and how", "Yes", "Yes"],
          ["Short description and category", "Yes", "Full narrative with timeline"],
          ["Data types and number of people", "Yes", "Detailed list and source of the count"],
          ["Containment and remedial action", "Summary", "Each step, who did it and when"],
          ["Section 26WG factors considered", "No", "Yes, with reasons"],
          ["Decision: notifiable or not", "Yes", "Yes, with sign-off by a named person"],
          ["Notices sent and to whom", "Yes", "Copies and delivery evidence"],
          ["Root cause and fix", "Summary", "Full detail and completion date"],
        ],
      },
    },
    {
      h2: "Record the events you decide not to report",
      body: [
        "The events that cause trouble later are usually the ones that were not reported. If you concluded that an email to the wrong person was not an eligible data breach because the recipient deleted it unread, the deletion confirmation and your reasoning are the proof that remedial action under section 26WF worked. If you simply moved on, you have nothing to show except your word.",
        "Write down the date you became aware, because the 30-day assessment period in section 26WH runs from that point. Write down the reason a suspicion was resolved, not just the outcome. Where a decision was close, record the factors on each side and who made the call. Record decisions you reversed, too, such as an event first judged harmless that turned out to involve sensitive information.",
      ],
    },
    {
      h2: "The section 26WG factors, as a prompt in your template",
      body: [
        "Build the legal factors into your assessment template so that nobody has to remember them under pressure. Section 26WG lists the kind or kinds of information, its sensitivity, whether it was protected by security measures and the likelihood those could be overcome, the persons who have or could obtain it, how likely it is that they intend harm and could defeat an encryption or similar protection, the nature of the harm and any other relevant matters.",
        "Give each factor a short free-text answer and a rating you define in advance, such as low, medium or high. A template also makes it obvious when a field is empty, which is a prompt to go and find the fact rather than guess.",
      ],
    },
    {
      h2: "Keeping, protecting and using the record",
      body: [
        "A breach register contains personal information about incidents and often about individuals, so restrict who can open it and keep it separate from general staff folders. Under APP 11.2, personal information you no longer need and are not required to retain must be destroyed or de-identified, so set a retention period for closed files that you can justify, and do not delete a file that is part of a live complaint or claim.",
        "Review the register on a schedule. Count events by cause, team and system, and put the totals in your regular management report. Rising numbers of misdirected emails or lost devices tell you where to spend your time and money.",
      ],
    },
  ],
  checklistHeading: "Breach register set-up checklist",
  checklist: [
    "Create a register with one line per incident, including near misses and suspected events.",
    "Give every incident a unique ID and link it to an assessment file.",
    "Record the date and time you became aware, since the 30-day period runs from awareness.",
    "Use an assessment template with the section 26WG factors as prompts.",
    "Capture containment and remedial action with dates and the person who acted.",
    "Record the decision, the reasons and the name of the person who made it.",
    "Attach evidence such as recipient confirmations, access logs and copies of notices.",
    "Restrict access to the register and store it away from general staff folders.",
    "Set a retention period for closed files and a rule for holding files tied to complaints.",
    "Review the register at least quarterly and act on repeated causes.",
  ],
  faqs: [
    { q: "Is a data breach register a legal requirement in Australia?", a: "The notification provisions of the Privacy Act do not require one. The assessment and notification duties still need evidence, and APP 1.2 asks for reasonable practices and systems, so a register is a sensible way to meet both." },
    { q: "Should near misses go in the register?", a: "Yes. A near miss, such as an email caught before it left, shows a weakness at no cost. Recording it helps you find the cause before the same mistake happens on a day when nothing catches it." },
    { q: "How long should we keep register entries?", a: "The Act does not set a period. Choose one you can justify, keep files linked to complaints or claims until those end, and destroy or de-identify the rest once they are no longer needed, as APP 11.2 contemplates." },
    { q: "Who should sign off a decision not to notify?", a: "A named person with authority, such as the privacy officer or owner, who did not run the investigation. A second person reviewing the reasoning reduces the chance of an overly optimistic call." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 26WF, 26WG, 26WH, 26WR and APPs 1, 11", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
    { label: "OAIC, Part 4: Notifiable Data Breach scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response/part-4-notifiable-data-breach-ndb-scheme" },
  ],
  related: ["/templates/data-breach-response-plan-template", "/templates/ndb-notification-checklist", "/questions/how-long-to-keep-customer-records-australia", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
