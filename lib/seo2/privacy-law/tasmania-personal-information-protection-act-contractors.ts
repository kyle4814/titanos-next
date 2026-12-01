import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "tasmania-personal-information-protection-act-contractors",
  label: "Tasmania PIP Act for contractors",
  title: "Tasmania Personal Information Protection Act: Contractors",
  metaDescription: "How the Tasmanian Personal Information Protection Act 2004 reaches a private business through a personal information contract: principles, Ombudsman, checklist.",
  h1: "Tasmania's Personal Information Protection Act 2004: when a contractor is bound",
  intro: [
    "In Tasmania a private business can become a personal information custodian under the Personal Information Protection Act 2004 by signing a personal information contract with a public authority. That makes the ten Personal Information Protection Principles apply to the information it handles under that contract.",
    "This page is for Tasmanian suppliers to government. It explains what the Act calls a custodian, the principles, complaints to the Ombudsman and time limits. It is general information, not legal advice. The Tasmanian legislation website holds the current authorised version, which was dated 5 September 2024 when checked.",
  ],
  sections: [
    {
      h2: "Who is a personal information custodian",
      body: [
        "The Act defines a custodian as a public authority, or any body, organisation or person who has entered into a personal information contract relating to personal information, or a prescribed body. So a private firm is a custodian only through such a contract, and only for the information under it.",
        "A business with no such contract is outside the Act, and falls back on the federal Privacy Act if it meets its tests.",
      ],
    },
    {
      h2: "The ten principles",
      body: [
        "Schedule 1 lists the principles: collection, use and disclosure, data quality, data security, openness, access and correction, unique identifiers, anonymity, disclosure of information outside Tasmania and sensitive information. For a supplier these mean a narrow purpose, careful security and clear answers to anyone who asks what you hold about them.",
        "Some principles do not apply to employee information, and the collection principle does not apply to unsolicited information a custodian receives. Read the Act before leaning on either exception.",
      ],
    },
    {
      h2: "Complaints and the Ombudsman",
      body: [
        "A person who has raised a matter with the custodian and is unhappy with the response can complain to the Ombudsman. A general complaint must be made within 6 months of the person first becoming aware of the matter. A complaint about a refusal to amend information must be made within 20 working days of the notice of the decision.",
        "Keep a complaint log and answer promptly, because the Ombudsman will expect to see that the custodian responded first.",
      ],
    },
    {
      h2: "Working through a contract in practice",
      body: [
        "Start with the contract itself. A Tasmanian agency that outsources a service involving personal information should say in writing that the contract is a personal information contract, and which principles you must follow. If the wording is unclear, ask the agency to confirm it in writing before you start work, because the answer decides whether you are a custodian.",
        "Then look at your own systems. Where a staff member can open the agency's records from a personal phone, or a support vendor can see them, you have a security and disclosure question to settle. Fix it at the start of the contract, not after a complaint arrives.",
      ],
    },
    {
      h2: "What the Act does not do",
      body: [
        "The Act binds the Crown in right of Tasmania, but the Crown in any capacity cannot be prosecuted for an offence under it. It does not set out a breach notification scheme. If your business is covered by the federal Act, the notifiable data breaches scheme applies on its own terms. Recording of private conversations is dealt with in the Listening Devices Act 1991 (Tas).",
      ],
    },
  ],
  checklistHeading: "Tasmanian supplier checklist",
  checklist: [
    "List your Tasmanian public authority contracts and check each for personal information terms.",
    "Identify whether a contract is a personal information contract under the Act.",
    "Name the staff and systems that handle the information it covers.",
    "Map the data against the ten principles and note any gaps.",
    "Confirm where the data is stored, and whether any of it leaves Tasmania.",
    "Write a short process for access and correction requests.",
    "Set a complaints process that answers within days, and keep a log.",
    "Train staff on the principles and record who attended.",
    "Pass the same terms to your subcontractors in writing.",
    "Review the list at each renewal.",
  ],
  faqs: [
    {
      q: "Is my business bound by the Act?",
      a: "Only if you have entered into a personal information contract with a public authority, and then for the information under it.",
    },
    {
      q: "Who handles complaints?",
      a: "The Ombudsman Tasmania, after the person has raised the matter with the custodian.",
    },
    {
      q: "How long does a person have to complain?",
      a: "6 months from when they first become aware of the matter, and 20 working days for a refusal to amend.",
    },
    {
      q: "Does Tasmania require breach notification?",
      a: "The Act has no such scheme. Federal notification applies if you are covered by the federal Act.",
    },
  ],
  sources: [
    { label: "Personal Information Protection Act 2004 (Tas), Tasmanian Legislation", url: "https://www.legislation.tas.gov.au/view/html/inforce/current/act-2004-046" },
    { label: "Ombudsman Tasmania", url: "https://www.ombudsman.tas.gov.au/" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/tasmania", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
