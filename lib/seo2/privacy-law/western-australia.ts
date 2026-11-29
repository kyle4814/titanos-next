import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "western-australia",
  label: "Western Australia",
  title: "Western Australia Privacy Law for Small Business",
  metaDescription: "Privacy law for a Western Australian business: the federal Privacy Act, the new state PRIS Act for government contractors, and the WA recording offence.",
  h1: "Privacy law in Western Australia for small business",
  intro: [
    "A private business in Western Australia is regulated for privacy by the federal Privacy Act 1988, not by the state's new Privacy and Responsible Information Sharing Act 2024 (the PRIS Act). The PRIS Act protects personal information handled by public entities, Ministers, Parliamentary Secretaries and contracted service providers to public entities. It reaches a private firm only when that firm holds a State services contract that says so.",
    "Western Australia also has one of the strictest recording rules in the country, because its Surveillance Devices Act 1998 restricts a participant in a conversation from recording it. This page covers all three layers, with the dates the PRIS Act started to apply. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Layer one: the federal Privacy Act",
      body: [
        "Western Australia has no general privacy statute for the private sector. A WA business falls under the Privacy Act if its annual turnover is above AU$3 million, or if it fits an exception to the small business exemption, such as providing a health service, trading in personal information or holding a Commonwealth contract. If you are covered, the Australian Privacy Principles, the notifiable data breaches scheme and the Office of the Australian Information Commissioner (OAIC) apply to you.",
        "If you are not covered, the state's PRIS Act does not fill the gap. It was written for the public sector, so a Perth retailer or a Bunbury trades business with a small turnover will usually have no privacy statute to follow, only the recording rules and any customer contracts.",
      ],
    },
    {
      h2: "Layer two: the PRIS Act and who it binds",
      body: [
        "The PRIS Act 2024 sets 11 Information Privacy Principles (IPPs) in Schedule 1: collection, use and disclosure, information quality, information security, openness and transparency, access and correction, unique identifiers, anonymity, disclosures outside Australia, automated decision-making, and de-identified information. An individual who thinks an IPP entity has interfered with their privacy can complain in writing to the Information Commissioner (section 82).",
        "The Office of the Information Commissioner (OIC) was established on 1 July 2025. Its guidance says most privacy provisions, including the IPPs, start on 1 July 2026, and that the notifiable information breach scheme in Part 2 Division 6 starts on 1 January 2027. The official compilation of the Act as at 1 July 2026 still marks that Division as not yet in operation, which matches the later date. Four principles (collection, unique identifiers, anonymity and automated decision-making) apply only to information collected on or after 1 July 2026.",
      ],
    },
    {
      h2: "When a private business is caught: State services contracts",
      body: [
        "Under section 8, a State services contract is one where a public entity engages an outside party to provide services to it or to others on its behalf. Both the contractor and any subcontractor count as contracted service providers.",
        "Sections 129 and 130 then say the privacy obligations flow down only if the contract includes a provision to that effect. If it does, the IPPs apply to what the provider does for the purposes of the contract in the same way as they would apply to the public entity, and IPP 6 (access and correction) applies to information the provider holds in connection with the services. Section 130(2) limits the reach: the principles apply to the provider only to that extent and not otherwise. Your other customers are untouched.",
        "A cleaner, a software supplier or an accounting firm working for a local government should therefore read the privacy clause, work out which records are held for the contract, and keep them identifiable.",
      ],
    },
    {
      h2: "Automated decisions and the new IPP 10",
      body: [
        "IPP 10 applies where an IPP entity uses an automated decision-making process involving personal information to make significant decisions about individuals. The entity must assess the impact of the process, having regard to harm, bias and discrimination and whether a person can ask for human intervention, and it must evaluate the process periodically. If you build or run a scoring or triage tool for a WA agency, expect the contract to pass those duties to you.",
      ],
    },
    {
      h2: "Layer three: recording conversations in WA",
      body: [
        "Section 5(1) of the Surveillance Devices Act 1998 makes it an offence to use a listening device to record a private conversation to which you are not a party, and also to record a private conversation to which you are a party. The penalty for an individual is AU$5,000 or imprisonment for 12 months, or both, and AU$50,000 for a body corporate.",
        "The participant rule in section 5(3) allows recording where each principal party consents expressly or impliedly, or where one principal party consents and the recording is reasonably necessary to protect that party's lawful interests. The Act has a matching rule for cameras in section 6. The version of the Act read for this page was the compilation as at 5 April 2023, so confirm the current text before relying on it.",
      ],
    },
  ],
  checklistHeading: "Western Australian business privacy checklist",
  checklist: [
    "Check whether any Western Australian public body contracts you to handle personal information, then record in writing whether the federal Privacy Act applies to you.",
    "If it applies, publish a privacy policy and name someone who handles access, correction and complaints.",
    "List every contract with a WA department, local government or other public entity and mark the ones that provide services on its behalf.",
    "In each of those contracts, find the clause that applies the PRIS Act and the IPPs, and note which records it covers.",
    "Keep records you hold for a public entity separate from your own customer records, so section 130 duties can be met without touching everything.",
    "Ask the agency how it wants breaches reported, because the PRIS breach scheme starts on 1 January 2027.",
    "Write down any automated tool that scores, ranks or screens people for an agency, and who can step in as a human reviewer.",
    "Get every party's consent before you record a call or meeting, and put a short notice at the start of recorded calls.",
    "Tell staff in writing about any camera or audio monitoring and what it is for.",
    "Review the list each year, and again whenever you win or renew a government contract.",
  ],
  faqs: [
    {
      q: "Does the PRIS Act apply to my private business?",
      a: "Not on its own. It binds public entities and Ministers. It reaches a private business only as a contracted service provider under a State services contract that applies the privacy obligations, and only for what you do under that contract.",
    },
    {
      q: "When did the PRIS Act privacy rules start?",
      a: "The Office of the Information Commissioner says most privacy provisions start on 1 July 2026, with the breach notification scheme following on 1 January 2027. Check the OIC website for the current position, because commencement is by proclamation.",
    },
    {
      q: "Can I record a customer call in Western Australia?",
      a: "Only with consent from each principal party, or where one party consents and the recording is reasonably necessary to protect that party's lawful interests. The WA rule applies even to a participant, so get advice before relying on an exception.",
    },
    {
      q: "Who handles a complaint about a WA government agency's use of my information?",
      a: "You can complain to the Information Commissioner in writing. The Commissioner may decline to deal with it if you have not first complained to the agency, so start there.",
    },
  ],
  sources: [
    { label: "Privacy and Responsible Information Sharing Act 2024 (WA), legislation.wa.gov.au", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_49691.pdf/$FILE/Privacy%20and%20Responsible%20Information%20Sharing%20Act%202024%20-%20[00-g0-03].pdf" },
    { label: "Surveillance Devices Act 1998 (WA), legislation.wa.gov.au", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html" },
    { label: "Office of the Information Commissioner WA: privacy in Western Australia", url: "https://www.wa.gov.au/organisation/office-of-the-information-commissioner/privacy-western-australia" },
    { label: "Office of the Information Commissioner WA: when privacy rights commence", url: "https://www.wa.gov.au/organisation/office-of-the-information-commissioner/understanding-my-privacy-rights-when-do-they-commence" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/queensland", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
