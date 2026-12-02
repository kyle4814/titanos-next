import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "what-is-personal-information-under-the-privacy-act",
  label: "Personal information under the Privacy Act",
  title: "What Is Personal Information Under the Privacy Act?",
  metaDescription: "Personal information is anything about an identified or reasonably identifiable person, true or not. The definition, everyday examples and the grey areas.",
  h1: "What is personal information under the Privacy Act?",
  intro: [
    "Personal information is information or an opinion about an identified individual, or an individual who is reasonably identifiable, whether the information or opinion is true or not, and whether it is recorded in a material form or not. That wording is in section 6(1) of the Privacy Act 1988. It is deliberately wide, which is why a customer list, a photo, an email address and a note of a phone call can all count.",
    "The test that matters in practice is whether a person could reasonably be identified from the information, on its own or with other information you hold or can easily get. This page sets out the definition, everyday examples, the grey areas such as IP addresses and de-identified data, and what the label changes for your business. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Reading the definition",
      body: [
        "Three phrases do most of the work. First, information or an opinion: a manager's assessment of a worker is as much personal information as a date of birth. Second, identified or reasonably identifiable: a name is the obvious case, but a combination of details can also single someone out. Third, true or not: a wrong address on a file still counts, and the person can ask for it to be corrected.",
        "The OAIC's guidance says identifiability depends on context, including who holds the data and what other information they can reach. A postcode alone is rarely enough. A postcode, an age, an occupation and a rare medical condition together may be.",
      ],
    },
    {
      h2: "Everyday examples",
      body: [
        "Most small businesses hold more personal information than they notice. It sits in email inboxes, booking systems, accounting packages, photos and shared drives, as well as in the customer database.",
      ],
      bullets: [
        "Names, addresses, phone numbers and email addresses.",
        "Dates of birth, driver licence and passport details.",
        "Photos, video footage and voice recordings of identifiable people.",
        "Employment details, performance notes and references.",
        "Purchase history, account numbers and payment details.",
        "Opinions, such as a written complaint about a named person.",
        "Online identifiers such as a customer account name, where it can be linked to a person.",
      ],
    },
    {
      h2: "Grey areas that cause confusion",
      body: [
        "An IP address, device ID or cookie is not automatically personal information, but it can become so when it is linked to an account or combined with other data. Business contact details can be personal information when they identify an individual, such as a sole trader's name and mobile number.",
        "De-identified information is not personal information, but only if the risk of re-identification is low in the context where it is held. Removing a name from a table that still lists a rare suburb, job title and date of birth is not de-identification. The OAIC notes that the reasonableness test looks at who might try, with what means.",
      ],
      table: {
        caption: "Typical items and how they are usually treated",
        head: ["Item", "Usually personal information?", "Why"],
        rows: [
          ["Customer name and email", "Yes", "Identifies the individual directly"],
          ["Anonymous survey with no identifiers", "No", "Nobody can reasonably be identified"],
          ["IP address in a log", "Depends", "Only if linked to something that identifies the person"],
          ["Staff performance note", "Yes", "An opinion about an identified person"],
          ["Aggregate sales totals", "No", "Not about an individual"],
        ],
      },
    },
    {
      h2: "What the label changes",
      body: [
        "When something is personal information, the Australian Privacy Principles govern how you collect, use, disclose, store and correct it, if the Act applies to your business. The category also sets the scope of the notifiable data breaches scheme, because a breach involves personal information. See [what the 13 principles ask](/questions/what-are-the-australian-privacy-principles) for the obligations that follow.",
        "A subset, sensitive information, gets stronger protection. [Sensitive information](/questions/what-is-sensitive-information-under-the-privacy-act) includes health details and biometric data, and needs more care at collection.",
      ],
    },
  ],
  checklistHeading: "Finding the personal information you hold",
  checklist: [
    "List every system that stores information about people, including email and chat.",
    "Walk through paper files, diaries and notebooks as well as software.",
    "Mark which fields identify a person on their own, such as name, email or licence number.",
    "Mark which fields identify someone only when combined, such as postcode and date of birth.",
    "Note any health, biometric or other sensitive fields and who can see them.",
    "Check shared drives and old exports for copies nobody remembers.",
    "Record why you collect each type, and delete what has no purpose.",
    "Check whether data you call anonymous could be traced back with other records.",
    "Review the list every year and when you add a new tool.",
  ],
  faqs: [
    {
      q: "Is an email address personal information?",
      a: "Usually yes, if it identifies a person, such as a name in the address. A generic role address like sales may not, but a person behind it might be reasonably identifiable in context.",
    },
    {
      q: "Does information have to be true to count?",
      a: "No. The definition covers information or an opinion whether or not it is true.",
    },
    {
      q: "Is information about a company personal information?",
      a: "Not on its own, because the Act is about individuals. A sole trader's details are about a person, so they may count.",
    },
    {
      q: "Is de-identified data exempt?",
      a: "It is outside the definition if people cannot reasonably be re-identified. Weak de-identification still leaves personal information.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 6(1) definitions (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles guidelines", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/questions/what-is-sensitive-information-under-the-privacy-act", "/questions/what-are-the-australian-privacy-principles", "/questions/is-a-tax-file-number-different-from-other-personal-information", "/questions/do-i-need-a-privacy-policy", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
