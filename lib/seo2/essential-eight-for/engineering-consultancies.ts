import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "engineering-consultancies",
  label: "Engineering consultancies",
  title: "Essential Eight for Engineering Consultancies",
  metaDescription: "What the ASD Essential Eight means for an engineering consultancy: CAD and model files, client portals, likely maturity level, threats and a numbered checklist.",
  h1: "The Essential Eight for engineering consultancies",
  intro: [
    "An engineering consultancy should aim for maturity level one on all eight Essential Eight strategies, and expect government, utility or defence-linked clients to ask for more in writing. The Essential Eight is a set of eight mitigation strategies published by the Australian Signals Directorate (ASD), and level one is built for the attacker who starts with stolen passwords and software that has not been updated.",
    "Your risk is different from an office that only sends invoices. You hold other people's designs, site data and project programmes, and you often hold them for assets that matter to the public. This page walks through what you run, what tends to go wrong, and what to do first. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What an engineering practice actually runs",
      body: [
        "Most consultancies run a mix of desktop design software, a document control system or shared drive for drawings and models, a project management tool, timesheets and payroll, Microsoft 365 or Google Workspace for mail, and a client portal or file transfer service for issuing documents. Larger firms add a point cloud or analysis workstation that is powerful, expensive and rarely rebuilt.",
        "Each of those is a place where a login can be stolen or a file can be changed. A modelling workstation that has not been patched for a year is a weakness even if it never opens email, because staff move files onto it from machines that do.",
      ],
    },
    {
      h2: "Threats that fit this sector",
      body: [
        "The common problems are not exotic. Staff are phished for Microsoft 365 passwords, a supplier or client mailbox is taken over and used to send a fake request to change bank details, and ransomware locks a project server in the middle of a delivery. Remote access for site staff and sub-consultants widens the number of logins that can be guessed or reused.",
        "ASD's guidance on the Essential Eight explains the reasoning: most of these attacks use common tools rather than custom ones. For fraud aimed at payments, Scamwatch publishes reporting and warning-sign information you can pass to your accounts team.",
      ],
    },
    {
      h2: "Which maturity level a client is likely to expect",
      body: [
        "No general law sets a level for private consultancies. What you will meet instead is a clause in a contract, a pre-qualification questionnaire or a supplier security schedule. Government agencies are directed to the Essential Eight through the Protective Security Policy Framework, and they may flow requirements down to suppliers who touch their information. We cannot tell you what a given client will ask for, so ask for the clause in writing and map it to the model.",
        "Treat level one as the floor you can defend today. Move to level two when a contract says so, when you design assets whose failure would be serious, or when you hold material a client has marked as sensitive.",
      ],
    },
    {
      h2: "How the eight apply to design work",
      body: [
        "The wording below follows the November 2023 edition of the maturity model, which was the edition shown on ASD's page when this page was checked. Check the page for a newer edition before you commit to a target.",
      ],
      bullets: [
        "**Application control.** Limit what can run on staff machines to approved software, with a separate, documented path for the engineer who needs to test a new tool.",
        "**Patching.** Applications and operating systems are patched on ASD's timetable. Where a licensed analysis package cannot be updated because it breaks a project, record the exception and isolate that machine.",
        "**Macros and hardening.** Block Office macros from the internet and stop web browsers running Flash or Java content where a business need does not exist.",
        "**Administrator accounts.** Use a separate administrator login for IT tasks, never for email or browsing.",
        "**Multi-factor authentication.** Turn it on for mail, file sharing, the project portal and every remote connection.",
        "**Backups.** Back up project data on a schedule, keep a copy that ordinary accounts cannot delete, and test a restore of a large model.",
      ],
    },
    {
      h2: "The Privacy Act question",
      body: [
        "A consultancy with annual turnover of three million dollars or less usually falls inside the Privacy Act's small business exemption and so outside the Australian Privacy Principles, but not always, and staff records, client contact details and site photographs that identify people can still matter. If the Act applies, Australian Privacy Principle 11 requires reasonable steps to protect personal information, and the notifiable data breaches scheme applies when a breach is likely to cause serious harm. The Office of the Australian Information Commissioner (OAIC) explains how to test whether you are covered.",
      ],
    },
  ],
  checklistHeading: "Engineering consultancy Essential Eight checklist",
  checklist: [
    "List where project data lives: file server, cloud drive, document control system, laptops, site tablets and any external drives.",
    "Switch on multi-factor authentication for email, the project portal, cloud storage and every remote connection used by staff and sub-consultants.",
    "Give each engineer and drafter a personal login and remove leavers and finished sub-consultants on the day they stop.",
    "Create separate administrator accounts and stop anyone browsing the web or reading email from them.",
    "Turn on automatic updates for operating systems, browsers and design software, and write down each machine that cannot be updated with the reason.",
    "Block macros in files that come from the internet and apply application control to standard office machines first.",
    "Back up project files and settings, keep one copy offline or immutable, and restore a real model each quarter.",
    "Read your client contracts and pre-qualification forms for security clauses and record the maturity level each one implies.",
    "Write a one page incident plan naming who isolates a machine, who calls the IT provider and who decides on notification.",
    "Record your current level on each strategy against the model edition you used and set a review date.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight mandatory for engineering firms?",
      a: "Not by a general law for private firms. A client, funder or insurer may require it through a contract or questionnaire, so ask for the exact clause.",
    },
    {
      q: "Do we need level two to win government work?",
      a: "It depends on the agency and the contract. Agencies set their own requirements, so read the tender documents and map each clause to the maturity model.",
    },
    {
      q: "What about older workstations running specialist software?",
      a: "Document the exception, keep the machine off the general network and away from email, and set a date to replace it.",
    },
    {
      q: "Who looks after this if we have no IT staff?",
      a: "Your IT provider can do the technical work, but you stay responsible for the outcome. Ask them for a written statement of your level on each strategy.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/essential-eight/controls/maturity-level-one-checklist", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
