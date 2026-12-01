import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "south-australia-information-privacy-principles-contractors",
  label: "SA Information Privacy Principles for contractors",
  title: "South Australia Privacy Principles for Contractors",
  metaDescription: "Supplying a South Australian government agency? How the Information Privacy Principles Instruction (PC012) reaches contractors, and what to put in place.",
  h1: "South Australia's Information Privacy Principles: what contractors must follow",
  intro: [
    "South Australia has no privacy statute that binds private businesses. Its rules for government sit in an administrative instruction, Premier and Cabinet Circular PC012, known as the Information Privacy Principles Instruction. It tells state agencies how to handle personal information and, through the contracts they sign, it reaches private suppliers.",
    "This page is aimed at the contractor. It explains why the instruction is not a law, how it arrives in your contract, and what that means for staff, systems and incidents. It is general information, not legal advice. Read your contract and the current instruction.",
  ],
  sections: [
    {
      h2: "An instruction, not an Act",
      body: [
        "PC012 is issued by Cabinet. It governs agencies of the South Australian public sector, and State Records of South Australia publishes guidance on it. Because it is not legislation, there is no statutory privacy commissioner and no statutory right for an individual to complain about a breach of it.",
        "That does not make it toothless for a contractor. The agency can enforce it as a term of the contract, and a breach of contract can end the relationship or lead to a claim.",
      ],
    },
    {
      h2: "How it reaches a supplier",
      body: [
        "The instruction requires an agency to take contractual measures so that a provider handling personal information on its behalf follows the principles. In practice, the clause asks you to use the information only for the contract, protect it, report incidents, keep it apart from your other data and return or destroy it when the work ends.",
        "The agency stays accountable. That is why South Australian procurement documents often include a privacy schedule, a data location requirement and an incident notice period.",
      ],
    },
    {
      h2: "What counts as personal information",
      body: [
        "The definition is wide. It covers information or an opinion about a person whose identity is apparent or can reasonably be worked out, whether or not it is true. State Records guidance lists examples such as health details, photographs, biometrics and video footage. A cleaning business that holds building access photos, or an IT firm with logs that name staff, both hold personal information in this sense.",
      ],
    },
    {
      h2: "Councils, universities and other bodies",
      body: [
        "PC012 does not apply to every body that spends public money. State Records says it does not cover local councils or universities, and a schedule excludes some other bodies. Their contracts may contain their own privacy terms, so the absence of PC012 is not a reason to ignore the clause.",
      ],
    },
    {
      h2: "Bidding for new work",
      body: [
        "Read the tender documents before you price. A privacy schedule can add costs, such as storing data inside Australia, running access logs, completing a security questionnaire or accepting an audit. Pricing these in at the start is easier than absorbing them after you have won. Ask the agency which of its information is personal information, because that decides how much of the schedule applies to you.",
        "If a document refers to the Information Privacy Principles without explanation, ask for the version of PC012 the agency is working from, since the instruction has been amended more than once.",
      ],
    },
    {
      h2: "The federal layer and recording laws",
      body: [
        "If your business is covered by the federal Privacy Act, you follow the Australian Privacy Principles for all your work, and the notifiable data breaches scheme applies. South Australia's Surveillance Devices Act 2016 also controls recording of private conversations and activities, which is separate from PC012.",
      ],
    },
  ],
  checklistHeading: "South Australian supplier checklist",
  checklist: [
    "List your current and bidding contracts with South Australian agencies, and mark any with councils or universities separately.",
    "Read each contract for a privacy schedule and note whether it names PC012 or the Information Privacy Principles.",
    "Name the staff and systems that handle the agency's personal information.",
    "Keep the agency's records separate from your other data and limit who can open them.",
    "Record where the data is stored and whether any support staff work from overseas.",
    "Agree in writing how fast you tell the agency about a suspected incident.",
    "Make sure subcontractors accept the same privacy terms in writing.",
    "Plan what happens to the data at the end of the contract.",
    "Check whether the federal Privacy Act also applies to your business.",
    "Review these steps each year and at renewal.",
  ],
  faqs: [
    {
      q: "Is PC012 a law?",
      a: "No. It is a Cabinet administrative instruction. It binds agencies, and reaches contractors through their contracts.",
    },
    {
      q: "Can a person complain to a privacy commissioner in South Australia?",
      a: "There is no statutory privacy commissioner for the state. Agencies have their own complaint processes, and federal complaints go to the OAIC where the federal Act applies.",
    },
    {
      q: "Does PC012 apply to a council supplier?",
      a: "Councils are outside the instruction according to State Records, but their contracts may add their own privacy terms.",
    },
    {
      q: "Do I need to follow it if I have no government contract?",
      a: "No. Without a government contract the instruction does not bind you, and your privacy duties come from the federal Act if it covers you.",
    },
  ],
  sources: [
    { label: "State Records of South Australia: contracted service providers and the IPPI", url: "https://archives.sa.gov.au/managing-information/privacy-in-south-australia/contracting-and-the-ippi" },
    { label: "SA Legislation", url: "https://www.legislation.sa.gov.au/" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/south-australia", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
