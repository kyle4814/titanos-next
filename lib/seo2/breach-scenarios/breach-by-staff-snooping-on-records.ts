import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "breach-by-staff-snooping-on-records",
  label: "Staff snooping on records",
  title: "Staff Snooping on Records: Breach, Discipline, Notification",
  metaDescription: "An employee opened client, patient or financial records with no work reason. When snooping is a notifiable breach, and how discipline and notice fit together.",
  h1: "A staff member has been looking at records they had no reason to open",
  intro: [
    "Staff snooping is a data breach even though nobody outside your business was involved. A trusted employee with a legitimate login who looks at a client's file out of curiosity, or to check on a neighbour, ex-partner or celebrity, has accessed personal information without authority. Whether you must notify depends on the serious harm test, and for health and financial records the answer is often closer to yes than owners expect.",
    "This scenario has two tracks that must not be mixed: the privacy assessment, which is about the people whose records were opened, and the workplace process, which is about the employee. Both start with the same access log.",
  ],
  sections: [
    {
      h2: "Why a valid login does not make it authorised",
      body: [
        "Access that the person's system permissions allowed is not the same as access the organisation authorised. A receptionist whose software opens every patient file can technically view any of them, but the business only authorises viewing what the job needs. Section 26WE refers to unauthorised access to personal information, and in our reading that covers an employee looking at records with no work purpose.",
        "Section 8 treats an employee's act in performing their duties as the organisation's act, and snooping is not performing duties. That does not remove your duty under APP 11.1 to take reasonable steps to protect the information from unauthorised access, and the Act's civil penalty provision lets a court consider whether an entity failed to implement practices, procedures and systems that contributed to a serious interference with privacy.",
      ],
    },
    {
      h2: "Find out exactly what was opened",
      body: [
        "Start with the system's audit trail: which records, by whom, when and for how long, and whether anything was changed, copied or printed. If your software keeps no access logs, record that gap as a finding to fix.",
        "Look for a pattern. One accidental click is different from repeated visits to the files of a named person, or to records unrelated to the person's job. Interview the employee only after you have secured the logs, with a support person present.",
        "Also establish whether the information left the system. Screenshots, forwards to a personal email or discussion with others turn access into disclosure.",
      ],
    },
    {
      h2: "Apply the serious harm test to the records involved",
      body: [
        "Section 26WG asks about the kind and sensitivity of the information, the persons who obtained it, protective measures and the nature of the harm. Health information is sensitive information under the Act, and a client's financial position or family circumstances can cause humiliation or distress and, if the viewer knows the person, real risk.",
        "The viewer's intent matters. A mistaken open is at one end. Looking up someone the employee knows, with a personal reason to cause trouble, is at the other. Where the individual could be at risk from the viewer, such as in a family violence context, treat harm as likely and move quickly.",
        "Section 26WF can still apply if you act before harm results and a reasonable person would conclude harm is not likely, for example where the employee gives a credible written account, deleted nothing but shared nothing and the information was of low sensitivity. That is a decision for a reasoned record, not a hope.",
      ],
      table: {
        caption: "How the facts change the privacy outcome",
        head: ["Facts", "Likely outcome"],
        rows: [
          ["One mistaken open, closed within seconds, no pattern in the logs", "Probably no serious harm; record the assessment and retrain"],
          ["Repeated views of a neighbour's financial file, nothing shared", "Assess carefully; harm depends on the relationship and sensitivity"],
          ["Health records of someone the employee knows, shared with others", "Likely notifiable; act quickly and tell the individual"],
          ["Bulk browsing of many files with a downloaded copy", "Treat as access and disclosure; assess every affected person"],
        ],
      },
    },
    {
      h2: "Discipline: keep it separate and fair",
      body: [
        "The employment response is a separate process. Deliberate snooping is likely to breach your confidentiality and privacy policies and may amount to serious misconduct. The Fair Work Regulations define serious misconduct by its ordinary meaning and list examples, including wilful or deliberate behaviour inconsistent with the continuation of the employment contract and conduct that causes serious and imminent risk to the reputation, viability or profitability of the business. Whether a particular act reaches that level, and whether summary dismissal is fair, depends on the facts, your policies and any award or agreement, so take advice from the Fair Work Ombudsman or an employment lawyer before you act.",
        "Tell the person what is alleged, let them respond and keep records. Do not delay the privacy assessment while discipline runs; the 30 day limit in section 26WH runs from when you became aware.",
        "If the records are your own staff files, section 7B(3) exempts an employer's acts directly related to the employment relationship and an employee record, so get advice on how it applies.",
      ],
    },
    {
      h2: "Notify and close the control gap",
      body: [
        "If you reasonably believe an eligible data breach occurred, prepare a statement for the OAIC and notify the affected individuals as soon as practicable, using plain facts: what was opened, by a member of staff, when and what you have done. The individual deserves to hear it from you.",
        "Then fix the cause: limit access by role, switch on access logging and review it, and tell staff in writing that looking without a work reason is not allowed.",
      ],
    },
  ],
  checklistHeading: "Staff snooping response checklist",
  checklist: [
    "Secure the access logs and restrict the employee's access to the records involved.",
    "List which records were opened, when, for how long and whether anything was copied or shared.",
    "Look for a pattern, such as repeated views of the same person or files unrelated to the job.",
    "Interview the employee with a support person present and keep a written account.",
    "Identify any sensitive information, including health and financial records, and any vulnerable individuals.",
    "Weigh the access against the section 26WG factors for each person whose record was opened, and write down why.",
    "Start the 30 day assessment clock from the day you became aware and diarise it.",
    "Notify the OAIC and the affected individuals if the test is met.",
    "Run a fair disciplinary process with legal or Fair Work advice and keep records.",
    "Reduce access by role, turn on and review logs and brief staff in writing.",
  ],
  faqs: [
    { q: "Is looking at a record without a work reason really a data breach?", a: "It is access to personal information that the organisation did not authorise, so it can be an eligible data breach if a reasonable person would find serious harm likely. Many incidents end with a documented decision that harm is not likely." },
    { q: "Does it matter that the employee was allowed to log in?", a: "Permission to use a system is not permission to view every record in it. The question is whether the access matched the person's work, which you can test against the audit log." },
    { q: "Can we dismiss the employee straight away?", a: "Not safely without advice. Serious misconduct has its ordinary meaning under the Fair Work Regulations, with examples, and fairness depends on the facts and your process. Get advice from the Fair Work Ombudsman or an employment lawyer." },
    { q: "Do we have to tell the person whose file was opened?", a: "If you reasonably believe the incident is an eligible data breach, yes, as soon as practicable. Even when it is not notifiable, telling the individual anyway can keep trust." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 8, 13G, 26WE to 26WH and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Fair Work Regulations 2009, regulation 1.07 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2009L02356/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/data-breach", "/privacy-law/health-records-laws-by-state", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach"],
  updated: "2026-12-01",
};

export default entry;
