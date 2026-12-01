import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "is-a-tax-file-number-different-from-other-personal-information",
  label: "Tax file numbers and privacy",
  title: "Is a Tax File Number Different From Other Personal Info?",
  metaDescription: "Yes. A TFN has its own binding rule that applies even to small businesses exempt from the APPs. What you may ask for, use, store and when to destroy it.",
  h1: "Is a tax file number different from other personal information?",
  intro: [
    "Yes, in three ways that matter to a small business. A tax file number (TFN) is handled under its own legally binding instrument, the Privacy (Tax File Number) Rule 2015, which sits beside the Australian Privacy Principles and does not depend on them. That rule applies to anyone who holds TFN information, so a small business with turnover under $3,000,000 that is exempt from the APPs is still bound by it. And a breach of the rule has its own consequences, including offences under the Taxation Administration Act 1953.",
    "If you run payroll, you hold TFNs. This page explains what the rule lets you do with them, how it differs from the ordinary personal information rules, and what to change in a typical small business.",
  ],
  sections: [
    {
      h2: "Who the TFN rule binds",
      body: [
        "Section 11 of the Privacy Act treats any person who is in possession or control of a record containing tax file number information, lawfully or unlawfully, as a file number recipient. Section 18 says a file number recipient must not breach a rule issued under section 17, and section 13(4) makes a breach of the rule an interference with the privacy of the individual. The OAIC puts it simply: any individual, organisation or agency allowed to ask for your TFN must follow the TFN Rule, and must not record, collect, use or pass on a TFN unless taxation, personal assistance or superannuation law allows it.",
        "The small business exemption in section 6D takes a business out of the APPs. It does not remove it from the file number recipient provisions, which are separate sections. The rule covers TFN information about individuals, meaning natural persons, and the Rule's own overview says it does not apply to company, trust or partnership TFNs, although the Taxation Administration Act protects all TFNs.",
      ],
    },
    {
      h2: "How it differs from ordinary personal information",
      body: [
        "With ordinary personal information, APP 3 asks whether collection is reasonably necessary for your functions, and APP 6 lets you use it for related purposes people would reasonably expect. The TFN rule is stricter and narrower. The table compares the two.",
      ],
      table: {
        caption: "Ordinary personal information and TFN information",
        head: ["Question", "Ordinary personal information (APPs)", "TFN information (TFN Rule)"],
        rows: [
          ["Why may you collect it?", "Where reasonably necessary for your functions or activities.", "Only for a purpose authorised by taxation, personal assistance or superannuation law."],
          ["What must the person be told?", "Matters in APP 5.2 at or before collection.", "The law that authorises the request, the purpose, that declining is not an offence, and what follows if they decline."],
          ["May you use it for something else?", "Yes, for related purposes the person would reasonably expect, or with consent.", "No. Use and disclosure only for those legal purposes, or to give it back to the person."],
          ["Can you use it to confirm identity?", "Often yes, with care.", "No. It must not be used as part of a national identification system, and the OAIC says it cannot confirm identity for renting or opening an account."],
          ["Who may see it?", "Staff with a work reason, under APP 11.", "Access restricted to people who need it for tax, super or assistance purposes."],
          ["When must you destroy it?", "When no longer needed and no law requires retention.", "When it is no longer required by law to be retained or necessary for the legal purpose: destroy or permanently de-identify."],
        ],
      },
    },
    {
      h2: "What a business must do under the rule",
      body: [
        "When you ask for a TFN, take reasonable steps to ensure the manner of collection does not unreasonably intrude, and that you only request what is necessary and relevant to the legal purpose. Take reasonable steps to protect TFN information from misuse, loss and unauthorised access, use, modification or disclosure, and to restrict access to people who handle it for the legal purposes. Take reasonable steps to ensure staff who collect or access TFNs know the circumstances in which you may collect them, the prohibitions on use and disclosure, and the penalties.",
        "A person is not legally obliged to give you their TFN, and the OAIC notes that there may be financial consequences, such as being taxed at the highest marginal rate. If a person hands you a document that happens to show a TFN for an unrelated purpose, they may remove it, and if they do not, you must not use or disclose that TFN or record it in a way that is inconsistent with the Rule or the Taxation Administration Act.",
      ],
    },
    {
      h2: "Breaches and data breach notification",
      body: [
        "Sections 8WA and 8WB of the Taxation Administration Act make an unauthorised requirement or request for a TFN to be quoted, and the unauthorised recording, maintaining of a record, use or disclosure of an individual's TFN, offences unless an exception applies. The Rule's overview says the penalties include imprisonment and monetary fines. Part IIIC of the Privacy Act also extends the notifiable data breach scheme to a file number recipient holding TFN information, with the 30-day assessment window in section 26WH, so a loss of, or unauthorised access to, TFN information that is likely to cause serious harm is notifiable even for a business that is otherwise outside the APPs.",
      ],
    },
  ],
  checklistHeading: "TFN handling checklist",
  checklist: [
    "List every place a TFN sits: payroll software, paper declarations, email attachments, scanned forms and backups.",
    "Collect TFNs only for tax, super or payment purposes, on the standard declaration, never as a general ID.",
    "Give the staff member the legal basis, purpose and consequences of declining on the form or alongside it.",
    "Restrict TFN fields in payroll software to the people who run pay and super.",
    "Remove TFNs from email threads and shared drives, and set a rule that nobody emails a TFN in plain text.",
    "Train the staff who handle TFNs on the Rule and on the offences in the Taxation Administration Act.",
    "If someone's document includes a TFN you did not need, redact it before filing.",
    "Destroy or permanently de-identify TFN records once the law no longer requires you to keep them.",
    "Add TFN files to the data breach response plan so a loss is assessed within 30 days.",
  ],
  faqs: [
    {
      q: "Can I ask a customer for their TFN?",
      a: "Only if a taxation, superannuation or personal assistance law authorises you to ask. A normal sale or booking does not, so ask the ATO if a client says you need it.",
    },
    {
      q: "Can I keep a copy of an employee's TFN declaration?",
      a: "You may keep what the law requires for as long as it requires it. The Rule says to destroy or permanently de-identify TFN information once retention is no longer required or necessary, so set a retention date.",
    },
    {
      q: "Does the small business exemption cover TFNs?",
      a: "No. The exemption relates to the APPs. The TFN Rule binds every file number recipient and a breach is an interference with privacy under section 13(4).",
    },
    {
      q: "Can I use a TFN to verify who someone is?",
      a: "No. The OAIC says a TFN cannot be used to confirm identity, and the Rule says it must not be used as part of a national identification system.",
    },
  ],
  sources: [
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
    { label: "Privacy Act 1988, sections 6D, 11, 13, 18 and Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Your tax file number", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/your-personal-information/your-tax-file-number" },
  ],
  related: ["/questions/does-the-privacy-act-apply-under-3-million-turnover", "/questions/what-is-a-notifiable-data-breach", "/questions/how-long-to-keep-customer-records-australia", "/templates/data-breach-response-plan-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
