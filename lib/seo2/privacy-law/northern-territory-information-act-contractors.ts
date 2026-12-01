import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "northern-territory-information-act-contractors",
  label: "NT Information Act for contractors",
  title: "NT Information Act 2002: Duties for Contractors",
  metaDescription: "Working for Northern Territory government? How the Information Act 2002 binds a contract service provider, what the clause says and a plain checklist.",
  h1: "Northern Territory Information Act 2002: what a government contractor must do",
  intro: [
    "A business that supplies the Northern Territory Government under a service contract can be bound by the privacy part of the Information Act 2002 (NT) for that work. The Act does not regulate private businesses at large. It reaches a contractor through the contract and only for the services provided under it.",
    "This page is for suppliers who handle personal information for a Territory agency. It explains the contract mechanism, the ten principles in practice, the Information Commissioner and the common gaps. It is general information, not legal advice. Read your contract and the current Act.",
  ],
  sections: [
    {
      h2: "The contract is the doorway",
      body: [
        "The Act's privacy rules apply to public sector organisations. A service contract can require the provider to comply with the principles as the organisation would. If it does, the provider must comply, and the Act treats the provider's staff and agents as part of that obligation for the work covered.",
        "If a contract says nothing, the agency can still be responsible for a lapse by its provider. That is why Territory agencies add a privacy clause as standard, and why a supplier should expect to be asked for it.",
      ],
    },
    {
      h2: "What the ten principles ask of a supplier",
      body: [
        "The principles cover collection, use and disclosure, data quality, data security, openness, access and correction, identifiers, anonymity, transfers outside the Territory and sensitive information. For a supplier the daily consequences are narrow collection, use only for the contract, strong security, and care with where data is stored.",
        "The principle on transfers outside the Territory is the one most often missed. A cloud service in another state or country can be a transfer, so ask the agency before you use one.",
      ],
    },
    {
      h2: "Incidents and notification",
      body: [
        "The Act has no mandatory breach notification scheme of the kind found in the federal Act. A Territory agency will often add its own reporting duty to the contract, with a short time limit. Agree the process and the contact before anything goes wrong.",
      ],
    },
    {
      h2: "The Information Commissioner and complaints",
      body: [
        "The Office of the Information Commissioner of the Northern Territory oversees the Act. A person who believes an organisation breached a principle makes a complaint, and the complaint process in the Act applies. Expect the agency to involve you in any complaint about your handling of its information.",
      ],
    },
    {
      h2: "Common gaps found in supplier arrangements",
      body: [
        "Three gaps come up often. The first is a subcontractor, such as a hosting company or call centre, that holds the agency's information but never saw the privacy clause. The second is data kept after the contract ends because nobody was told to delete it. The third is staff who use the agency's records to test a product or train a model for other customers. Each use goes beyond the contract and is worth closing off in writing.",
      ],
    },
    {
      h2: "What is outside the Act",
      body: [
        "If your Territory business has no government contract, the Information Act's privacy rules do not bind you. The federal Privacy Act covers you if you are above the turnover threshold or fit an exception. Recording conversations is governed by the Surveillance Devices Act 2007 (NT), which is a different instrument with different tests.",
      ],
    },
  ],
  checklistHeading: "Territory contractor checklist",
  checklist: [
    "List every contract with a Northern Territory Government agency, and note renewal dates.",
    "Read each for a clause that applies the Information Act, the principles or a code of practice.",
    "Name the staff, subcontractors and systems that handle the agency's personal information.",
    "Keep the agency's records identifiable and separate from your other data.",
    "Collect only what the contract requires and use it only for that purpose.",
    "Confirm where data is stored and get approval before any storage outside the Territory.",
    "Agree an incident reporting time and contact in writing.",
    "Pass the same terms to every subcontractor in writing.",
    "Set out what happens to the data at the end of the contract.",
    "Review these steps at each renewal.",
  ],
  faqs: [
    {
      q: "Does the Information Act bind my private business?",
      a: "Only for work you do under a Territory service contract that applies it. Otherwise it does not.",
    },
    {
      q: "Is there a mandatory breach scheme?",
      a: "Not in the Act itself. Contracts often add their own reporting duty, and the federal scheme applies if you are covered by the federal Act.",
    },
    {
      q: "Who oversees the Act?",
      a: "The Northern Territory Information Commissioner oversees the Act, and agencies often route complaints and guidance requests through that office.",
    },
    {
      q: "Can I store the data interstate?",
      a: "Check with the agency first. A transfer outside the Territory is regulated by a principle.",
    },
  ],
  sources: [
    { label: "Information Act 2002 (NT), NT Legislation", url: "https://legislation.nt.gov.au/Legislation/INFORMATION-ACT-2002" },
    { label: "Northern Territory Information Commissioner", url: "https://infocomm.nt.gov.au/" },
    { label: "OAIC: state and territory privacy legislation", url: "https://www.oaic.gov.au/privacy/privacy-legislation/state-and-territory-privacy-legislation" },
  ],
  related: ["/privacy-law/northern-territory", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
