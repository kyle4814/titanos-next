import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "queensland-information-privacy-act-contracted-service-providers",
  label: "Queensland contracted service providers",
  title: "Queensland Privacy Act: Contracted Service Providers",
  metaDescription: "When a private business working for a Queensland agency is bound by the Information Privacy Act 2009: the contract rule, duties, complaints, checklist.",
  h1: "Queensland Information Privacy Act 2009: duties of a contracted service provider",
  intro: [
    "A private business that delivers services for a Queensland government agency can be bound by the Information Privacy Act 2009 (Qld) for that work, even if the federal Privacy Act does not cover it. The Act does this through the contract: the agency must take reasonable steps to bind the provider to the privacy principles for personal information handled under the arrangement.",
    "This page is for the contractor's side of that arrangement. It explains the terms the Act uses, what the clause usually requires, what happens when you subcontract, and who handles complaints. It is general information, not legal advice. Your contract and the current Act are the final word.",
  ],
  sections: [
    {
      h2: "The terms the Act uses",
      body: [
        "The Act talks about a service arrangement, which is a contract or other arrangement under which a person agrees to provide services to or for an agency, and a contracted service provider, which is the person providing them. The duty to bind sits on the agency, not on you. If the agency does not bind you, the agency itself stays responsible for what you do with the information.",
        "That second point is why a Queensland agency almost always puts a privacy clause in a contract that involves personal information. The practical result is that a contractor meets the principles as a term of the contract and, where the clause applies, under the Act.",
      ],
    },
    {
      h2: "What binding means in practice",
      body: [
        "Where the agency has bound you, you handle the personal information as the agency would: the Queensland Privacy Principles, which replaced the earlier information privacy principles and national privacy principles, for collection, use, disclosure, security, quality, access and correction, and overseas transfers. The Act also has a scheme for notifying eligible data breaches. Check with the agency, and with the Office of the Information Commissioner, how that scheme applies to a provider and from which date.",
        "The binding is limited to the services under the arrangement. Your records about your own customers and staff outside the contract are outside it, although the federal Act may still cover them. Keep the two sets of records separate in your systems.",
      ],
    },
    {
      h2: "Subcontractors and offshore handling",
      body: [
        "If you pass the agency's personal information to a subcontractor, the agency usually needs to approve it, and the same obligations should flow down in your subcontract. Sending the information outside Australia is regulated by the transfer principle, so ask before using an overseas cloud service or support team.",
      ],
    },
    {
      h2: "Complaints and the regulator",
      body: [
        "A person who believes their privacy was breached complains first to the agency or the bound provider. If it is not resolved within the response period the Act sets, the person can take the complaint to the Office of the Information Commissioner, which can try to resolve it by mediation. Unresolved complaints can then go to the Queensland Civil and Administrative Tribunal.",
        "The regulator is the Queensland Office of the Information Commissioner (OIC), whose website publishes guidance for contractors and agencies.",
      ],
    },
    {
      h2: "If you are not working for an agency",
      body: [
        "A Queensland business with only private customers is not bound by this Act. Its privacy duties come from the federal Privacy Act, if the business is over AU$3 million turnover or meets an exception, and from contracts. Queensland's recording laws are a separate topic.",
      ],
    },
  ],
  checklistHeading: "Queensland contractor checklist",
  checklist: [
    "List every contract with a Queensland department, local council, hospital or other public authority.",
    "Read each for the privacy clause and note which principles and which breach duties it names.",
    "Identify which of your staff and systems touch the agency's personal information.",
    "Store the agency's records apart from your own customer records, with access limited to those who need them.",
    "Check where the data is stored and processed, and get the agency's approval before any overseas transfer.",
    "Put the same privacy terms into every subcontract that handles the information.",
    "Agree in writing how and how fast you report a suspected breach to the agency.",
    "Train the people who handle the information and keep a record of the training.",
    "Plan for what happens to the records when the contract ends: return, delete or transfer.",
    "Review these steps at each renewal.",
  ],
  faqs: [
    {
      q: "Does the Act apply to me if I only supply software to a council?",
      a: "It can, if your service arrangement involves personal information and the council binds you. A local government is an agency under the Act, so read the contract.",
    },
    {
      q: "What if my contract has no privacy clause?",
      a: "The agency is expected to include one. If it did not, the agency stays responsible for your handling, so ask for a clause and for guidance.",
    },
    {
      q: "Who do I contact for guidance?",
      a: "The Queensland Office of the Information Commissioner publishes guidance for contractors and agencies and has an enquiry service.",
    },
    {
      q: "Is my own customer list covered?",
      a: "Not by this Act. Only information handled under the service arrangement is covered. The federal Act may cover the rest.",
    },
  ],
  sources: [
    { label: "Information Privacy Act 2009 (Qld), Queensland Legislation", url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-2009-014" },
    { label: "Office of the Information Commissioner Queensland", url: "https://www.oic.qld.gov.au/" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/queensland", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
