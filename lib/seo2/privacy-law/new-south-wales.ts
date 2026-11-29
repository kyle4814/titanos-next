import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "new-south-wales",
  label: "New South Wales",
  title: "NSW Privacy Law for Small Business",
  metaDescription: "NSW privacy law for small business: health records rules that reach private clinics, workplace surveillance notice, and recording consent under state law.",
  h1: "Privacy law in New South Wales for small business",
  intro: [
    "New South Wales is the state where a private business is most likely to meet a state privacy law directly. The Health Records and Information Privacy Act 2002 (HRIP Act) binds private sector organisations that provide a health service and hold health information, whatever their turnover. The Privacy and Personal Information Protection Act 1998 (PPIP Act) is aimed at public sector agencies. Two other NSW Acts, on workplace surveillance and on recording conversations, touch almost every employer.",
    "This page sets out which of those apply to a private business, what each one asks you to do and who regulates it. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Health records: the HRIP Act reaches private clinics",
      body: [
        "The HRIP Act defines an organisation as a public sector agency or a private sector person. A private sector person is any individual, company, partnership or trust, except a small business operator within the meaning of section 6D of the federal Privacy Act. The Act's own note points out that section 6D(4)(b) takes health service providers out of the small business category when they hold health information. So a one-chair dental practice, a physiotherapist or a counselling service in NSW is covered, even with turnover well under AU$3 million.",
        "The Act sets 15 Health Privacy Principles in Schedule 1. They run from collection (limited to a lawful purpose that is reasonably necessary) through security, access, amendment, use and disclosure, to identifiers, anonymity, transfers outside NSW and linkage of records. The Information and Privacy Commission NSW (IPC) oversees the Act, and the NSW Privacy Commissioner handles complaints.",
        "Retention is spelled out in section 25. A private health service provider must keep records of an adult for 7 years from the last service, and records collected before the age of 18 until the person turns 25. If you delete or dispose of a record, you must note the person's name, the period the record covers and the date of deletion.",
      ],
    },
    {
      h2: "The PPIP Act and the public sector data breach scheme",
      body: [
        "The PPIP Act applies to public sector agencies: departments, councils, the police and certain prescribed data service providers. Part 6A requires an agency to assess a suspected eligible data breach within 30 days and, where the breach is likely to cause serious harm, to notify the Privacy Commissioner immediately and then the affected individuals. The Act allows an agency to appoint a person acting on its behalf, including a third party, to carry out the assessment.",
        "For a private business, the practical meaning is contractual. If you supply software, storage, call handling or advice to a NSW agency, expect the agency to flow its privacy and breach reporting expectations down to you in the contract. Your own customers' data stays under the federal scheme if you are an APP entity.",
        "An individual who thinks an agency breached the Act can ask for an internal review. If the agency has not finished within 60 days, the applicant can go to the NSW Civil and Administrative Tribunal.",
      ],
    },
    {
      h2: "Workplace surveillance: the notice rules",
      body: [
        "The Workplace Surveillance Act 2005 applies to employers who watch staff by camera, computer or tracking device. Surveillance must not start without written notice at least 14 days beforehand, unless the employee agrees to a shorter period. The notice must say which kind of surveillance, how it will work, when it starts, whether it is continuous or intermittent and whether it is for a limited period.",
        "Each type has an extra rule. Cameras, or their casings, must be clearly visible and signs must be displayed at each entrance. Computer surveillance must follow a written policy that staff have been told about. A vehicle or other thing that is tracked must carry a visible notice. Surveillance in change rooms, toilets and showers is prohibited, as is using a work surveillance device on an employee who is not at work, apart from computer use of employer equipment.",
      ],
    },
    {
      h2: "Recording conversations: consent matters even if you are a party",
      body: [
        "Section 7 of the Surveillance Devices Act 2007 prohibits knowingly using a listening device to record a private conversation, including one you are a party to. The exceptions are narrow: all principal parties consent, or one principal party consents and the recording is reasonably necessary to protect that party's lawful interests. The maximum penalty is 500 penalty units for a corporation, or 100 penalty units or 5 years in prison, or both, for anyone else.",
        "This catches call recording, meeting recording and transcription tools that run in the background. Say at the start of the call that it is being recorded, and give people a way to decline.",
      ],
    },
  ],
  checklistHeading: "NSW small business privacy checklist",
  checklist: [
    "Decide whether you provide a health service or hold health information. If you do, treat the HRIP Act as applying to you from day one.",
    "Map the health information you hold, where it lives and who can reach it, including cloud tools and overseas providers.",
    "Publish a privacy policy that covers the Health Privacy Principles if you are a health provider, and the Australian Privacy Principles if you are an APP entity.",
    "Set a retention schedule: 7 years from the last service for adults and until age 25 for children, with a deletion log.",
    "Check each contract with a NSW agency for privacy, security and breach reporting clauses, and confirm who assesses and reports an incident.",
    "Name one person who handles access and correction requests, and write down how you verify identity.",
    "Before any camera, email, device or vehicle monitoring starts, give staff written notice at least 14 days ahead, using the content the Act lists.",
    "Put visible signs and cameras where cameras operate, and keep monitoring out of change rooms, toilets and showers.",
    "Separate the two NSW regimes in your procedures: written notice for staff surveillance under the Workplace Surveillance Act 2005, and consent from principal parties for recording a conversation under the Surveillance Devices Act 2007.",
    "Review all of this each year and when you sign a new government contract.",
  ],
  faqs: [
    {
      q: "I am a small physiotherapy clinic in Sydney. Is the HRIP Act my problem?",
      a: "Yes. The HRIP Act covers private sector persons, and the small business exclusion does not protect a business that provides a health service and holds health information. Turnover does not change that.",
    },
    {
      q: "Does the PPIP Act apply to my private business?",
      a: "Not directly. It binds public sector agencies. It can matter to you through a contract with an agency, which may require you to follow its privacy and breach reporting rules.",
    },
    {
      q: "Can I put a camera in my shop in NSW without telling staff?",
      a: "Not for staff. Camera surveillance of employees needs 14 days written notice unless they agree to less, plus visible cameras and signs. Covert surveillance of employees needs separate authority.",
    },
    {
      q: "Who do I complain to about a private health provider in NSW?",
      a: "You can raise it with the provider directly. Under Part 6 of the HRIP Act, a written complaint can go to the NSW Privacy Commissioner within 6 months of becoming aware of the conduct, though the Commissioner can allow longer.",
    },
  ],
  sources: [
    { label: "Health Records and Information Privacy Act 2002 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2002-071" },
    { label: "Privacy and Personal Information Protection Act 1998 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-1998-133" },
    { label: "Workplace Surveillance Act 2005 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2005-047" },
    { label: "Surveillance Devices Act 2007 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2007-064" },
    { label: "Information and Privacy Commission NSW: NSW privacy laws", url: "https://www.ipc.nsw.gov.au/privacy/nsw-privacy-laws" },
    { label: "Privacy Act 1988, section 6D (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/privacy-law/queensland", "/privacy-act/for", "/guides/privacy-act-small-business-australia", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
