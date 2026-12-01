import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "can-i-keep-copies-of-staff-id-documents",
  label: "Copies of staff ID documents",
  title: "Can I Keep Copies of Staff ID Documents in Australia?",
  metaDescription: "You can check ID but should keep copies only if you can justify them. Work rights checks, APP 3, APP 9 and APP 11, and why 100 points is not an employer rule.",
  h1: "Can I keep copies of my staff's identity documents?",
  intro: [
    "You may sight identity documents when you hire, and in some cases you will need to confirm work rights, but no Australian law tells an employer to keep a photocopy of a passport or driver licence. If you do keep copies, you need a reason you can state, a secure place to hold them and a date on which you delete them. A copy of an identity document is exactly what a fraudster wants, so the safest practice is to check, record that you checked, and keep as little as you can.",
    "The rules that bear on this are scattered: the Privacy Act's collection, identifier and security principles, the Migration Act's work rights provisions, the Fair Work record-keeping regulations, and the Tax File Number Rule. This page puts them in one place and corrects the 100 points myth along the way.",
  ],
  sections: [
    {
      h2: "What you actually need to check",
      body: [
        "Section 245AB of the Migration Act 1958 makes it an offence, punishable by up to two years' imprisonment or 360 penalty units, and also a civil penalty provision, to allow an unlawful non-citizen to work. Section 245AB(2) says the contravention does not apply if you take reasonable steps at reasonable times to verify that the worker is not an unlawful non-citizen, including using a computer system prescribed by the regulations. The law asks for verification, and the evidence you need is a record that you did it. A note of who checked, on what date, which document type and what result is a sensible record of reasonable steps, and it does not require holding the document itself.",
        "The Fair Work Regulations 2009 list what an employee record must contain: the employer's name and ABN, the employee's name, full-time or part-time and permanent, temporary or casual status, start date, and then pay, overtime, leave and similar records, kept for seven years. An identity document copy is not on the list.",
      ],
    },
    {
      h2: "Privacy Act limits on what you collect and keep",
      body: [
        "Where the Privacy Act covers you, APP 3.2 limits collection to what is reasonably necessary for your functions. The OAIC's guidelines give an example directly on point: collecting everything printed on a driver licence when the purpose is only to establish that someone is 18 or over is not reasonably necessary. Apply the same reasoning to staff: if you need to confirm a right to work, you do not also need the licence number, the card number and the address.",
        "APP 11.1 requires reasonable steps to protect the information from misuse, interference, loss and unauthorised access, and APP 11.2 requires you to destroy it or de-identify it once you no longer need it and no law requires you to keep it. APP 9.1 says an organisation must not adopt a government related identifier, such as a driver licence number issued by a state authority, as its own identifier for the person, so do not use a licence number as an employee number. APP 9.2 limits its use and disclosure, with a carve-out where reasonably necessary to verify identity.",
        "Section 7B(3) exempts a private employer's act directly related to a current or former employment relationship and an employee record. That may cover some HR files, but a small business operator is outside the APPs anyway, and neither point removes the security risk. Treat the exemptions as a reason you may not be penalised, not as a reason to hold the data carelessly.",
      ],
    },
    {
      h2: "The 100 points myth",
      body: [
        "The 100 point check came from the Financial Transaction Reports Regulations 2019, which scored identification documents so a cash dealer such as a bank could be satisfied of an account signatory's identity. Under those regulations a signatory needed at least 100 points. It was never a general standard for employers, and the regulations, like the Financial Transaction Reports Act 1988, have since been repealed. Do not ask staff for 100 points of ID. Ask for the specific evidence the specific check requires.",
        "A tax file number is not an identity document either. The Privacy (Tax File Number) Rule 2015 says it must not be used as part of a national identification system, and the OAIC says it cannot be used to confirm someone's identity. See [the tax file number question](/questions/is-a-tax-file-number-different-from-other-personal-information).",
      ],
    },
    {
      h2: "If you keep copies anyway",
      body: [
        "Some employers hold copies for a licence they must show an inspector, a police check or a contractor induction. In that case keep them in a restricted folder away from general HR files, record the reason and the retention date, and delete on that date. Copies of identity documents are the sort of material that can make a breach likely to cause serious harm, which brings the notifiable data breach scheme into play. See [what a notifiable data breach is](/questions/what-is-a-notifiable-data-breach).",
      ],
    },
  ],
  checklistHeading: "Staff ID handling checklist",
  checklist: [
    "List which checks you must do for each role: right to work, licence for driving duties, licence or ticket for regulated work.",
    "Sight the original and record the date, the checker, the document type and the outcome, without copying where you can.",
    "Do not collect the licence number, card number or address unless the check needs them.",
    "Never use a licence or passport number as an employee ID or a login.",
    "If a copy is needed, store it in an encrypted, access-restricted location separate from the general personnel file.",
    "Write the reason and the deletion date next to each retained copy and delete on that date.",
    "Never keep identity documents in email, shared drives, phone camera rolls or messaging apps.",
    "Do not ask for a TFN as proof of identity.",
    "Give new starters a short notice saying what you check, why, how long you keep the record and who to ask.",
    "Review the folder every six months and shred or delete anything without a current purpose.",
  ],
  faqs: [
    {
      q: "Must I keep a copy of a passport to prove I checked work rights?",
      a: "The Migration Act asks for reasonable steps to verify, not for a copy. A dated record of the check, using the method the law points to, is better evidence than a photocopy and carries less risk.",
    },
    {
      q: "Can I keep a licence copy for insurance or audit reasons?",
      a: "If an insurer or regulator requires evidence of a licence, note the licence class, number and expiry in a register instead where that satisfies them. Copy only if they ask in writing.",
    },
    {
      q: "How long can I keep identity documents after someone leaves?",
      a: "Only as long as a law requires or you have a documented need. The Fair Work employee records are kept for seven years, but identity document copies are not on that list.",
    },
    {
      q: "Is a photo of ID sent by text message acceptable?",
      a: "Avoid it. Photos in messaging apps sit on personal devices outside your controls. Use a secure upload or sight the document in person or on video.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 7B and Schedule 1 APPs 3, 9 and 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Migration Act 1958, sections 245AB and 245AG (legislation.gov.au)", url: "https://www.legislation.gov.au/C1958A00062/latest/text" },
    { label: "Fair Work Regulations 2009, regulations 3.31 to 3.44 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2009L02356/latest/text" },
    { label: "Financial Transaction Reports Regulations 2019, 100 point verification (legislation.gov.au, repealed)", url: "https://www.legislation.gov.au/F2019L01173/latest/text" },
    { label: "OAIC: Chapter 3, APP 3 Collection of solicited personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-3-app-3-collection-of-solicited-personal-information" },
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
  ],
  related: ["/questions/how-long-to-keep-customer-records-australia", "/questions/is-a-tax-file-number-different-from-other-personal-information", "/questions/what-is-a-notifiable-data-breach", "/templates/privacy-policy-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
