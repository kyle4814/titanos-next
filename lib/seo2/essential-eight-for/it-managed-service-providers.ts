import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "it-managed-service-providers",
  label: "IT managed service providers",
  title: "Essential Eight for IT Managed Service Providers",
  metaDescription: "What the ASD Essential Eight means for an IT managed service provider: RMM tools, privileged client access, expected maturity, threats and a checklist.",
  h1: "The Essential Eight for IT managed service providers",
  intro: [
    "A managed service provider (MSP) should hold itself to a higher standard than the clients it serves, and a sound target is maturity level two on the Essential Eight, with level one as the minimum. The Essential Eight is the Australian Signals Directorate's (ASD) list of eight mitigation strategies. An MSP is a high-value target because one compromised tool can reach every client at once.",
    "This page is for owners of MSPs and for clients who want to ask the right questions. It covers the systems an MSP runs, the threats, what customers may expect, and a checklist. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why an MSP is a different kind of target",
      body: [
        "You hold administrator access to other businesses. Your remote monitoring and management (RMM) tool, remote support software, password vault, documentation platform and backup console are each a path into many networks. An attacker who takes over a technician's account does not need to attack your clients one by one.",
        "That concentration is the reason your own controls matter more than a typical office's. If your clients ask what you do to protect their data, they are asking about these tools.",
      ],
    },
    {
      h2: "Threats that matter here",
      body: [
        "The usual problems are a phished technician account, a stolen session or token for the RMM, a vulnerable remote access service left exposed to the internet, and ransomware pushed out through management tools. Payment redirection against your own finance team is also common, because your invoices are large and regular.",
        "ASD's Essential Eight pages explain why the strategies suit these attacks, and Scamwatch publishes warning signs for payment scams.",
      ],
    },
    {
      h2: "What customers and insurers may ask",
      body: [
        "No general law sets a level for MSPs. Customers who must meet obligations of their own, such as a government supplier or a business under a contract, may flow requirements down to you. Insurers also ask about multi-factor authentication, backups and privileged access. Answer with evidence: the level you assessed, the model edition you used and the date.",
        "If you handle personal information for clients, the Privacy Act can apply to you directly or through the client's duties, and the notifiable data breaches scheme can require quick assessment. The Office of the Australian Information Commissioner (OAIC) explains the roles.",
      ],
    },
    {
      h2: "Applying the eight to an MSP",
      body: [
        "This page follows the November 2023 edition of the maturity model, the edition on ASD's page when we checked. Look for a newer edition before you commit to a target.",
      ],
      table: {
        caption: "Essential Eight strategies applied to MSP tooling",
        head: ["Strategy", "MSP focus"],
        rows: [
          ["Multi-factor authentication", "Every technician login to RMM, PSA, vault, backup console and client tenants"],
          ["Restrict administrative privileges", "Named technician accounts, time limited elevation, no shared admin passwords"],
          ["Patch applications and operating systems", "Internet-facing tools and technician laptops on the shortest timetable"],
          ["Application control", "Technician laptops and jump hosts run approved software only"],
          ["Configure Microsoft Office macro settings", "Block internet macros on all staff machines"],
          ["User application hardening", "Browsers and readers set to block risky content"],
          ["Regular backups", "Your own systems and each client's backups, kept apart from admin credentials"],
        ],
      },
    },
    {
      h2: "Separating your tools from client networks",
      body: [
        "Keep each client's credentials in separate vault folders, log technician sessions where you can, and make sure a backup console cannot be changed with the same password used for daily work. Level two adds central logging of privileged events, which helps you answer a client who asks what a technician did.",
      ],
    },
  ],
  checklistHeading: "Managed service provider Essential Eight checklist",
  checklist: [
    "List every tool with client access: RMM, remote support, PSA, password vault, documentation platform and backup console.",
    "Require phishing-resistant multi-factor authentication where available, and at least an authenticator app everywhere else, for every technician.",
    "Use named technician accounts and remove shared administrator passwords, with access removed on the day a technician leaves.",
    "Give technicians separate daily and administrator accounts, with elevation only when a task needs it.",
    "Patch internet-facing tools first and keep a record of how fast critical updates are applied.",
    "Apply application control on technician laptops and any jump host.",
    "Block macros from the internet and harden browsers on all staff machines.",
    "Back up your own systems and keep backup credentials separate from technician logins, then test a restore.",
    "Send logs from privileged tools to a central place and review them on a set schedule.",
    "Record your level on each strategy, the model edition used and the next review date, ready for customer questions.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight mandatory for MSPs?",
      a: "No general law requires it, but customers, insurers and government contracts may ask for it.",
    },
    {
      q: "Why aim for level two?",
      a: "Your access to client networks raises the cost of a compromise, and ASD ties the target level to that risk.",
    },
    {
      q: "Can a client audit us?",
      a: "That depends on your contract. Agree on what evidence you provide, such as your assessment and the model edition used.",
    },
    {
      q: "Who is responsible when a client is breached through our tool?",
      a: "It depends on the contract and the facts, so get legal advice for a specific case. Keep logs that show who did what.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-act/for/it-managed-service-providers", "/essential-eight/controls/moving-from-maturity-level-one-to-two", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
