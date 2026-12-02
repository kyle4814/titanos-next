import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-for-medical-and-allied-health-practices",
  label: "Cyber insurance for clinics",
  title: "Cyber Insurance for Medical and Allied Health Practices",
  metaDescription: "Why health information raises cyber risk for GP, dental and allied health practices, what cover to ask about, and how Privacy Act duties sit alongside it.",
  h1: "Cyber insurance for medical and allied health practices",
  intro: [
    "A clinic holds some of the most sensitive records a business can keep: diagnoses, medications, referrals and identity details, often over many years. Under the Privacy Act, health information is a kind of sensitive information, and a breach of it is more likely to cause serious harm to the person than most other data. That shapes both the risk and what you should ask of a policy.",
    "This page is for practice owners and managers. TITANOS does not sell insurance or give financial product advice. It is general information, not insurance, clinical or legal advice, and your policy wording and professional obligations apply. Speak to a licensed broker for cover decisions.",
  ],
  sections: [
    {
      h2: "Why health practices carry extra risk",
      body: [
        "The Privacy Act applies to all private sector health service providers, whatever their turnover, because they sit outside the small business exemption. That is true for GPs, dentists, physiotherapists, psychologists and many other providers that hold health information and provide a health service. Our page on [consent to collect health information](/questions/do-i-need-consent-to-collect-health-information) covers the collection side.",
        "The data also has long shelf life. A stolen bank card can be cancelled, but a treatment history cannot. That raises the consequence of a breach and the weight an insurer may give your controls.",
      ],
    },
    {
      h2: "What to look for in a policy",
      body: [
        "Start with the sections that matter after a health data breach: forensic investigation, notification costs, legal advice, regulatory defence and restoration of records. Then look at business interruption, since a clinic that cannot open its practice management system cannot see patients. Check whether the policy defines personal information in a way that clearly includes health records.",
        "Check how the policy treats patient care. Cyber cover generally responds to data and system events, while a claim about clinical care sits under your professional indemnity or medical indemnity cover. Do not assume one replaces the other, and ask how a breach that delays treatment would be treated.",
      ],
    },
    {
      h2: "Duties that sit alongside the policy",
      body: [
        "A practice must take reasonable steps to protect personal information under Australian Privacy Principle 11, and must follow the notifiable data breach scheme if an eligible breach occurs. Many states and territories also have health records laws, such as Victoria's Health Records Act 2001, which add duties on handling health information. A [data breach response plan](/templates/data-breach-response-plan-template) written before an incident saves time when it counts.",
        "Insurance may help pay costs, but the notice to the OAIC and to affected patients remains your responsibility, and an insurer cannot make that decision for you.",
      ],
    },
    {
      h2: "Controls insurers often ask clinics about",
      body: [
        "Expect questions on MFA for email and remote access, backups that are kept separate and tested, patching of the practice management system and of the operating systems on reception and consulting room machines, staff training, and how you handle third parties such as billing, pathology and cloud providers. Shared logins on reception computers and old unsupported machines in consulting rooms are common gaps.",
        "Check also how patients' records are sent by email or portal. Wrong-recipient errors are a frequent source of breaches, and our page on [wrong patient or wrong client documents](/data-breach/wrong-patient-or-wrong-client-document-sent-by-post-or-portal) describes the pattern.",
      ],
    },
    {
      h2: "Keep clinical and security records apart",
      body: [
        "Evidence for the insurer should describe controls, not patient content. Export account and patch reports without patient data, and keep them in a folder separate from clinical records.",
      ],
    },
  ],
  checklistHeading: "Prepare a clinic for a cyber insurance application",
  checklist: [
    "List the systems that hold patient records, including cloud and backup copies.",
    "Confirm MFA on email, the practice management system and remote access.",
    "Replace shared logins on reception and consulting room computers.",
    "Check that backups are kept separately and test a restore of the records system.",
    "Record patch status for the practice software and every operating system.",
    "List the suppliers that touch patient data and their security terms.",
    "Write a breach response plan with named roles and the OAIC notice steps.",
    "Ask your broker how the policy treats a breach that delays patient care.",
    "Confirm your professional or medical indemnity cover is separate and current.",
    "Train all staff and keep the attendance record.",
  ],
  faqs: [
    { q: "Is a small clinic covered by the Privacy Act?", a: "Generally yes. Private sector health service providers are covered whatever their turnover. Check the OAIC's guidance for your situation, because the rules for particular activities and for state agencies differ." },
    { q: "Does medical indemnity insurance cover a data breach?", a: "Do not assume so. Medical and professional indemnity policies are designed for claims about clinical care and professional services, and many exclude or limit data and cyber events. Ask your insurer or broker to confirm in writing." },
    { q: "Do we have to notify patients after a breach?", a: "If the breach is an eligible data breach, the scheme requires notice to the OAIC and to affected individuals. Health information is more likely to meet the serious harm test, so assess promptly and keep a record of your reasoning." },
    { q: "Can our practice management vendor's insurance protect us?", a: "Not by itself. A vendor's policy protects the vendor, and your contract sets what the vendor owes you. Ask the vendor about its security and breach duties and keep your own cover." },
  ],
  sources: [
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "Health Records Act 2001 (Victoria)", url: "https://www.legislation.vic.gov.au/in-force/acts/health-records-act-2001" },
  ],
  related: ["/cyber-insurance", "/questions/do-i-need-consent-to-collect-health-information", "/data-breach/wrong-patient-or-wrong-client-document-sent-by-post-or-portal", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
