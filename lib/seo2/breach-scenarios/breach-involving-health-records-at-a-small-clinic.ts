import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "breach-involving-health-records-at-a-small-clinic",
  label: "Health records breach at a small clinic",
  title: "Health Records Data Breach at a Small Clinic",
  metaDescription: "Health information is sensitive information under the Privacy Act. How a small clinic assesses a records breach, who it must notify and what to document.",
  h1: "A health records breach at a small clinic: assessment and notification",
  intro: [
    "A clinic that loses control of patient records has almost certainly had a data breach, and it is likely to be a notifiable one. Health information is sensitive information under the Privacy Act, and health service providers are covered by the Act even when their turnover is under AU$3 million.",
    "This page sets out how a small clinic should assess the incident, who it needs to tell and what to keep on file. It covers the federal scheme only, and your state or territory may add its own rules. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why the small business exemption does not help",
      body: [
        "The Privacy Act exempts most small businesses with annual turnover of AU$3 million or less, but not those that provide a health service and hold health information. A solo GP, a physiotherapist, a psychologist or a dental practice is covered in full. That includes Part IIIC, the notifiable data breaches scheme.",
        "If you are unsure whether you provide a health service for these purposes, read the OAIC's small business guidance before you rely on the exemption.",
      ],
    },
    {
      h2: "Health information raises the weight of the assessment",
      body: [
        "Section 26WG makes the sensitivity of the information a central factor, and health information is within the sensitive category. A diagnosis, a prescription history, a mental health note or an immunisation record can lead to humiliation, discrimination or damage to relationships and employment, harms that are hard to reverse.",
        "That means smaller volumes can still be serious. One patient's file in the wrong hands may be enough, so do not discount an incident because only a handful of people are involved.",
      ],
      table: {
        caption: "Examples of clinic incidents and how they usually weigh",
        head: ["Incident", "Usual weight on the test"],
        rows: [
          ["Appointment list emailed to the wrong patient, deleted unread and confirmed", "Lower, if you can evidence containment"],
          ["Referral letter with a diagnosis sent to an unrelated person", "High, treat as likely notifiable unless contained"],
          ["Practice management system accessed by ransomware actors", "High, assume access until logs show otherwise"],
          ["Staff member browsing records of someone they know", "High, because of the sensitivity and the intent"],
        ],
      },
    },
    {
      h2: "Containment and evidence",
      body: [
        "Lock the affected accounts, isolate the system and preserve the logs before you restore anything. Talk to your practice software vendor about audit trails, because the logs will show who opened which record and when.",
        "If a patient's record has been sent to the wrong recipient, follow the approach in [our wrong patient page](/data-breach/wrong-patient-or-wrong-client-document-sent-by-post-or-portal) for retrieval and written confirmation.",
      ],
    },
    {
      h2: "Notification and other duties",
      body: [
        "If the serious harm test is met and not removed by remedial action, notify the OAIC and the affected patients. For patients the notice should describe the information in plain terms, say what you are doing and recommend steps such as watching for scams that use their health details. Our page on [the notice to individuals](/data-breach/notifying-affected-individuals-sample-wording) sets out the content.",
        "Other duties may run alongside. If your clinic is registered in the My Health Record system, there are separate reporting requirements for incidents involving that system, which the OAIC explains. Your state or territory may have its own health records law, and your professional body or insurer may expect to hear of the incident. Check each of them.",
      ],
    },
    {
      h2: "Keep patients' trust",
      body: [
        "Patients forgive an incident faster than they forgive silence. Brief reception staff on what to say, offer a direct phone line for questions and record the contacts you receive in your register.",
      ],
    },
  ],
  checklistHeading: "Clinic records breach checklist",
  checklist: [
    "Isolate the affected system or account and preserve its logs.",
    "Identify which patient records were involved and what each record contained.",
    "Check whether any record includes mental health, sexual health or other highly sensitive notes.",
    "Ask your software vendor for audit trail reports covering the incident window.",
    "Apply the serious harm test and write down the reasons.",
    "Notify the OAIC and the affected patients if the breach is eligible.",
    "Check whether My Health Record, your insurer or your professional body also needs to be told.",
    "Brief reception staff on what to say and who handles questions.",
    "Record every patient contact in your register.",
    "Fix the control that failed and train staff on the change.",
  ],
  faqs: [
    { q: "Is every health information breach notifiable?", a: "No. The test is whether serious harm is likely and not removed by remedial action. Health information weighs heavily, but a fast, evidenced recovery can still lead to a not notifiable conclusion." },
    { q: "Are paper files covered?", a: "Yes. The Privacy Act covers personal information however it is held, so a lost or misplaced paper file can be an eligible data breach." },
    { q: "Does the exemption for small businesses apply to a part time clinic?", a: "Not where the business provides a health service and holds health information. The exemption does not remove those businesses from the Act." },
    { q: "Do I tell the patient who received the wrong letter?", a: "Yes, if the breach is eligible. The affected individual is the patient whose information was disclosed, so they must be told in the form the Act requires." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC and section 6D (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/data-breach/wrong-patient-or-wrong-client-document-sent-by-post-or-portal", "/questions/do-i-need-consent-to-collect-health-information", "/data-breach/notifying-affected-individuals-sample-wording", "/templates/data-breach-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
