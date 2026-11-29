import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "mortgage-brokers",
  label: "Mortgage brokers",
  title: "Privacy Act for Mortgage Brokers in Australia",
  metaDescription: "A mortgage broker's files hold payslips, bank statements and credit reports. See how the Privacy Act, credit reporting rules and best interests duty fit.",
  h1: "The Privacy Act for mortgage brokers",
  intro: [
    "A mortgage broker handles some of the densest personal files in Australian business: payslips, bank statements, tax returns, identity documents, credit reports and a full picture of a household's debts. A small broker may sit under the AU$3 million exemption for general personal information, yet the credit reporting rules in Part IIIA of the Privacy Act apply to a credit provider whatever its size.",
    "This page explains when a broker is treated as a credit provider, what that means for credit reports, how referral fees and open banking data change the exemption, and how the best interests duty in the National Consumer Credit Protection Act lines up with privacy practice.",
  ],
  sections: [
    {
      h2: "When a broker becomes a credit provider",
      body: [
        "Section 6G lists credit providers as banks, businesses with a substantial part of their activity in lending, certain retailers and others, each expressed as an organisation or small business operator. Section 6H then says that an agent who performs a task reasonably necessary to process an application for credit, or to manage credit, on behalf of a credit provider is itself a credit provider while doing so.",
        "Whether a given broker falls under section 6H turns on its contracts with lenders and aggregators, and on what it actually does with an application. That is a fact question, and your aggregator agreement is the first document to read. If you are a credit provider, the rules below follow you even though you are a small business.",
      ],
    },
    {
      h2: "Credit eligibility information and what you may do with it",
      body: [
        "Credit eligibility information is credit reporting information that a credit reporting body disclosed to a credit provider, together with information the provider derives from it. Section 21G prohibits a credit provider from using or disclosing it unless a permission applies, and the civil penalty is 2,000 penalty units. Permitted uses include a consumer credit related purpose for that individual, so assessing the application the person made is covered, while reusing a report to market refinancing is not.",
        "Section 21S requires reasonable steps to protect the information from misuse, interference, loss and unauthorised access, modification or disclosure, and to destroy or de-identify it when no longer needed (civil penalty of 1,000 penalty units for the destruction duty). Section 21S(3) disapplies APP 11 for that information, so credit reports have their own security rule. A loss of credit eligibility information can also be an eligible data breach under section 26WE(1)(c).",
      ],
    },
    {
      h2: "General client files: where the APPs reach a small broker",
      body: [
        "For the rest of the file, the small business exemption in section 6D decides whether the APPs apply. Referral arrangements are the usual trap. Section 6D(4)(c) removes the exemption for a business that discloses personal information about another individual to anyone else for a benefit, service or advantage, and section 6D(7)(a) saves a disclosure made with that person's consent. A broker who passes leads to a conveyancer, a builder or a lender for a fee needs written consent that names the recipient.",
        "Open banking can also change your status. Section 6E(1D) says that a small business operator accredited under the consumer data right is treated as an organisation for personal information that is not CDR data. Brokers using CDR data through an accredited provider should confirm in writing which entity holds the accreditation.",
      ],
    },
    {
      h2: "Best interests duty and your privacy file",
      body: [
        "Section 158LA of the National Consumer Credit Protection Act 2009 requires a licensee that is a mortgage broker to act in the best interests of the consumer in relation to credit assistance, and section 158LB requires the consumer's interests to take priority in a conflict. Section 158LE applies the same duty to a credit representative. The civil penalty for each is 5,000 penalty units.",
        "The duty is about advice, but it shapes data handling: the file that proves you asked the right questions is the same file that holds the payslips. Collect what the application needs, record the basis for your recommendation, and avoid keeping a customer's full bank history long after settlement.",
      ],
    },
    {
      h2: "Marketing to past clients",
      body: [
        "APP 7.1 stops an organisation using personal information for direct marketing unless an exception applies. Sensitive information, such as health details given in a hardship discussion, can only be used for direct marketing with the person's consent. Before you send a rate review email to a past client, check that the original collection notice mentioned marketing and that every message carries a working opt-out.",
      ],
    },
  ],
  checklistHeading: "Mortgage broker privacy checklist",
  checklist: [
    "Read your aggregator and lender agreements to decide whether you act as an agent of a credit provider under section 6H.",
    "Keep credit reports in a separate folder with restricted access, and never reuse them for marketing.",
    "Record who may see each file, and switch on access logs in your CRM and document tools.",
    "Ask for written consent that names the recipient before sharing a lead or file for a referral fee.",
    "Upload documents through your aggregator's or lender's secure portal instead of by email.",
    "Verify any change of bank account or settlement details by phone, using a number you already hold.",
    "Delete or return full bank statements and payslips you no longer need after settlement, subject to retention you must keep.",
    "Check whether any open banking or CDR service you use makes you an accredited person.",
    "Put a breach plan on one page: who assesses within 30 days, who notifies the lender and clients.",
    "Add a collection notice to your fact-find that explains marketing, referral and overseas processing.",
  ],
  faqs: [
    {
      q: "I turn over less than AU$3 million. Are credit reports covered?",
      a: "Yes if you are a credit provider. Section 6G applies to a small business operator, and section 6H can make an agent a credit provider, so Part IIIA obligations can bind you regardless of turnover.",
    },
    {
      q: "Can I email a client's payslips to a lender?",
      a: "It is a disclosure that must match the purpose the client agreed to, and email carries a risk of misdirection. A secure upload to the lender is safer, and a misdirected email should be assessed as a possible breach.",
    },
    {
      q: "Do I need a privacy policy?",
      a: "APP 1.3 requires an APP entity to have a clearly expressed, up-to-date policy, and section 13K makes a breach of it a civil penalty provision for which an infringement notice can be issued. Publish one even if you think you are exempt.",
    },
    {
      q: "Does the new automated decision rule affect brokers?",
      a: "From 10 December 2026, policies must describe certain computer-made decisions that significantly affect people. A broker using a tool that auto-declines or ranks applicants should review that tool and its disclosure.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, 6G, 6H, 13K, 21G, 21S, 26WE (legislation.gov.au)", url: ACT },
    { label: "National Consumer Credit Protection Act 2009, sections 158LA, 158LB and 158LE (legislation.gov.au)", url: "https://www.legislation.gov.au/C2009A00134/latest/text" },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "ASIC: credit regulation", url: "https://asic.gov.au/regulatory-resources/credit/" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/compare/small-business-exemption-vs-app-entity", "/privacy-reform/automated-decision-making-transparency", "/templates/collection-notice-template", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
