import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "conveyancers",
  label: "Conveyancers",
  title: "Privacy Act for Conveyancers in Australia",
  metaDescription: "Conveyancers hold identity documents, bank details and finance records. How the Privacy Act, identity checks, settlement fraud and AML/CTF duties fit together.",
  h1: "The Privacy Act for conveyancers",
  intro: [
    "A conveyancer holds some of the most useful data a criminal could want: certified identity documents, bank account details, finance approvals and the exact date money will move. Whether the Privacy Act's APPs bind you depends on turnover and a few exceptions, but the AML/CTF reforms that began on 1 July 2026 can bring parts of the Act back in even for a small practice.",
    "This page covers the records a conveyancing practice keeps, how identity verification rules and privacy retention rules pull in different directions, the settlement payment fraud pattern the ASD has flagged, and a checklist for a small practice.",
  ],
  sections: [
    {
      h2: "Is a small conveyancing practice covered?",
      body: [
        "Under section 6D(1) a business with annual turnover of AU$3 million or less in the previous financial year is a small business, and a small business operator is generally outside the APPs. Section 6D(4) removes that protection if the operator discloses personal information about another individual to anyone else for a benefit, service or advantage, or provides a benefit to collect personal information from someone else. Section 6D(7) says disclosure with the individual's consent, or as required or authorised by legislation, does not count.",
        "That detail matters for referral arrangements. A conveyancer who passes client details to a broker, mover or utility connection service in return for a fee should get clear, recorded consent first. Sending details to the lender, the other side's representative or a land registry because the transaction requires it is a different matter.",
        "Separately, section 6E(1A) applies the Act, as if you were an organisation, to the activities of a small business operator that is a reporting entity under the AML/CTF Act, to the extent those activities relate to that Act.",
      ],
    },
    {
      h2: "What a conveyancing file holds",
      body: ["The file is built around identity and money, which is why it is both well documented and attractive to attackers."],
      bullets: [
        "Copies of passports, licences and other documents taken during identity verification, often with photographs.",
        "Bank details for deposits, settlement and the proceeds of sale, plus loan and approval letters.",
        "Contracts, title searches, tax and duty information, relationship or family court details where a transfer follows a separation, and powers of attorney.",
        "Estate documents and health related details where a property passes through a deceased estate or guardianship.",
      ],
    },
    {
      h2: "Identity checks versus data minimisation",
      body: [
        "In electronic conveyancing, the Model Participation Rules published by ARNECC require a subscriber to take reasonable steps to verify a person's identity. Applying the Verification of Identity Standard satisfies that rule, and the Standard calls for a face-to-face interview, sighting original documents and retaining copies of the documents produced. Rule 6.6 requires evidence supporting a registry instrument to be kept for at least seven years from lodgement. These are the rules as published in version 7; confirm the version your jurisdiction currently applies.",
        "APP 11.2 pulls the other way: once you no longer need personal information for any permitted purpose, and no Australian law or tribunal order requires you to keep it, you must take reasonable steps to destroy or de-identify it. The reconciliation is a retention schedule that keeps required evidence for the required period, holds it encrypted with restricted access, and destroys everything else at the end. Copies kept in email inboxes and phone galleries fall outside that discipline, so move them.",
        "If you use an offshore assistant or a cloud tool hosted overseas, APP 8.1 requires reasonable steps to ensure the overseas recipient does not breach the APPs, and the Act can treat their breach as yours.",
      ],
    },
    {
      h2: "Settlement fraud and the breach scheme",
      body: [
        "The ASD's Australian Cyber Security Centre reports cybercriminals targeting the property sector with business email compromise, impersonating conveyancers and lawyers or sellers and inserting new bank details for settlement. It notes that if a criminal posing as a seller asks for details to be updated, a settlement agent may change them in the system, so the fraud is carried out through a secure platform. It recommends verifying changes by calling a known number and securing email with multi-factor authentication.",
        "If criminals read your mailbox, the notifiable data breaches scheme is likely engaged. Part IIIC applies where there is unauthorised access to personal information and serious harm to an individual is likely, and it requires an assessment within 30 days, with notice to the OAIC and those affected when the threshold is met. Settlement details and identity documents are the kind of information likely to meet it.",
      ],
    },
    {
      h2: "AML/CTF duties from 1 July 2026",
      body: [
        "Table 6 in section 6 of the AML/CTF Act lists professional services including assisting a person to plan or execute a sale, purchase or transfer of real estate, and receiving or holding client money as part of a transaction. Under the transitional rules, the AML/CTF program, customer due diligence, reporting and record keeping parts of the Act applied to these services from 1 July 2026, and a business that provided only these services had until 29 July 2026 to enrol.",
        "Records you keep to meet those duties are personal information, and section 6E(1A) brings them under the Privacy Act. Plan one secure location for them rather than a second set of copies.",
      ],
    },
  ],
  checklistHeading: "Conveyancer privacy checklist",
  checklist: [
    "Decide whether you are an APP entity or covered through AML/CTF reporting, and record the reasoning and date.",
    "Inventory where identity documents live: case system, shared drive, inboxes, phones and any identity agent's records.",
    "Enable multi-factor authentication on email and your case management system, and never share a login.",
    "Adopt a bank-detail rule: any change is confirmed by phoning a number you already hold before you act or tell a client to pay.",
    "Tell clients in your engagement letter that you will never email new bank details without a call.",
    "Set a retention schedule matching the seven-year evidence rule and your jurisdiction's requirements, and destroy the rest.",
    "Check any referral fee arrangement and obtain recorded consent before passing client details on.",
    "Review overseas support staff and cloud tools against APP 8.",
    "Write a short breach plan: contain, assess within 30 days, notify the OAIC and affected clients, and tell your insurer.",
    "Train staff on fake invoice and settlement-change emails each year using a real example.",
  ],
  faqs: [
    {
      q: "Can I stop keeping copies of client identity documents?",
      a: "Not where the Verification of Identity Standard or another rule requires copies or evidence to be retained. Keep what the rules require, secured, and delete what they do not.",
    },
    {
      q: "Is a small conveyancer with turnover under AU$3 million bound by the APPs?",
      a: "Usually not, unless an exception in section 6D(4) applies. Section 6E(1A) still applies the Act to AML/CTF activities if you are a reporting entity, so you may be covered in part.",
    },
    {
      q: "A client emailed new bank details. What should I do?",
      a: "Phone the client on a number you already hold before acting, and tell them to do the same for anything you send. The ASD recommends this exact check.",
    },
    {
      q: "Does the new privacy tort affect a conveyancing practice?",
      a: "It applies to any person who intentionally or recklessly intrudes on someone's seclusion or misuses information about them, and the invasion must be serious. Limit staff access to files they need.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, APPs 8 and 11, Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Act 2006, section 6 table 6 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2006A00169/latest/text" },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Amendment Act 2024, Schedule 3 Part 4 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00110/latest/text" },
    { label: "ARNECC Model Participation Rules, version 7 (rule 6.5, rule 6.6, Schedule 8)", url: "https://www.arnecc.gov.au/publications/model-participation-rules/" },
    { label: "ASD's ACSC: property related business email compromise scams", url: "https://www.cyber.gov.au/about-us/alerts/property-related-business-email-compromise-scams-rising-australia" },
    { label: "AUSTRAC: business guidance", url: "https://www.austrac.gov.au/business" },
  ],
  related: ["/privacy-act", "/privacy-act/for/law-firms", "/privacy-act/for/real-estate-agencies", "/guides/invoice-fraud-email-scams-australia", "/products/breach-response-runbook", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
