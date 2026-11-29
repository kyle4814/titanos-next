import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "it-managed-service-providers",
  label: "IT managed service providers",
  title: "Privacy Act for IT Managed Service Providers in Australia",
  metaDescription: "An MSP holds the keys to its clients' data. See how the Privacy Act, breach notification and ASD guidance apply to your own business and to your customers.",
  h1: "The Privacy Act for IT managed service providers",
  intro: [
    "An IT managed service provider can be caught by the Privacy Act 1988 in two separate ways: through its own records, and through the client data it can reach. Your customers that are APP entities remain responsible for the personal information on their systems, and they will increasingly ask you to prove how you protect it.",
    "This page covers whether your own turnover keeps you outside the Act, how a breach on your platform plays out for customers, what ASD says about MSP risk, and a checklist for contracts and access.",
  ],
  sections: [
    {
      h2: "Are you an APP entity yourself?",
      body: [
        "Section 6D(1) treats a business with turnover of AU$3,000,000 or less as a small business, and section 6D(3) makes the operator exempt unless section 6D(4) applies. Paragraph (e) removes a business that is a contracted service provider for a Commonwealth contract, whether or not it is a party to that contract. An MSP supporting a federal agency or one of its suppliers should check its subcontract. Paragraph (d) catches a business that provides a benefit to collect personal information from others, which can describe some data enrichment or lead services.",
        "Even a small operator that is outside the Act is exposed to the statutory tort in Schedule 2, which gives an individual a cause of action against \"another person\" for a serious, intentional or reckless invasion of privacy. Your customers' contracts will also flow the APPs down to you in practice.",
      ],
    },
    {
      h2: "Why your customers care about your controls",
      body: [
        "Under section 6(1), an entity holds personal information if it has possession or control of a record that contains it. A customer that hosts patient, client or staff records with you still holds them, so APP 11.1 obliges the customer to take reasonable steps to protect them, and APP 11.3 says those steps include technical and organisational measures. A customer cannot meet that duty by pointing at the MSP, so the contract and your evidence become the proof.",
        "Overseas support teams, offshore monitoring tools and cloud backups also matter. APP 8.1 requires an entity, before it discloses personal information to an overseas recipient, to take reasonable steps to ensure the recipient does not breach the APPs. If your help desk sits in another country and sees a customer's files, expect questions about it.",
      ],
    },
    {
      h2: "When your platform is breached",
      body: [
        "A compromise of an MSP's tools can expose many customers at once. Section 26WE defines an eligible data breach for an entity that holds the information, and the same incident can be an eligible breach of several entities. Sections 26WJ and 26WM say that once one entity has done its assessment and notified, the others are relieved of those steps for the same breach. That makes clarity vital: the contract should say who assesses, who writes the statement for the OAIC under section 26WK, and who contacts the individuals under section 26WL.",
        "Each affected customer still needs to know quickly, because the 30 day assessment period in section 26WH runs from the moment an entity is aware of reasonable grounds to suspect a breach. An MSP that learns of an incident and sits on it is spending its customers' time.",
      ],
    },
    {
      h2: "What ASD expects of providers and customers",
      body: [
        "ASD's guidance for MSP customers recommends putting security expectations in the contract, including incident notification clauses that cover compromise of the MSP's own systems. It advises customers to segment their network from the provider's, use least privilege accounts that are attributable to the provider, enable multi-factor authentication on remote access, and review logs independently. ASD's guidance for the providers themselves lists securing their own network to recognised standards, least privilege and multi-factor authentication on all customer systems, separating customer environments, and keeping monitoring and incident response plans.",
        "Many customers now ask which Essential Eight maturity level you operate at. ASD describes four levels from zero to three, and our [Essential Eight guide](/guides/essential-eight-small-business) explain what each asks. A provider that can show its own maturity level, and the level it manages for each client, answers a question that is otherwise a deal breaker.",
      ],
    },
  ],
  checklistHeading: "MSP privacy and security checklist",
  checklist: [
    "Decide whether any section 6D(4) limb applies to you, including a Commonwealth subcontract, and record the answer with a date.",
    "Keep a register of every customer system you can reach, the accounts you use and who holds them.",
    "Use separate, named accounts for each technician, with multi-factor authentication on every remote path.",
    "Separate each customer's environment and credentials, so one stolen password cannot open a second customer.",
    "Write an incident notification clause with a clock, and agree in the contract who assesses and who notifies under the breach scheme.",
    "List every offshore person, tool and backup location that can see customer data, and tell customers.",
    "Log your own access to customer systems and keep the logs where your technicians cannot edit them.",
    "Publish a short security and privacy statement for customers, including the Essential Eight maturity level you operate at.",
    "Run a breach exercise with a real customer scenario at least once a year, and record the lessons.",
    "Offboard technicians the same day they leave, and review privileged accounts every quarter.",
  ],
  faqs: [
    {
      q: "Does the Privacy Act regulate me as a processor?",
      a: "The Act has no separate processor category. What counts is whether you are an APP entity yourself and whether you hold information, which section 6(1) ties to possession or control of a record. Your customer's duties stay in place either way.",
    },
    {
      q: "If a customer is breached through my tools, who tells the OAIC?",
      a: "Both of you may have an eligible data breach. Sections 26WJ and 26WM relieve an entity once another entity has completed the assessment, statement and notification, so agree in writing in advance who does it.",
    },
    {
      q: "Do I need an Essential Eight assessment?",
      a: "No law requires it of a private MSP. It is a recognised way to show customers what you operate, and ASD publishes a maturity model and assessment guide.",
    },
    {
      q: "Can my customers rely on a clause that says the MSP is responsible?",
      a: "A clause can allocate cost and duties between you. It does not move the customer's own obligation under APP 11 to take reasonable steps to protect personal information it holds, so most customers want evidence as well.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6, 6D, 26WE to 26WM and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "ASD: How to manage your security when engaging a managed service provider", url: "https://www.cyber.gov.au/publication/how-to-manage-your-security-when-engaging-a-managed-service-provider" },
    { label: "ASD: Managed service providers, how to manage risk to customer networks", url: "https://www.cyber.gov.au/publication/managed-service-providers-how-to-manage-risk-to-customer-networks" },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/guides/essential-eight-small-business", "/privacy-act", "/products/breach-response-runbook", "/compare/small-business-exemption-vs-app-entity", "/scan", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
