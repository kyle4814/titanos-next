import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "managed-service-provider-vs-compliance-specialist",
  label: "IT provider or compliance specialist",
  title: "IT Provider or Compliance Specialist: Who Does What?",
  metaDescription: "A managed IT provider runs your systems, a compliance specialist checks what the law expects. See who owns which Privacy Act duty and what to ask each one.",
  h1: "Managed IT provider or compliance specialist: who is responsible for what?",
  intro: [
    "A managed service provider keeps your devices, email and backups running. A compliance specialist checks whether your handling of personal information and your security controls meet what the Privacy Act and frameworks like the Essential Eight expect, and keeps the evidence. They overlap at the edges, but they answer different questions, and hiring one does not discharge a duty that sits with you.",
    "If the Privacy Act covers your business, the legal duties belong to the business that holds the information, not to its suppliers. This page sets out where each provider fits, what the Act says about suppliers and overseas storage, and the questions that expose gaps. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The duty stays with the business that holds the data",
      body: [
        "The Act defines holding by possession or control of a record containing personal information. Australian Privacy Principle 11.1 then requires an APP entity that holds personal information to take reasonable steps to protect it from misuse, interference, loss and unauthorised access, modification or disclosure, and APP 11.3 says those steps include technical and organisational measures. Nothing in APP 11 moves that duty to a supplier. A provider can carry out the steps, but you remain the one who must be able to show they are reasonable.",
        "The same logic applies to breaches. Under section 26WK, the entity that is aware of reasonable grounds to believe an eligible data breach has happened must prepare a statement and give it to the Commissioner as soon as practicable. Section 26WJ says that where a breach is an eligible data breach of more than one entity, one entity's compliance can cover the others, which is why your contract should say who does the work. Where a supplier sends information to a person outside Australia, APP 8.1 asks you to take reasonable steps to ensure the overseas recipient does not breach the principles, and section 16C can treat that recipient's breach as yours.",
      ],
    },
    {
      h2: "What each provider is built to do",
      body: ["The split below describes typical roles. Check your own contract, because some providers include compliance work and some specialists include technical work."],
      table: {
        caption: "Typical scope of a managed IT provider compared with a compliance specialist",
        head: ["Area", "Managed IT provider", "Compliance specialist"],
        rows: [
          ["Main job", "Operates and supports devices, networks, email, cloud tenancies and backups.", "Assesses practices and controls against a standard, and produces policies, registers and evidence."],
          ["Privacy Act", "Applies technical settings you ask for, such as encryption and access control.", "Maps personal information, tests the policy against APP 1.4, and prepares the breach plan under Part IIIC."],
          ["Essential Eight", "Implements controls such as patching, multi-factor authentication and backups.", "Assesses those controls against a target maturity level and records the evidence."],
          ["Independence", "Reports on controls it also built, unless a second party reviews them.", "Can give a view on someone else's implementation."],
          ["Ongoing rhythm", "Day-to-day tickets, updates and monitoring of systems.", "Periodic reviews, change-triggered updates and a record of decisions."],
          ["Who the contract protects", "Service levels for uptime and response.", "Quality of the findings and the record kept."],
        ],
      },
    },
    {
      h2: "Where the gaps appear",
      body: ["Most trouble sits in the space between the two roles, not inside either one."],
      bullets: [
        "Nobody owns the data map, so the privacy policy describes systems the IT provider has since changed.",
        "The provider patches on its own schedule, and nobody compares it with the maturity model, which expects critical fixes for online services within 48 hours and others within two weeks at Maturity Level One.",
        "Backups run, but nobody tests a restore, which the model lists as part of disaster recovery exercises.",
        "Admin accounts are shared with the provider, and nobody reviews who still has access after staff or suppliers change.",
        "The contract is silent on breach notice, so you learn about an incident after your own assessment window has started. Section 26WH expects a reasonable and expeditious assessment, with all reasonable steps to finish within 30 days.",
      ],
    },
    {
      h2: "Questions that tell you which one you need",
      body: [
        "Ask your IT provider what it will tell you, and how fast, if it suspects unauthorised access to your data. Ask where your data is stored, which staff and subcontractors can reach it, and what it logs. Ask for the last restore test and the last access review.",
        "Ask a compliance specialist what evidence you will hold at the end, what it needs from your IT provider, and what it will not assess. A sensible arrangement uses both. The provider builds and runs the controls, a separate party reviews them against the standard, and one person in your business owns the answers. If you are unsure where you stand, our [free audit](/free-audit) reads your public posture and policy wording first, and you can [book a call](/book) to talk through the split.",
      ],
    },
  ],
  checklistHeading: "How to divide the work",
  checklist: [
    "Write down who in your business owns privacy and security decisions, whatever you outsource.",
    "List every system and supplier that holds personal information, and where each stores it.",
    "Check the IT contract for breach notice timing, access to logs, subcontractors and data return on exit.",
    "Ask the provider to show multi-factor authentication, patch status and the last restore test.",
    "Decide which controls the provider implements and who independently reviews them.",
    "Confirm the privacy policy and collection notices match the systems as they are today.",
    "Agree who prepares the statement and contacts the OAIC and affected people if a breach happens.",
    "Review admin and supplier access every quarter and after any staff change.",
    "Keep a dated record of questions asked, answers received and decisions made.",
  ],
  faqs: [
    {
      q: "Is my IT provider liable if my data is breached?",
      a: "That depends on your contract and the facts. Under the Act the duty to protect personal information and to notify an eligible data breach sits with the entity that holds it. Your contract decides what you can recover from the provider.",
    },
    {
      q: "Can one firm do both jobs?",
      a: "Yes, and many do. The risk is that one firm builds the controls and then reports on its own work. Ask how the assessment is kept separate, or have a second party review it.",
    },
    {
      q: "Do I need a compliance specialist if I am an exempt small business?",
      a: "Not for the Act's principles, unless an exception applies. A specialist is still useful when a client contract, tender or insurer asks for evidence. Our page on the [exemption and APP entity status](/compare/small-business-exemption-vs-app-entity) explains the test.",
    },
    {
      q: "Does a cloud provider overseas change my duties?",
      a: "It can. If you disclose personal information to a recipient outside Australia, APP 8.1 applies, and section 16C can treat the recipient's breach as yours in some cases. Check what your suppliers say about storage and access.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988: APPs 8 and 11, sections 6, 16C, 26WH, 26WJ and 26WK (legislation.gov.au)", url: ACT },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/compare/essential-eight-self-assessment-vs-independent-assessment", "/compare/one-off-audit-vs-monthly-monitoring", "/guides/essential-eight-small-business", "/offers/privacy-essential-eight-pack", "/privacy-act", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
