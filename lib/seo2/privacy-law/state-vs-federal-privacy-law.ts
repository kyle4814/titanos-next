import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "state-vs-federal-privacy-law",
  label: "State vs federal privacy law",
  title: "State vs Federal Privacy Law in Australia",
  metaDescription: "How federal and state privacy laws divide in Australia: who each covers, where a small business meets the state rules, and which one to check first.",
  h1: "State vs federal privacy law in Australia: which one applies to you",
  intro: [
    "For most private businesses the answer is simple: the federal Privacy Act 1988 is the main privacy statute, and state privacy Acts are mostly written for state government. The state rules reach a private business in three ways: through a contract with a state agency, through a state health records Act, and through state laws on recording and surveillance.",
    "This page gives the split in a table, then explains the three doors through which state law can reach a small business. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The split in one table",
      body: [
        "Each jurisdiction has a main privacy instrument for its own public sector. The federal Act covers Commonwealth agencies and, in the private sector, businesses above AU$3 million turnover and those in the listed exceptions. The table names the main public sector instrument in each jurisdiction except Tasmania, which was not checked for this page. Check the linked sources before relying on a detail.",
      ],
      table: {
        caption: "Main privacy instrument by jurisdiction",
        head: ["Jurisdiction", "Public sector instrument", "Private business covered by it?"],
        rows: [
          ["Commonwealth", "Privacy Act 1988", "Yes, if over AU$3 million or an exception applies"],
          ["New South Wales", "Privacy and Personal Information Protection Act 1998, and the Health Records and Information Privacy Act 2002", "Health information, yes; other personal information, no"],
          ["Victoria", "Privacy and Data Protection Act 2014, and the Health Records Act 2001", "Health information, yes; other personal information, no"],
          ["Queensland", "Information Privacy Act 2009", "Only through a service arrangement with an agency"],
          ["Western Australia", "Privacy and Responsible Information Sharing Act 2024", "Only as a contracted service provider"],
          ["South Australia", "Premier and Cabinet Circular PC012 (not an Act)", "Only through contract conditions"],
          ["Northern Territory", "Information Act 2002", "Only as a contract service provider"],
          ["ACT", "Information Privacy Act 2014 and the Health Records (Privacy and Access) Act 1997", "The federal Act covers the private sector; the health Act has its own record keeper duties"],
        ],
      },
    },
    {
      h2: "Door one: a contract with a state agency",
      body: [
        "Queensland, Western Australia, South Australia and the Northern Territory each push their privacy rules down into contracts. Under the Queensland Information Privacy Act, the agency must take reasonable steps to bind its provider. Western Australia's Act applies the principles to a provider only if the State services contract says so. South Australia's PC012 requires contract conditions, and the Northern Territory's Information Act lets a service contract bind the provider to the principles.",
        "In every case the reach is limited to what you do under that contract. Your other customers are not caught, but you need to be able to separate the two sets of records.",
      ],
    },
    {
      h2: "Door two: health information",
      body: [
        "New South Wales, Victoria and the ACT have health records Acts that bind private providers directly, in addition to the federal Act. A small physiotherapist, dentist or counsellor in those places therefore follows two sets of principles. The detail is on the health records page linked below.",
      ],
    },
    {
      h2: "Door three: recording and surveillance laws",
      body: [
        "Every state and territory regulates listening devices, and the rules differ. Western Australia and South Australia make it an offence to record a private conversation even as a party unless an exception such as consent applies. The Northern Territory's offence is limited to conversations you are not part of. These rules matter for call recording, body cameras, workplace audio and customer service tools.",
      ],
    },
    {
      h2: "What changes at federal level, and does it reach the states?",
      body: [
        "The Privacy and Other Legislation Amendment Act 2024 changed the federal Act, including a statutory tort for serious invasions of privacy and a duty to explain automated decisions in a privacy policy from 10 December 2026. These changes sit in the federal Act, so they apply to APP entities, not to state agencies. State governments are making their own changes: Western Australia's breach scheme begins on 1 January 2027 and New South Wales already runs a mandatory notification scheme for its agencies. A small business with a state contract may therefore see both sets of rules in one contract.",
      ],
    },
  ],
  checklistHeading: "Which law applies: a short test",
  checklist: [
    "Write down your annual turnover and check each exception in section 6D of the Privacy Act, to decide whether the federal Act applies.",
    "List your state and territory government, council and university customers, and which jurisdiction each sits in.",
    "Read each contract for a privacy clause and note whether it names a state Act or instruction.",
    "Mark the records you hold for each government customer and keep them separate.",
    "If you deal with health information, check whether you operate in New South Wales, Victoria or the ACT, where a health records Act applies as well.",
    "Check the recording rules in every state where staff take calls or meetings, and use consent for any recording.",
    "Prepare one breach plan that can meet the federal scheme and any agency's reporting requirement.",
    "Put the privacy policy, the contract list and the plan in one folder and review them each year.",
  ],
  faqs: [
    {
      q: "Does a state privacy Act apply to my private business?",
      a: "Usually not directly. State Acts mainly bind state agencies. They can reach you through a contract with an agency, and the health records Acts in New South Wales, Victoria and the ACT bind private health providers.",
    },
    {
      q: "If I am under AU$3 million turnover, am I free of privacy law?",
      a: "Not necessarily. Exceptions to the small business exemption still apply, health records Acts can apply, and contracts and recording laws may impose duties.",
    },
    {
      q: "Which regulator do I deal with?",
      a: "The Office of the Australian Information Commissioner for the federal Act, and the relevant state or territory body for state rules, such as the Information Commissioner in Queensland or Western Australia, or the Health Complaints Commissioner in Victoria.",
    },
    {
      q: "Do I need a separate privacy policy for each state?",
      a: "No. One policy that meets the strictest rule that applies to you is the practical approach, with separate handling of records held under a government contract.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988 compilation, legislation.gov.au", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "ALRC Report 108: state and territory regulation of privacy", url: "https://www.alrc.gov.au/publication/for-your-information-australian-privacy-law-and-practice-alrc-report-108/2-privacy-regulation-in-australia/state-and-territory-regulation-of-privacy/" },
    { label: "Information Privacy Act 2009 (Qld), Queensland Legislation", url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-2009-014" },
    { label: "NSW Information and Privacy Commission: mandatory notification of data breach", url: "https://www.ipc.nsw.gov.au/privacy/MNDB-scheme" },
  ],
  related: ["/privacy-law/queensland", "/privacy-law/western-australia", "/privacy-law/health-records-laws-by-state", "/privacy-act", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
