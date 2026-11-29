import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "how-long-to-keep-customer-records-australia",
  label: "How long to keep customer records",
  title: "How Long Must I Keep Customer Records in Australia?",
  metaDescription: "There is no single period. Tax and company records run 5 to 7 years, employee records 7, and privacy law says delete the rest once you no longer need it.",
  h1: "How long should I keep customer records in Australia?",
  intro: [
    "There is no one number. Keep each record for as long as a law requires it, and once you no longer need it for any lawful purpose, destroy it or remove the identifying details. That is the combined effect of Australian Privacy Principle 11.2, which requires a covered business to take reasonable steps to destroy or de-identify personal information it no longer needs, and the record-keeping duties in tax, company and employment law, which set minimum periods for particular kinds of record.",
    "The common mistake runs in both directions: businesses delete invoices their accountant needs, and they also hoard years of old enquiry forms, copies of licences and customer lists nobody will ever use. This page sets out the periods we could verify in the legislation, the principle that governs everything else and a simple schedule you can adopt.",
  ],
  sections: [
    {
      h2: "The privacy rule: delete or de-identify when the need ends",
      body: [
        "APP 11.2 applies when four things are true: you hold personal information, you no longer need it for any purpose for which you may use or disclose it, it is not a Commonwealth record and no Australian law or court order requires you to keep it. You must then take reasonable steps to destroy it or make sure it is de-identified. APP 11.3 says those steps include technical and organisational measures, which in practice means deleting from backups and cloud tools on a schedule, not just removing a file from a folder.",
        "If the Act does not cover your business because of the small business exemption, APP 11 does not bind you, but old data still creates risk. A larger pool of stored data makes any breach bigger, and our page on [what makes a data breach notifiable](/questions/what-is-a-notifiable-data-breach) explains why that matters.",
      ],
    },
    {
      h2: "Periods set by other laws",
      body: [
        "The periods below come from the legislation text on legislation.gov.au. They are minimums for the kind of record described, they can be extended by an audit, a dispute or an ongoing claim, and a law that applies to your industry may set a longer one. Ask your accountant or a lawyer about anything specific to your sector.",
      ],
      table: {
        caption: "Minimum retention periods we verified, by record type",
        head: ["Record", "Minimum period", "Where it comes from"],
        rows: [
          ["Financial records of a company", "7 years after the transactions are completed", "Corporations Act 2001, section 286(2)"],
          ["Records of a business for tax purposes", "5 years after the later of when the record was prepared or obtained or the transaction was completed, longer if an assessment period is extended", "Income Tax Assessment Act 1936, section 262A(4)"],
          ["Employee records such as pay, hours, leave and superannuation", "7 years", "Fair Work Act 2009, section 535"],
          ["Records under Schedule 1 of the Taxation Administration Act, such as PAYG withholding", "Set by that Act, so check with your tax agent", "Income Tax Assessment Act 1936, section 262A(4AAA)"],
        ],
      },
    },
    {
      h2: "Customer records the statutes do not time",
      body: [
        "Everything that is not in the table is a decision you make and defend. The reasoning is simple: keep a record while you still use it for the purpose you told the customer about, plus any period you need to answer a complaint, warranty claim or tax query, and no longer. A job quote that was never accepted needs less time than a signed service contract. A marketing list needs the opposite treatment: keep the proof of consent, and delete addresses that have unsubscribed after recording the suppression.",
        "Health service providers face extra rules. The state and territory health records laws, such as those in Victoria, New South Wales and the Australian Capital Territory, and professional board requirements set their own retention periods for clinical records, usually much longer than business records. Check your regulator, board or insurer before you set a schedule. See the page on [consent to collect health information](/questions/do-i-need-consent-to-collect-health-information).",
      ],
    },
    {
      h2: "Building a simple retention schedule",
      body: [
        "A schedule is a one-page table with four columns: the record type, where it lives, how long you keep it and why. It turns a vague intention into something you can follow and show. Add a column for who deletes it and when, set a calendar reminder each quarter, and test one deletion to see that backups and copies in other tools are also cleared. Keep the schedule consistent with your privacy policy, because the policy must describe how you hold information.",
      ],
    },
    {
      h2: "People can ask what you hold",
      body: [
        "An individual can ask for access to the personal information you hold about them, and you must respond under APP 12. Short, accurate holdings are easier to produce, check and correct. Keeping everything forever means searching everything every time.",
      ],
    },
  ],
  checklistHeading: "Retention schedule checklist",
  checklist: [
    "List every place customer and staff information lives, including email, accounting software, booking tools, phones and paper files.",
    "Group the records into types, such as invoices, quotes, enquiries, consent records, job photos and employee files.",
    "For each type, write down any legal minimum from the table above and the source.",
    "Where no legal period applies, choose a period tied to a real purpose, and write the purpose beside it.",
    "Ask your accountant to confirm the tax and company periods for your structure.",
    "If you provide a health service, confirm the clinical record period with your board, regulator or insurer.",
    "Name the person who deletes each type and the date they do it.",
    "Delete or de-identify, including in backups and connected apps, and keep a short log of what was removed.",
    "Pause deletion for any record involved in a complaint, dispute or claim, and note why.",
    "Review the schedule every year and when you adopt a new tool.",
  ],
  faqs: [
    {
      q: "Can I keep customer records forever just in case?",
      a: "If the Privacy Act covers you, APP 11.2 says you must take reasonable steps to destroy or de-identify personal information you no longer need, unless a law requires you to keep it. Keeping data without a purpose is hard to defend and raises the cost of any breach.",
    },
    {
      q: "How long should I keep invoices?",
      a: "Business tax records must be kept at least 5 years under section 262A of the Income Tax Assessment Act 1936, and company financial records 7 years under section 286 of the Corporations Act 2001. If you are a company, use the longer period unless your accountant advises otherwise.",
    },
    {
      q: "Do I have to keep job applicants' details?",
      a: "The sources on this page set no period for unsuccessful applicants. Decide on a short period, tell applicants what it is in your notice and delete on schedule.",
    },
    {
      q: "Is a deleted file in my email trash really deleted?",
      a: "Not until it is purged. Check the retention settings of your email, cloud storage and backups, because reasonable steps under APP 11.3 include technical measures.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 APP 11 and APP 12 (legislation.gov.au)", url: ACT },
    { label: "Corporations Act 2001, section 286 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A00818/latest/text" },
    { label: "Income Tax Assessment Act 1936, section 262A (legislation.gov.au)", url: "https://www.legislation.gov.au/C1936A00027/latest/text" },
    { label: "Fair Work Act 2009, section 535 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2009A00028/latest/text" },
    { label: "OAIC: APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/questions/do-i-need-a-privacy-policy", "/questions/what-is-a-notifiable-data-breach", "/guides/privacy-act-small-business-australia", "/privacy-act/small-business-exemption", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
