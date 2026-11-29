import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "ndis-providers",
  label: "NDIS providers",
  title: "Essential Eight for NDIS Providers: A Level One Guide",
  metaDescription: "What NDIS providers should do about the Essential Eight: participant information, the Practice Standards, shift notes on phones and a level one checklist.",
  h1: "The Essential Eight for NDIS providers",
  intro: [
    "An NDIS provider should treat Essential Eight maturity level one as the working standard for protecting participant information. The NDIS Practice Standards require that each participant's information is accurately recorded, current and confidential, and level one is the clearest published baseline for achieving that on a computer network.",
    "This page connects the two. It covers what the Practice Standards say about information, why participant records are sensitive under the Privacy Act, and the practical steps for a provider whose staff write shift notes on phones and whose records live in cloud software.",
  ],
  sections: [
    {
      h2: "What an NDIS provider holds",
      body: [
        "Participant files typically include a plan, diagnoses, medication details, behaviour support information, incident reports, contact details for family and guardians and sometimes banking details for self-managed arrangements. Worker files hold screening outcomes, qualifications and identity documents.",
        "Section 6FB of the Privacy Act 1988 states that an activity during care for a person with a disability is a health service. A provider that holds health information while providing a health service cannot rely on the small business exemption in section 6D, however small the turnover. That includes a sole trader support worker.",
      ],
    },
    {
      h2: "What the Practice Standards say about information",
      body: [
        "The National Disability Insurance Scheme (Provider Registration and Practice Standards) Rules 2018 set out the standard on information management. It says management of each participant's information ensures it is identifiable, accurately recorded, current and confidential, and that it is easily accessible to the participant and appropriately used by relevant workers.",
        "The Quality Indicators Guidelines add detail. A provider should obtain consent to collect, use, retain and disclose information, tell participants how it is stored, keep an information management system that suits its size, and store documents with appropriate access, transfer, security, retention and destruction processes. The NDIS Commission audits against these indicators, so the way you protect records is audit evidence.",
      ],
    },
    {
      h2: "Why level one fits",
      body: [
        "The Practice Standards say a system must be proportionate to the size and scale of the organisation. Level one is proportionate for most providers, because it addresses the opportunistic attacker who reuses a stolen password. It asks for multi-factor authentication on online services that hold sensitive data, which for a provider means the case notes platform, rostering, email and the NDIS portal login used by your team.",
        "It also asks for tested backups that staff accounts cannot delete, patches for office software within two weeks and for workstations within a month, a dedicated account for administration and application control on workstations. For a small provider, most of this is configuration rather than purchase.",
      ],
    },
    {
      h2: "The problems particular to disability support",
      body: [
        "Shift notes often get written on a personal phone, in a messaging app or in a notes app that backs up to an account the provider cannot see. Support workers move between participants' homes, so a lost phone or an unlocked tablet matters. Rostering and case notes tools may share one login across a team because staff change often.",
        "The level one text does not cover phones, so supplement it with your own written rules: a managed app for notes, a screen lock, no photos of participants on personal devices unless consent exists and a rule for ending access when a worker leaves.",
      ],
      bullets: [
        "Give each worker a personal login, because a shared login cannot show who read a participant's file.",
        "Remove access on the day a casual worker finishes their last shift.",
        "Keep incident reports and behaviour support plans in the system of record, not in email attachments.",
      ],
    },
    {
      h2: "Breaches and reporting",
      body: [
        "If there is unauthorised access to or disclosure of participant information that a reasonable person would conclude is likely to cause serious harm, the notifiable data breaches scheme applies to an APP entity. The entity must complete its assessment within 30 days of becoming aware of the suspicion. Disability information is sensitive, so providers should assume harm is plausible and assess promptly. Separate NDIS Commission reporting rules cover reportable incidents, so confirm both pathways in your incident plan.",
      ],
    },
  ],
  checklistHeading: "NDIS provider Essential Eight checklist",
  checklist: [
    "List where participant information is stored: case notes software, email, shared drives, phones and paper.",
    "Turn on multi-factor authentication for each system that holds participant information.",
    "Move shift notes to the managed system and set a written rule for any use of personal phones.",
    "Give each worker a personal login and revoke access on the day they finish.",
    "Use a separate administrator account for system work and keep the number of administrators small.",
    "Apply updates to office computers and browsers each fortnight, and replace unsupported systems.",
    "Back up records, keep one copy that staff accounts cannot modify and restore a sample file twice a year.",
    "Write a retention and destruction schedule that follows the Quality Indicators.",
    "Add an incident plan that covers both a data breach assessment and reportable incidents to the NDIS Commission.",
    "Record your target maturity level and the date of your last review as audit evidence.",
  ],
  faqs: [
    {
      q: "Does the NDIS require providers to follow the Essential Eight?",
      a: "The Practice Standards do not name it. They require confidential, secure participant information proportionate to your size, and level one is a reasonable way to show that.",
    },
    {
      q: "Is a sole trader NDIS provider exempt from the Privacy Act?",
      a: "Not usually. Providing care for a person with a disability is a health service under the Act, and a small business operator holding health information is not covered by the exemption.",
    },
    {
      q: "Who can see participant notes?",
      a: "Only workers who need them for the participant's supports, and the participant. Personal logins and prompt removal of leavers are what make that provable.",
    },
    {
      q: "Do we need independent certification?",
      a: "ASD does not require it. Keep your own evidence, since the NDIS Commission audits you against the Practice Standards, not against the Essential Eight.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "NDIS Provider Registration and Practice Standards Rules 2018 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2018L00631/latest/text" },
    { label: "NDIS Quality Indicators for NDIS Practice Standards Guidelines 2018 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2018N00041/latest/text" },
    { label: "NDIS Quality and Safeguards Commission: NDIS Practice Standards", url: "https://www.ndiscommission.gov.au/providers/ndis-practice-standards" },
    { label: "Privacy Act 1988, sections 6D and 6FB (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/guides/essential-eight-small-business", "/essential-eight/for/aged-care-providers", "/privacy-act", "/offers/privacy-essential-eight-pack", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
