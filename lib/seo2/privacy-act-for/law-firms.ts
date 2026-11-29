import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "law-firms",
  label: "Law firms",
  title: "Privacy Act for Law Firms in Australia",
  metaDescription: "Whether the Privacy Act binds your law firm depends on turnover and what you do. Client confidentiality, breach duties and AML/CTF changes for firms, explained.",
  h1: "The Privacy Act for law firms",
  intro: [
    "It depends on your firm, and the answer is not always the one partners expect. A firm with turnover of AU$3 million or less is usually outside the Australian Privacy Principles, but several common features of legal practice switch the Act back on. Even where it does not apply, your conduct rules already impose a confidentiality duty that is stricter than most of the Principles.",
    "This page sets out the exceptions that matter to a firm, what a matter file really contains, how the Law Council's model conduct rules sit beside the Act, the payment fraud pattern aimed at legal practices, and the new AML/CTF duties that began for some legal work on 1 July 2026.",
  ],
  sections: [
    {
      h2: "When a small law firm is still covered",
      body: [
        "Section 6D(1) treats a business as small when its annual turnover for the previous financial year is AU$3 million or less. Section 6D(4) then lists who is not a small business operator whatever the turnover. For law firms the live ones are a firm that discloses personal information about someone to anyone else for a benefit, service or advantage (6D(4)(c)), a firm that is a contracted service provider for a Commonwealth contract (6D(4)(e)), and a body corporate related to a larger business (6D(9)).",
        "The Commonwealth contract limb catches firms on government panels, and it applies to the firm whether or not it is a party to the contract.",
        "A sole practitioner under the threshold, with no panel work and no referral fees for client details, is generally outside the APPs. Clients will still expect you to protect their files.",
      ],
    },
    {
      h2: "What a matter file holds",
      body: ["A legal file is dense with the categories the Act treats most seriously, often several at once."],
      bullets: [
        "Identity and contact details, copies of passports and licences, tax file numbers, bank and trust account details.",
        "Health information in personal injury, wills and estates, guardianship and employment matters.",
        "Criminal history and charge details in criminal and migration work, which count as sensitive information.",
        "Family law affidavits that name children, ex-partners and third parties who never became your clients.",
        "Opposing parties' and witnesses' details, which you collected without their involvement.",
      ],
    },
    {
      h2: "Conduct rules, privilege and the Act together",
      body: [
        "Rule 9.1 of the Australian Solicitors' Conduct Rules stops a solicitor disclosing information confidential to a client, acquired during the engagement, beyond people inside the practice or engaged to deliver the service. Rule 9.2 lists the exceptions, such as client authority, disclosure compelled or permitted by law, and disclosure to the practice's insurer. The rules are adopted in each jurisdiction, so read your own version.",
        "Where the Act applies, APP 12 gives an individual access to information you hold about them. APP 12.3(d) lets an organisation refuse where the information relates to existing or anticipated legal proceedings between the entity and the individual and would not be accessible through discovery. That is narrower than client privilege, so do not treat it as a general shield.",
        "Retention shows how the layers meet. Rule 14.2 allows destruction of client documents seven years after the engagement ends unless instructions or legal obligations say otherwise (it does not reach safe custody documents, which need written client instructions), while APP 11.2 requires reasonable steps to destroy or de-identify information you no longer need, unless a law requires you to keep it. A written retention schedule answers both.",
      ],
    },
    {
      h2: "Payment redirection and the breach clock",
      body: [
        "The ASD's Australian Cyber Security Centre has warned that criminals target property transactions and single out conveyancing lawyers, impersonating them to send clients new bank details. It advises confirming any change of bank details using a known phone number and turning on multi-factor authentication for email.",
        "If personal information is accessed or disclosed without authority and serious harm is likely, Part IIIC of the Act requires an assessment within 30 days and notice to the OAIC and affected people. Your professional obligations to tell clients may arrive sooner, so decide in advance who makes the call.",
        "Since June 2025 an individual can also sue for a serious invasion of privacy under the statutory tort in Schedule 2 to the Act, which applies to any person who intentionally or recklessly intrudes on seclusion or misuses information. A staff member browsing a famous client's file is the obvious example.",
      ],
    },
    {
      h2: "AML/CTF reform for legal work",
      body: [
        "The Anti-Money Laundering and Counter-Terrorism Financing Amendment Act 2024 added a table of professional services to section 6 of the AML/CTF Act. It covers assisting with a sale or transfer of real estate, a body corporate or a legal arrangement, certain management of client money as part of a transaction, and forming companies and trusts. A firm that provides one of these becomes a reporting entity, and the main obligations applied from 1 July 2026.",
        "This links back to privacy. Section 6E(1A) of the Privacy Act applies the Act to a small business operator that is a reporting entity, for its AML/CTF activities, as if it were an organisation. Identification records you collect for those obligations are therefore handled under the APPs even in a firm that is otherwise exempt.",
      ],
    },
  ],
  checklistHeading: "Law firm privacy checklist",
  checklist: [
    "Work out your position: turnover, Commonwealth contracts, referral arrangements and any related larger business. Write the answer down with the date.",
    "Map where client data lives: practice management system, email, document store, phones, barristers' briefs and offsite archives.",
    "Turn on multi-factor authentication for email, practice management and document storage, and give each person a separate login.",
    "Restrict matter access by team, switch on access logs, and review who opened sensitive files such as family law and estates.",
    "Adopt a rule for changed bank details: confirm by phone to a known number before any payment or trust disbursement.",
    "Set a retention schedule that reflects rule 14.2, your state's requirements and APP 11.2, and destroy or de-identify what has expired.",
    "Check where your software and any outsourced staff hold data, because sending it overseas engages APP 8.",
    "Decide whether any AML/CTF designated service applies to your work, and if so enrol and build the program.",
    "Write a one-page breach plan with the 30-day assessment steps, who notifies the OAIC, and when clients are told.",
    "Brief new starters in week one and run a yearly refresher using a real file-handling example from the firm.",
  ],
  faqs: [
    {
      q: "Is a sole practitioner under AU$3 million exempt from the Privacy Act?",
      a: "Usually, unless an exception in section 6D(4) applies, such as a Commonwealth contract or disclosing personal information for a benefit. Professional confidentiality duties apply regardless of turnover.",
    },
    {
      q: "Does legal professional privilege override the Privacy Act?",
      a: "Not as a blanket rule. The Act has its own exceptions, including APP 12.3(d) on legal proceedings and the 'required or authorised by law' exceptions. Privilege is a separate doctrine, so take advice on a specific request.",
    },
    {
      q: "How long should we keep closed client files?",
      a: "Rule 14.2 of the model conduct rules permits destruction after seven years unless instructions or law require longer. Check your own jurisdiction's rules and any statutory minimums for particular matter types.",
    },
    {
      q: "Do the new automated decision rules matter to a law firm?",
      a: "From 10 December 2026 a privacy policy of a covered entity must describe certain computer-made decisions that significantly affect people. Most firms are unaffected, but review any tool that screens or scores clients.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, 6EA, APPs 11 and 12, Part IIIC and Schedule 2 (legislation.gov.au)", url: ACT },
    { label: "Australian Solicitors' Conduct Rules, rules 9 and 14 (Law Council of Australia)", url: "https://lawcouncil.au/policy-agenda/regulation-of-the-profession-and-ethics/australian-solicitors-conduct-rules" },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Act 2006, section 6 tables 5 and 6 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2006A00169/latest/text" },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Amendment Act 2024, Schedule 3 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00110/latest/text" },
    { label: "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "ASD's ACSC: property related business email compromise scams", url: "https://www.cyber.gov.au/about-us/alerts/property-related-business-email-compromise-scams-rising-australia" },
    { label: "Legal Services Council", url: "https://www.legalservicescouncil.org.au/" },
  ],
  related: ["/industries/law-firms", "/privacy-act", "/privacy-act/for/conveyancers", "/guides/invoice-fraud-email-scams-australia", "/products/breach-response-runbook", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
