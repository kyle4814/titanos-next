import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "northern-territory",
  label: "Northern Territory",
  title: "Northern Territory Privacy Law for Small Business",
  metaDescription: "Which privacy laws bind a Northern Territory business: the federal Privacy Act, the Information Act 2002 for Territory contractors and the NT recording offence.",
  h1: "Privacy law in the Northern Territory for small business",
  intro: [
    "The Northern Territory's privacy rules sit inside its Information Act 2002, which binds Territory public sector organisations and the contractors who work for them. It does not regulate private businesses generally. A Darwin or Alice Springs business is covered by the federal Privacy Act 1988 if it is over the AU$3 million turnover threshold or fits one of the exceptions, and otherwise meets Territory privacy law through a government contract.",
    "The Territory also has the most permissive recording rule of the three jurisdictions in this series, because its offence is aimed at people who record conversations they are not part of. This page sets out each layer. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The Information Act 2002 and its ten principles",
      body: [
        "The Information Act, as in force at 1 June 2026, covers public access to government information, correction of personal information, records management and privacy. Part 5 adopts ten Information Privacy Principles (IPPs) in Schedule 2: collection, use and disclosure, data quality, data security, openness, access and correction, identifiers, anonymity, transborder data flows and sensitive information.",
        "Under section 66, IPP 1 and IPP 10 apply to information collected after the Part commenced, while IPPs 2 to 9 apply to information handled after commencement whenever it was collected. Section 67 says an organisation interferes with a person's privacy if it contravenes an IPP, a code of practice or an authorisation. The Information Commissioner and the complaint process in Part 7 are the Territory's regulatory path.",
      ],
    },
    {
      h2: "Who is bound: public sector organisations and their contractors",
      body: [
        "The principles are written for public sector organisations. Section 5(7) widens that term to include a contract service provider, to the extent of the services it provides under the service contract, and an employee or agent of the provider involved in collecting or handling personal information under it. It also reaches another person who provides services to the organisation under a contract, to the extent of those services.",
        "Section 149 adds a contract rule. A service contract may require the provider to comply with an IPP, code of practice or authorisation in the same way as the outsourcing organisation, and where it does, the provider must comply. Where the contract has no such clause, an act of the provider that would have breached an IPP if done by the organisation is taken to be the organisation's act too, which gives agencies a strong reason to include the clause. Expect to see it in any Territory agency contract that involves personal information.",
      ],
    },
    {
      h2: "What the Act does not contain",
      body: [
        "Searching the Act as in force at 1 June 2026 for notification and breach duties found no notifiable data breach scheme of the kind in the federal Act, Queensland's Information Privacy Act or Western Australia's PRIS Act. A Territory agency may still set its own incident rules in its contract, and federal duties apply if you are an APP entity or hold tax file numbers.",
        "If you are outside the federal Act and have no government contract, the Information Act does not apply to you."
      ],
    },
    {
      h2: "Recording conversations: the Surveillance Devices Act 2007",
      body: [
        "Section 11 of the Territory's Surveillance Devices Act 2007 makes it an offence to install, use or maintain a listening device to listen to, monitor or record a private conversation to which you are not a party, where you know the device is used without the express or implied consent of each party. The maximum penalty is 250 penalty units or two years' imprisonment.",
        "Because the offence is limited to conversations you are not part of, a participant who records their own call does not commit this offence. That is a different outcome from Western Australia and South Australia, where the same act can be an offence unless an exception applies. Camera surveillance of a private activity you are not part of is dealt with in section 12 in similar terms. Rules on publishing or sharing a recording are separate, and the federal Privacy Act can still apply to how you store and use what you record.",
      ],
    },
  ],
  checklistHeading: "Northern Territory business privacy checklist",
  checklist: [
    "Work out whether you are a Northern Territory public sector contractor, because that is the route into the Information Act 2002, and note separately whether the federal Act applies to you.",
    "If you hold any Territory government contract, read it for clauses about the Information Act, IPPs, codes of practice or authorisations.",
    "Identify which of your staff and subcontractors handle the agency's personal information, because section 5(7) can reach them as well.",
    "Keep the agency's records identifiable and separate, with access limited to the people who need them.",
    "Agree with the agency, in writing, how an incident is reported and who contacts affected people.",
    "If you are an APP entity or handle tax file numbers, run the federal notifiable data breaches steps as well.",
    "Collect only what the contract requires and tell people what you collect and why, in line with IPP 1.",
    "Check where data is stored, because IPP 9 restricts a public sector organisation from transferring personal information to anyone outside the Territory without a listed justification, and a contract can pass that on.",
    "Get advice before using any audio or camera recording of people you are not dealing with directly.",
    "Review the list each year and at every renewal.",
  ],
  faqs: [
    {
      q: "Does the Northern Territory have a privacy law for private businesses?",
      a: "Not a general one. The Information Act 2002 binds Territory public sector organisations and their contract service providers. Private businesses are covered by the federal Privacy Act if they meet its tests.",
    },
    {
      q: "Does the Information Act apply to me as a government contractor?",
      a: "It can. Section 5(7) treats a contract service provider as part of the organisation to the extent of the services provided, and section 149 lets the contract require you to comply with the IPPs.",
    },
    {
      q: "Is there a mandatory data breach notification scheme in the Territory?",
      a: "The Information Act, as in force at 1 June 2026, contains no notifiable data breach scheme. The federal scheme still applies to APP entities and to tax file number information, so check which applies to you.",
    },
    {
      q: "May I record a call I am part of in the Northern Territory?",
      a: "Section 11 only makes it an offence to record a private conversation to which you are not a party. Get advice before you share or publish a recording, because other laws can still apply.",
    },
  ],
  sources: [
    { label: "Information Act 2002 (NT), legislation.nt.gov.au", url: "https://legislation.nt.gov.au/api/sitecore/Act/PDF?id=11860" },
    { label: "Surveillance Devices Act 2007 (NT), legislation.nt.gov.au", url: "https://legislation.nt.gov.au/api/sitecore/Act/PDF?id=12191" },
    { label: "NT Office of the Information Commissioner: information privacy principles", url: "https://infocomm.nt.gov.au/privacy/information-privacy-principles" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/south-australia", "/privacy-law/western-australia", "/privacy-law/queensland", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
