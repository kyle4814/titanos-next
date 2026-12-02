import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "wrong-patient-or-wrong-client-document-sent-by-post-or-portal",
  label: "Wrong patient or client document sent",
  title: "Wrong Patient or Client Document Sent: Breach Steps",
  metaDescription: "A letter, report or portal upload went to the wrong patient or client. How to treat a post or portal mix-up under the Privacy Act, with health data examples.",
  h1: "A document went to the wrong patient or client by post or portal",
  intro: [
    "A report in the wrong envelope, a referral letter addressed to a different person, or a file uploaded to the wrong client's portal is an unauthorised disclosure of personal information. If the document contains health information, it is sensitive information under the Privacy Act, and the serious harm test leans toward notification unless you can show the document was contained quickly and not read.",
    "This page covers the mix-ups that happen in clinics, allied health practices, accountants, lawyers and any business that sends individual documents by mail or through a client portal. It sets out what to do in the first day, how paper and portal events differ, and how to record a decision whether or not you notify.",
  ],
  sections: [
    {
      h2: "Why these events are different from a misdirected email",
      body: [
        "With email you can often ask the recipient to delete a message and get a written reply the same day. A letter delivered to the wrong letterbox is physical, may be opened by anyone in the household, and cannot be recalled. A portal upload is the opposite: the file may be visible only for minutes, and the system can tell you whether it was ever opened. These facts change the investigation more than they change the law.",
        "There are also two sets of people to think about. The person whose document was sent away is the individual at risk. The person who received it is a third party who now holds information about someone else, and is often a client or patient of yours with their own relationship to protect.",
      ],
    },
    {
      h2: "Establish what left the building",
      body: [
        "Pull the actual document, not your memory of it. Check every page, because mail-merge and printing errors often put one person's pathology result behind another person's cover letter. List the data types: name and address, date of birth, Medicare or health fund number, diagnosis, medication, test result, treatment notes, billing, identity documents or tax file numbers.",
        "For post, note the date it was sent, the delivery method and whether the envelope was marked to the recipient only. For a portal, record the upload time, the time it was removed, and the access log for that client account. A log showing no view or download in that period supports a conclusion that harm is not likely. A log showing a download means you need the person to confirm what they did with it.",
      ],
    },
    {
      h2: "Apply the test with health information in mind",
      body: [
        "Section 26WE asks whether a reasonable person would conclude that the disclosure is likely to result in serious harm to any individual. Section 26WG lists the factors: the kind and sensitivity of the information, whether it was protected, the persons who obtained it, the nature of the harm, and any other relevant matters. Health information falls within the Act's definition of sensitive information. Harm to a patient can include humiliation, discrimination, relationship damage and distress, even where no money is involved.",
        "Who received it matters as much as what was in it. A recipient who is a known client, returns the document sealed and confirms in writing that nobody read it, supports a finding that harm is not likely. A recipient you cannot identify, or a letter returned to a shared household address, does not. Section 26WF protects you only if you take action before serious harm results and a reasonable person would then conclude harm is not likely.",
      ],
      table: {
        caption: "How the facts change the outcome for a mix-up",
        head: ["Scenario", "Likely approach"],
        rows: [
          ["Portal upload removed within minutes, access log shows no view", "Document the log and the removal; usually not an eligible data breach"],
          ["Letter returned unopened by the recipient, confirmed in writing", "Remedial action likely removes the likelihood of serious harm; keep the evidence"],
          ["Pathology or mental health results opened by a stranger and not returned", "Strong case for notification given sensitivity and the lack of containment"],
          ["Envelope lost in the post, contents unknown to anyone", "Assess as a loss: is unauthorised access likely, and would it cause serious harm if it happened?"],
        ],
      },
    },
    {
      h2: "Who is covered, and special rules for health records",
      body: [
        "Small business operators with annual turnover of AU$3 million or less are generally outside the Act, but section 6D(4)(b) takes out any operator that provides a health service to another individual and holds health information. A private clinic, physiotherapy practice or counselling service is covered whatever its turnover. States and territories add their own health records laws, which may impose separate obligations on how records are handled and accessed.",
        "If the information is held in the My Health Record system and the event has been notified under section 75 of the My Health Records Act 2012, section 26WD says Part IIIC does not apply to that event. That exception is narrow, so check which system the record sat in before relying on it.",
      ],
    },
    {
      h2: "Tell the person, whether or not the law requires it",
      body: [
        "Even when an event is not an eligible data breach, many practices tell the patient or client, because it is honest. Say what was sent, to whom in general terms, what you did to recover it and what you have changed. Write the conversation up in the record.",
        "When the event is notifiable, section 26WK requires a statement with your identity, a description of the breach, the kinds of information and recommended steps for the individual. Section 26WL requires you to notify the people concerned as soon as practicable after preparing it, and the statement also goes to the Commissioner.",
      ],
    },
  ],
  checklistHeading: "Wrong-document response checklist",
  checklist: [
    "Retrieve a copy of exactly what was sent, every page, and note the date and method.",
    "Contact the recipient politely and ask them to return the document sealed or delete the file.",
    "For a portal, remove the document, then export the access log for the account.",
    "List every individual named in the document and every type of personal information.",
    "Mark any health, identity or financial details as high sensitivity.",
    "Record who the recipient is and any written confirmation they gave.",
    "Apply the section 26WG factors and write down the conclusion and the reasons.",
    "Notify the Commissioner and the affected people if serious harm is likely and not remedied.",
    "Offer the affected person a direct conversation and record it.",
    "Fix the cause: address checks, window envelopes, one-person-per-print-job and portal permission tests.",
  ],
  faqs: [
    { q: "Is every misdirected letter a notifiable breach?", a: "No. It is an unauthorised disclosure, but it is notifiable only if a reasonable person would conclude it is likely to result in serious harm and remedial action has not removed that likelihood. Document your assessment either way." },
    { q: "Does a portal access log really help?", a: "Yes. A log showing the document was never opened or downloaded by the wrong account is strong evidence that nobody obtained the information. Export it promptly, because some systems keep logs for a short period." },
    { q: "Do small clinics have to follow the notification scheme?", a: "Generally yes. The small business exemption does not apply to an operator that provides a health service and holds health information, so a small practice is covered regardless of turnover." },
    { q: "Should I tell the patient even if it is not notifiable?", a: "The Act does not require it in that case, but telling them is usually the better course. It lets them raise concerns and shows the problem was handled openly." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 26WD to 26WL", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "OAIC, Part 4: Notifiable Data Breach scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response/part-4-notifiable-data-breach-ndb-scheme" },
  ],
  related: ["/privacy-act/for/general-practices", "/privacy-law/health-records-laws-by-state", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
