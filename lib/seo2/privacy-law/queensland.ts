import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "queensland",
  label: "Queensland",
  title: "Queensland Privacy Law for Small Business",
  metaDescription: "Which privacy laws apply to a small Queensland business: the federal Privacy Act, the Information Privacy Act 2009 for government work, and recording rules.",
  h1: "Privacy law in Queensland for small business",
  intro: [
    "For most private businesses in Queensland, the privacy law that matters is the federal Privacy Act 1988, not a state Act. Queensland's Information Privacy Act 2009 governs government agencies, and it reaches a private business only when that business is contracted to provide services to an agency. The state's Invasion of Privacy Act 1971 separately restricts recording private conversations.",
    "This page separates the three, says which parts bind a private small business, and names the regulator you would deal with in each case. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The federal Privacy Act is your starting point",
      body: [
        "Queensland has no general private sector privacy statute. A Queensland business is covered by the Privacy Act 1988 if it has annual turnover above AU$3 million, or if it falls into one of the categories that the small business exemption in section 6D leaves out. Those categories include providing a health service and holding health information, disclosing personal information about another individual for a benefit, service or advantage, collecting personal information from someone else in return for a benefit, being a contracted service provider for a Commonwealth contract, and being a credit reporting body. A business related to a larger body corporate is also outside the exemption.",
        "If one of those applies, you must follow the Australian Privacy Principles and the notifiable data breaches scheme, and your regulator is the Office of the Australian Information Commissioner (OAIC). If none applies, the Act generally does not bind you, though a clearly expressed privacy policy is still good practice and customers, platforms and larger clients often ask for one.",
      ],
    },
    {
      h2: "The Information Privacy Act 2009 (Qld): government, and those who work for it",
      body: [
        "The Information Privacy Act 2009 binds Queensland public sector agencies. The Act defines an agency as a Minister, a department, a local government or a public authority. Agencies must comply with the Queensland privacy principles, and chapter 3A requires an agency to assess and notify eligible data breaches affecting personal information it holds. The Act's regulator is the Office of the Information Commissioner (OIC).",
        "A private business is drawn in through contracts. Under sections 34 and 35, when an agency enters a service arrangement with an outside provider to perform the agency's functions, it must take all reasonable steps to bind that provider to the privacy principle requirements. A small Queensland business that provides services to a council, a department or a public authority should read its contract for a privacy clause, because the provider can become a bound contracted service provider for the information it handles under that arrangement.",
        "Individuals can complain about an agency or a bound provider. The entity has 45 business days to respond to a privacy complaint, and after that the complainant can take it to the Information Commissioner.",
      ],
    },
    {
      h2: "Recording conversations: the Invasion of Privacy Act 1971",
      body: [
        "Section 43 of the Invasion of Privacy Act 1971 makes it an offence to use a listening device to overhear, record, monitor or listen to a private conversation, with a maximum penalty of 40 penalty units or two years in prison. The offence does not apply to a person who is a party to the conversation, and other exceptions exist. That is why recording your own phone call with a customer is treated differently from placing a recorder in a room to capture others.",
        "The party exception is narrow in what it permits afterwards. Publishing or passing on a recording can raise separate rules, and the federal statutory tort for serious invasions of privacy, which started in 2025, adds civil risk where someone's privacy is seriously invaded intentionally or recklessly. Get advice before recording staff meetings, installing audio in a workplace or using call recording software that captures third parties.",
      ],
    },
    {
      h2: "Health, workplaces and other Queensland-specific points",
      body: [
        "Queensland has no private sector health records statute of the kind found in New South Wales, Victoria and the Australian Capital Territory. A private clinic in Queensland is therefore governed by the federal Act, which treats a health service provider as covered whatever its turnover. Public hospitals and health services sit under the Hospital and Health Boards Act 2011, which has its own confidentiality duties.",
        "Unlike New South Wales and the ACT, Queensland has no standalone workplace surveillance Act. Monitoring staff email or devices is still constrained by the Privacy Act where it applies, by the listening device rules above and by your employment obligations, so tell staff what you monitor and why in writing.",
      ],
    },
  ],
  checklistHeading: "Queensland small business privacy checklist",
  checklist: [
    "Work out your turnover and test your business against each exception in section 6D of the Privacy Act, in writing, and keep the note.",
    "If the Privacy Act applies, publish a privacy policy that covers the APP 1.4 matters and name a contact for requests and complaints.",
    "If you hold health information, treat yourself as covered from the first patient, whatever your size.",
    "Check every contract with a Queensland department, council or public authority for a privacy or information security clause.",
    "Where a contract binds you to the Queensland privacy principles, map the personal information you handle for that agency and keep it separate from your other records.",
    "Write a short breach plan that names who assesses an incident, and follow the agency's reporting instructions if the data is theirs.",
    "Do not record conversations you are not part of, and ask a lawyer before using call recording or audio monitoring.",
    "Tell staff in writing what email, device and camera monitoring you do and why.",
    "Keep records of where customer data is stored and which suppliers can reach it, including overseas providers.",
    "Review this list each year and after any new government contract.",
  ],
  faqs: [
    {
      q: "Does the Information Privacy Act 2009 apply to my private business?",
      a: "Not directly. It binds agencies. It can reach you if you have a service arrangement with an agency and the agency has bound you to the privacy principle requirements, in which case it applies to the information you handle for that agency.",
    },
    {
      q: "Who do I complain to about a Queensland business misusing my information?",
      a: "For a private business covered by the federal Act, complain to the business first, then to the OAIC. For a Queensland government agency, complain to the agency first and then to the Office of the Information Commissioner after the 45 business day response period.",
    },
    {
      q: "Can I record a phone call with a customer in Queensland?",
      a: "The Invasion of Privacy Act 1971 does not make it an offence for a party to the conversation to record it. The rules on what you may do with the recording are separate, so get advice before sharing or publishing it.",
    },
    {
      q: "Do I need a privacy policy if I am under AU$3 million?",
      a: "The Privacy Act requires one only of an APP entity. If you are exempt it is not a legal requirement under that Act, but contracts, platforms and clients often expect one.",
    },
  ],
  sources: [
    { label: "Information Privacy Act 2009 (Qld), Queensland Legislation", url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-2009-014" },
    { label: "Invasion of Privacy Act 1971 (Qld), Queensland Legislation", url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-1971-050" },
    { label: "Privacy Act 1988, section 6D (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "Office of the Information Commissioner Queensland", url: "https://www.oic.qld.gov.au/" },
  ],
  related: ["/privacy-act", "/privacy-act/for", "/guides/privacy-act-small-business-australia", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
