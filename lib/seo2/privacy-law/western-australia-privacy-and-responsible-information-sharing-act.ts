import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "western-australia-privacy-and-responsible-information-sharing-act",
  label: "WA PRIS Act",
  title: "WA Privacy and Responsible Information Sharing Act",
  metaDescription: "What the Western Australian PRIS Act 2024 means for a private contractor to a State agency: when it applies, the principles, the regulator, and what to do now.",
  h1: "Western Australia's PRIS Act 2024: what a private contractor needs to know",
  intro: [
    "The Privacy and Responsible Information Sharing Act 2024 (WA), usually called the PRIS Act, is Western Australia's first general privacy statute. It is written for the State public sector. A private business meets it only as a contracted service provider to a public entity, and only to the extent the State contract applies it.",
    "This page is a short guide for private firms that work for WA government. It covers the Act's two-stage start, the principles, the regulator and the clause to look for. It is general information, not legal advice. Commencement is by proclamation, so check the Office of the Information Commissioner before relying on any date.",
  ],
  sections: [
    {
      h2: "A new Act with a staged start",
      body: [
        "The Act was passed in 2024 and begins in stages. The Office of the Information Commissioner (OIC) was set up first. Its guidance says most privacy provisions start on 1 July 2026 and the notifiable information breach scheme starts later, on 1 January 2027. Some principles apply only to information collected from the main start date.",
        "Because the schedule is set by proclamation and official guidance, treat any date in a third-party article, this page included, as a pointer to the OIC site rather than a final answer.",
      ],
    },
    {
      h2: "Who is bound",
      body: [
        "The Act binds public entities and their contracted service providers. A private business is not a public entity. It becomes bound only when it is a party to a State services contract, and then only for personal information handled under that contract.",
        "If you have no State contract, the Act does not apply to you. Your privacy duties come from the federal Privacy Act, if you meet its tests, and from your customer contracts. If you have one or more State contracts, expect each agency to add clauses that apply the principles and the breach rules to your work.",
      ],
    },
    {
      h2: "The principles and what they ask of a contractor",
      body: [
        "The Act sets out eleven information privacy principles, covering collection, use and disclosure, information quality, security, openness, access and correction, identifiers, anonymity, disclosure outside Australia, automated decision-making and de-identified information. For a contractor, security and disclosure outside Australia are the two that most change daily practice, because they decide where data can be stored and who can see it.",
        "The principle on automated decision-making matters if your service uses software to make or support decisions about individuals for the agency. Ask the agency which of your tools fall inside it.",
      ],
    },
    {
      h2: "Complaints and the regulator",
      body: [
        "The Information Commissioner receives privacy complaints and can look into them. A complaint is generally expected to go to the entity first. Bound contractors should expect agencies to pass complaints to them quickly and to ask for records and an explanation.",
      ],
    },
    {
      h2: "How it sits with other WA and federal law",
      body: [
        "The PRIS Act does not replace the federal Act for covered private businesses, and it does not deal with recording conversations, which is governed by the Surveillance Devices Act 1998 (WA). The three can apply to the same business on the same day.",
      ],
    },
  ],
  checklistHeading: "WA government contractor checklist",
  checklist: [
    "Make a list of every contract with a WA department, agency, local government or other public entity.",
    "Find the clause that applies the PRIS Act and note which records and systems it covers.",
    "Check the Office of the Information Commissioner website for the current commencement dates.",
    "Map where each agency's personal information is stored, processed and accessed from.",
    "Get written agency approval before any storage or support access from outside Australia.",
    "Agree a breach reporting process with each agency before the breach scheme starts.",
    "Keep State records apart from your other customer records.",
    "Ask which of your tools support automated decisions about individuals for the agency.",
    "Brief the staff who handle the information and keep a record of it.",
    "Review the clause list at each renewal and each time the OIC updates its guidance.",
  ],
  faqs: [
    {
      q: "Does the PRIS Act apply to my private business?",
      a: "Only if you provide services under a State contract, and only for that work. Otherwise it does not.",
    },
    {
      q: "Is the Act in force now?",
      a: "It is being brought into force in stages. Check the Office of the Information Commissioner for the current position.",
    },
    {
      q: "Who regulates it?",
      a: "The Information Commissioner of Western Australia, through the Office of the Information Commissioner.",
    },
    {
      q: "Do I still need to follow the federal Privacy Act?",
      a: "If you meet its tests, yes. The two Acts apply side by side, so a covered business follows both for the work each one reaches.",
    },
  ],
  sources: [
    { label: "Office of the Information Commissioner Western Australia", url: "https://www.oic.wa.gov.au/" },
    { label: "Western Australian Legislation", url: "https://www.legislation.wa.gov.au/" },
    { label: "OAIC: state and territory privacy legislation", url: "https://www.oaic.gov.au/privacy/privacy-legislation/state-and-territory-privacy-legislation" },
  ],
  related: ["/privacy-law/western-australia", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
