import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "payroll-or-employee-records-breach",
  label: "Payroll or employee records breach",
  title: "Payroll or Staff Records Breach: TFNs and Bank Details",
  metaDescription: "Staff tax file numbers, bank details or HR files were exposed. Why this is treated seriously, what the Privacy Act requires and how to tell your employees.",
  h1: "Staff payroll or employee records were exposed: what to do",
  intro: [
    "Payroll files are some of the most useful records a criminal can obtain. A single employee record can hold a full name, home address, date of birth, tax file number (TFN) and bank account. That combination supports identity fraud, so a payroll breach is more likely to reach the serious harm threshold than most.",
    "Your staff are also the people you see every day, so how you tell them matters. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why employee records are different",
      body: [
        "The employee records exemption in the Privacy Act covers how an employer handles a current or former employee's records in relation to the employment. It does not remove the notification duty for tax file numbers, and it does not stop an attack on your systems from being a breach of the scheme for other reasons.",
        "TFN recipients are covered by the notifiable data breaches scheme even when they would otherwise sit under the AU$3 million small business threshold. The OAIC treats TFN information as high risk, and the Privacy (Tax File Number) Rule 2015 sets handling requirements for it. For other personal information the scheme binds APP entities, which generally excludes businesses under that threshold unless an exception applies, so check where you stand.",
      ],
    },
    {
      h2: "Contain and identify the source",
      body: [
        "Find out how the records left your control: a compromised payroll or accounting login, a file sent to the wrong person, a stolen device, a supplier breach or a staff member misusing access. Revoke access, reset passwords and, if a cloud payroll provider is involved, ask them for their logs.",
        "Establish which records were reached and across what period. Include former employees, contractors and job applicants if their details were held in the same system.",
      ],
    },
    {
      h2: "Assess the harm",
      body: [
        "Weigh the types of information. Bank details enable payment diversion, a TFN with a date of birth enables fraudulent tax and super claims, and copies of licences or passports enable account opening in someone's name. Health or leave records, and details about disciplinary matters, can cause humiliation and distress.",
        "Remedial action matters. If a file went to the wrong colleague who deleted it unread, harm may not be likely. If an attacker took the file, it almost certainly is.",
      ],
      table: {
        caption: "Payroll data and the harm it can enable",
        head: ["Information", "Possible harm"],
        rows: [
          ["Bank account details", "Payment diversion and fraud"],
          ["TFN with date of birth", "Fraudulent tax, super or government service claims"],
          ["Identity document copies", "Account opening or credit applications in the person's name"],
          ["Medical certificates and leave reasons", "Distress and discrimination risk"],
        ],
      },
    },
    {
      h2: "Telling staff and the regulator",
      body: [
        "If the breach is notifiable, tell each affected person directly and lodge a statement with the Office of the Australian Information Commissioner (OAIC). Give plain advice: what happened, which of their details were involved and what they can do, such as contacting their bank, watching for scam calls and considering a credit ban through the credit reporting bodies.",
        "Where TFNs were exposed, staff can also contact the Australian Taxation Office to ask about protections on their record. See the OAIC steps in our [notifiable data breach explainer](/questions/what-is-a-notifiable-data-breach).",
      ],
    },
    {
      h2: "Reduce what you hold",
      body: [
        "Keep payroll data in a system with named access, multi-factor authentication and logging. Delete records you no longer need under a [retention schedule](/templates/data-retention-and-destruction-schedule-template), and avoid storing identity copies on shared drives.",
      ],
    },
  ],
  checklistHeading: "Payroll breach checklist",
  checklist: [
    "Revoke access and reset passwords on payroll, HR and accounting systems.",
    "Work out how the records left your control and over what period.",
    "List every affected current staff member, former employee and applicant.",
    "Record which data types were involved, including TFNs and bank details.",
    "Check whether a payroll provider or other supplier holds relevant logs.",
    "Apply the serious harm test and write down the reasons.",
    "Notify affected people directly and lodge an OAIC statement if required.",
    "Give staff plain steps to protect their bank, tax and credit records.",
    "Add the event to your breach register.",
    "Tighten access, turn on MFA and delete records you no longer need.",
  ],
  faqs: [
    { q: "Does the employee records exemption mean I do not have to notify?", a: "Do not rely on it. The exemption covers certain employer handling of employee records, but tax file number information and a number of other circumstances still carry obligations. Check your situation against OAIC guidance." },
    { q: "Are tax file numbers treated differently?", a: "Yes. Organisations that hold TFNs have specific obligations under the Privacy (Tax File Number) Rule 2015, and TFN recipients are covered by the notification scheme even when they would otherwise be under the small business threshold." },
    { q: "What should I say to staff?", a: "Say what happened, what was involved, what you have done and what they can do. Use plain language, avoid speculation and give a named contact who can answer questions." },
    { q: "Do contractors and former employees count?", a: "Yes, if their personal information was exposed. Include everyone whose records sat in the affected system." },
  ],
  sources: [
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, employee records exemption guidance", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/employment-and-privacy" },
    { label: "Privacy (Tax File Number) Rule 2015", url: "https://www.legislation.gov.au/F2015L01904/latest/text" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Scamwatch, protecting your identity", url: "https://www.scamwatch.gov.au/protect-yourself" },
  ],
  related: ["/questions/is-a-tax-file-number-different-from-other-personal-information", "/questions/what-is-a-notifiable-data-breach", "/data-breach/breach-by-staff-snooping-on-records", "/templates/ndb-notification-checklist", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
