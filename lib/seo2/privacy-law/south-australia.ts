import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "south-australia",
  label: "South Australia",
  title: "South Australia Privacy Law for Small Business",
  metaDescription: "South Australia has no state privacy Act. See how the federal Privacy Act, the PC012 instruction for contractors and the SA recording offence affect you.",
  h1: "Privacy law in South Australia for small business",
  intro: [
    "South Australia has no privacy statute for either its public sector or private businesses. State agencies follow an administrative instruction, Premier and Cabinet Circular PC012, known as the Information Privacy Principles Instruction (IPPI). A private business in the state is regulated by the federal Privacy Act 1988 if it is covered, and otherwise reaches the privacy rules mainly through contracts with government.",
    "This page explains how PC012 flows into contracts, where the Commonwealth rules still reach South Australian agencies, and how the Surveillance Devices Act 2016 treats recording. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "An instruction, not an Act",
      body: [
        "PC012 began as Cabinet Administrative Instruction 1 of 1989 and has been amended several times since. Clause 2(2) applies it to the public sector agencies defined in section 3(1) of the Public Sector Act 2009, and a schedule lists agencies that are excluded, including the Independent Commissioner Against Corruption and Return to Work South Australia. State Records of South Australia says it does not apply to local councils or universities, although contracts with their suppliers should still protect personal information.",
        "Because it is an instruction, it binds agencies through their chief executives, with advice from the Privacy Committee of South Australia. There is no commissioner with a general power to fine a private business under it.",
      ],
    },
    {
      h2: "How PC012 reaches a private supplier",
      body: [
        "Clause 5 treats the acts of a contractor's staff, done in the course of the contract, as acts of the agency. Clause 5A goes further: a contract that will need personal information disclosed to the provider must include conditions so that the Principles are complied with as if the provider were part of the agency. The Crown Solicitor's Office publishes model terms for agencies to use.",
        "So a small Adelaide software, cleaning, accounting or health business supplying a state agency should expect a privacy clause, a requirement to keep the agency's information separate, and a duty to report incidents quickly. The PC012 definition of personal information is wide: information or opinion, true or not, about a person whose identity is apparent or can reasonably be worked out, which State Records says includes health status, photographs, biometrics and video footage.",
      ],
    },
    {
      h2: "Breach handling in the South Australian government",
      body: [
        "South Australia has no statutory notifiable breach scheme for its public sector. State Records publishes a Personal Information Breach Guideline instead. It defines a breach as personal information held by an agency or a contracted service provider being lost or subjected to unauthorised access or disclosure, and it tells agencies to act quickly to contain it.",
        "The guideline also records a Commonwealth link: the Privacy Act does not generally apply to South Australian agencies, but an agency that holds tax file number information must follow the federal notifiable data breaches scheme for that information. If you handle tax file numbers for a state client, plan for that scheme as well as the guideline.",
      ],
    },
    {
      h2: "The federal Act and South Australian health information",
      body: [
        "The federal Privacy Act applies to a South Australian private business above AU$3 million turnover, or one that falls into an exception such as providing a health service. Health information is sensitive information, so a small South Australian clinic is treated as covered from its first patient.",
        "South Australia has no private sector health records Act of the type found in New South Wales and Victoria. The State Records guideline points to specific legislation for public bodies, such as the Health Care Act 2008 and the Mental Health Act 2009, so a private provider doing work for SA Health should check what that contract imports.",
      ],
    },
    {
      h2: "Recording conversations under the Surveillance Devices Act 2016",
      body: [
        "Section 4 makes it an offence to knowingly install or use a listening device to overhear, record, monitor or listen to a private conversation, whether or not you are a party to it. The maximum penalty is AU$15,000 or three years' imprisonment for a natural person and AU$75,000 for a body corporate.",
        "A party may record if all principal parties consent expressly or impliedly, or if the use is reasonably necessary to protect that person's lawful interests. There is also an exception for a device installed on premises with the owner's or occupier's agreement where it is reasonably necessary to protect the lawful interests of the owner, occupier or another person. The compilation read for this page is dated 21 September 2023.",
      ],
    },
  ],
  checklistHeading: "South Australian business privacy checklist",
  checklist: [
    "Check whether you handle records for a South Australian agency, because that is where the state Information Privacy Principles Instruction can reach you, and keep a dated note of the federal Privacy Act position.",
    "List your contracts with SA government agencies and read each for a clause that applies PC012 or the Information Privacy Principles.",
    "Where a contract includes that clause, map which personal information you hold for the agency and store it apart from your own records.",
    "Ask the agency for its breach contact and timeframe, and write the steps into your incident plan before you need them.",
    "If you handle tax file numbers for any client, include the federal notifiable data breaches scheme in that plan.",
    "Confirm whether a council or university client is outside PC012 and whether its contract applies its own privacy terms.",
    "Get consent from every party before you record a call, and use an announcement at the start of the recording.",
    "Do not place audio devices in meeting rooms or vehicles without advice on section 4 and its premises exception.",
    "Review all of this each year and at every contract renewal.",
  ],
  faqs: [
    {
      q: "Is there a South Australian privacy Act?",
      a: "No. State agencies follow Premier and Cabinet Circular PC012, an administrative instruction. Private businesses are covered by the federal Privacy Act if they meet its tests.",
    },
    {
      q: "Does PC012 apply to my business if I supply a state agency?",
      a: "It can, through the contract. Clause 5A requires a contract that discloses personal information to a provider to include conditions so the principles are followed as if the provider were part of the agency.",
    },
    {
      q: "Does the PC012 apply to councils?",
      a: "State Records of South Australia says it does not apply to local governments or universities, but their contracts with suppliers should still protect personal information.",
    },
    {
      q: "Can I record my own phone call in South Australia?",
      a: "A party may record if all principal parties consent or the recording is reasonably necessary to protect that person's lawful interests. Recording a private conversation you are not part of is an offence.",
    },
  ],
  sources: [
    { label: "State Records of SA: the Information Privacy Principles Instruction", url: "https://archives.sa.gov.au/managing-information/privacy-in-south-australia/information-privacy-principles-instruction" },
    { label: "State Records of SA: contracting and the IPPI", url: "https://archives.sa.gov.au/managing-information/privacy-in-south-australia/contracting-and-the-ippi" },
    { label: "State Records of SA: Personal Information Breach Guideline", url: "https://www.archives.sa.gov.au/__data/assets/pdf_file/0016/1114072/Personal-Information-Breach-Guideline.pdf" },
    { label: "Surveillance Devices Act 2016 (SA), legislation.sa.gov.au", url: "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/a/surveillance-devices-act-2016/current/2016.2.auth.pdf" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/western-australia", "/privacy-law/health-records-laws-by-state", "/privacy-act", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
