import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "australian-capital-territory",
  label: "Australian Capital Territory",
  title: "ACT Privacy Law for Small Business",
  metaDescription: "ACT privacy law for small business: health records principles with the force of law, Territory privacy principles for contractors, and workplace rules.",
  h1: "Privacy law in the ACT for small business",
  intro: [
    "The Australian Capital Territory splits privacy into two Acts. The Health Records (Privacy and Access) Act 1997 governs personal health information and its privacy principles have the force of law for any entity that holds a health record. The Information Privacy Act 2014 governs public sector agencies and the businesses that work for them under government contracts. Two further ACT laws cover surveillance of workers and the recording of conversations.",
    "This page explains how the ACT Acts fit with the federal Privacy Act 1988, which Canberra businesses must still check. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Health records: principles with the force of law",
      body: [
        "Section 5 of the Health Records (Privacy and Access) Act says the privacy principles in schedule 1 have the force of law, and section 6 says a person to whom a principle applies must not, without lawful authority, contravene it. A health service provider is any entity that provides a health service, and a record keeper is any entity with possession or control of a health record. A private practice in Canberra is both.",
        "Principle 4.1 requires a record keeper to protect records with reasonable security safeguards against loss, unauthorised access, use, modification or disclosure, and, if a record is handed to another entity, to do everything reasonably within its power to prevent misuse. A record must not be destroyed even if found inaccurate, with limited exceptions. For an adult the usual date is 7 years after a service was last provided, and for a child it is the day the consumer turns 25. Video from a security camera at the premises is carved out of that rule.",
        "Principle 4.2 requires a register of records destroyed or transferred, naming the consumer, the period covered, and the date of destruction or the receiving entity. Principle 11 deals with relocation and closure of a practice.",
      ],
    },
    {
      h2: "Complaints and offences under the Health Records Act",
      body: [
        "Part 4 lets a person complain to the commission, which the Act defines as the ACT Human Rights Commission, about a breach of the privacy principles or a refusal of access to a health record. Part 5 creates offences, including threatening someone to force consent, destroying or defacing a health record with intent, and unlawfully obtaining access. Several carry a maximum of 50 penalty units, six months in prison, or both.",
        "The Act also says nobody may ask for, give or obtain a health status report about a consumer without the consumer's consent.",
      ],
    },
    {
      h2: "The Information Privacy Act 2014: Territory privacy principles",
      body: [
        "The Information Privacy Act regulates the handling of personal information by public sector agencies and contracted service providers. It deliberately leaves out personal health information, which stays under the Health Records Act. It sets 13 Territory privacy principles (TPPs) for agencies and their providers.",
        "A private business is caught by contract. Under section 21, an agency must not enter a government contract unless the contract requires the provider and any subcontractor to comply with the TPPs, a TPP code that binds the agency, or a corresponding privacy law, which includes the federal Privacy Act. Check any ACT government contract for that clause and for the subcontracting chain beneath it.",
        "Privacy complaints under this Act go to the Information Privacy Commissioner, who may conciliate. If a complaint is not resolved, the complainant can apply to a court for an order.",
      ],
    },
    {
      h2: "Workplace privacy and recording rules",
      body: [
        "The Workplace Privacy Act 2011 applies to employers of workers, defined widely enough to include contractors, outworkers and volunteers. Surveillance needs written notice at least 14 days before it starts, or earlier by agreement, and notice for a new worker before they begin. The notice must state the device, how it will be used, who is covered, when it starts, whether it is continuous, its purpose and that the worker can consult. Optical, data and tracking devices carry extra requirements, and breaches carry an offence of 20 penalty units. Covert surveillance needs an authority from the Magistrates Court, and surveillance of private areas and of workers not at work is restricted.",
        "Under section 4 of the Listening Devices Act 1992 it is an offence to use a listening device to record a private conversation, including one you are part of, unless each principal party consents or, in limited cases, one party consents and the recording protects that party's lawful interests or is not made to be communicated or published. Publishing a record you hold as a party is a separate offence under section 5.",
      ],
    },
  ],
  checklistHeading: "ACT small business privacy checklist",
  checklist: [
    "Decide whether you provide a health service or hold health records. If so, the schedule 1 privacy principles bind you as law.",
    "Write a retention rule: 7 years after the last service for adults, age 25 for children, and keep a register of records destroyed or transferred.",
    "Protect health records with documented security controls, and cover what happens when a record goes to another entity.",
    "Prepare a closure and relocation plan for the practice under principle 11.",
    "Do not ask for or share a health status report about a person without their consent.",
    "Read every ACT government contract for a privacy clause that points to the TPPs, and flow it down to your subcontractors.",
    "Keep ACT government information separate from your other records so you can show how you handled it.",
    "Give staff written surveillance notice 14 days ahead and describe the device, purpose and consultation right.",
    "Never use covert surveillance without a Magistrates Court authority, and keep surveillance away from private areas.",
    "Before any call or meeting is recorded, check section 4 of the Listening Devices Act 1992 is satisfied, and turn off auto-recording in your phone and video tools by default.",
  ],
  faqs: [
    {
      q: "Does the Information Privacy Act 2014 apply to a Canberra business that is not working for government?",
      a: "No. The Act regulates public sector agencies and contracted service providers under government contracts. A private business outside those contracts falls under the federal Privacy Act if it is an APP entity, and under the Health Records Act if it holds health records.",
    },
    {
      q: "How long must an ACT practice keep health records?",
      a: "Principle 4.1 allows destruction of an adult's record after 7 years from the last service, and of a child's record after the person turns 25, unless another law requires longer.",
    },
    {
      q: "Can I record a customer call in the ACT?",
      a: "Section 4 of the Listening Devices Act 1992 generally requires each principal party to consent. Say so at the start of the call and offer a way to decline.",
    },
    {
      q: "Who handles an ACT health privacy complaint?",
      a: "The Health Records (Privacy and Access) Act sends complaints to the ACT Human Rights Commission. Information Privacy Act complaints go to the Information Privacy Commissioner.",
    },
  ],
  sources: [
    { label: "Health Records (Privacy and Access) Act 1997 (ACT)", url: "https://www.legislation.act.gov.au/a/1997-125" },
    { label: "Information Privacy Act 2014 (ACT)", url: "https://www.legislation.act.gov.au/a/2014-24" },
    { label: "Workplace Privacy Act 2011 (ACT)", url: "https://www.legislation.act.gov.au/a/2011-4" },
    { label: "Listening Devices Act 1992 (ACT)", url: "https://www.legislation.act.gov.au/a/1992-57" },
    { label: "Privacy Act 1988, section 6D (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/privacy-law/new-south-wales", "/privacy-law/queensland", "/privacy-act/for", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
