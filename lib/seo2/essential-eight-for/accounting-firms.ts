import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "accounting-firms",
  label: "Accounting firms",
  title: "Essential Eight Level Two for Accounting Firms",
  metaDescription: "When a growing accounting firm should move from Essential Eight level one to level two, what changes at each strategy, and the tax agent and Privacy Act duties.",
  h1: "Essential Eight level two for accounting firms",
  intro: [
    "A firm of around twenty staff or more, with several partners, a client portal and perhaps an offshore team, should treat Essential Eight maturity level one as the minimum and plan for level two. ASD describes level two as defending against attackers who invest more time, tailor phishing and try to get around weak multi-factor authentication.",
    "Our page for [accounting and bookkeeping practices](/essential-eight/for/accounting-practices) covers the level one basics for a small practice. This page is for the firm that has outgrown that: what level two adds, who in the firm should own it, and which legal duties make the decision easier.",
  ],
  sections: [
    {
      h2: "Why size changes the answer",
      body: [
        "A bigger firm has more logins, more shared mailboxes, more contractors and more accounts held by people who left two years ago. Each one is a chance for a phished password to work. The firm also holds a deeper pool of client data, so an attacker who gets in once can read many engagements. ASD ties the target level to how attractive you are and how bad a compromise would be, and a firm acting for businesses, trusts and high net worth families sits higher on both counts than a sole practitioner.",
        "The model also says to reach the same level on all eight strategies before moving up, so level two is a firm-wide project, not an upgrade for the partners' laptops.",
      ],
    },
    {
      h2: "What level two adds, strategy by strategy",
      body: [
        "The model's Appendix B lists the requirements. These are the differences that matter most to a firm.",
      ],
      table: {
        caption: "Selected differences between maturity level one and level two",
        head: ["Strategy", "Level one", "Level two adds"],
        rows: [
          ["Multi-factor authentication", "Required for online services holding sensitive data", "Phishing-resistant methods, MFA for all users and privileged users, central logging of MFA events"],
          ["Restrict administrative privileges", "Validated requests and dedicated admin accounts", "Access disabled after 12 months unless revalidated, and after 45 days of inactivity, plus central logging of privileged events"],
          ["Application control", "Workstations and user profile folders", "Internet-facing servers, Microsoft's recommended blocklist, annual rule validation and event logging"],
          ["Patch applications", "Scanning and patching for online services, office suites and browsers", "Fortnightly scanning and one-month patching for other applications as well"],
          ["Regular backups", "Unprivileged accounts cannot modify or delete backups", "Privileged accounts, other than backup administrators, also cannot modify or delete backups"],
          ["Logging and response", "Not required", "Events analysed in a timely way, incidents reported to ASD as soon as possible and a response plan enacted"],
        ],
      },
    },
    {
      h2: "The legal duties that point the same way",
      body: [
        "A registered tax or BAS agent must follow the Code of Professional Conduct in section 30-10 of the Tax Agent Services Act 2009. Subsection (6) says that unless you have a legal duty, you must not disclose information about a client's affairs to a third party without the client's permission. A mailbox takeover that exposes client files is the type of event that puts that duty under strain.",
        "Firms with annual turnover above AU$3 million are not small business operators, because section 6D(4)(a) takes them outside the exemption. They must meet APP 11.1 and, under section 26WH, assess a suspected eligible data breach within 30 days. A firm that holds tax file numbers is also a file number recipient under section 11.",
        "A firm that sends work to an offshore team or cloud processor should apply APP 8.1, which asks for reasonable steps to make sure the overseas recipient handles the information consistently with the Australian Privacy Principles. Finally, a business above the AU$3 million turnover threshold that pays a ransomware demand must report the payment within 72 hours under section 27 of the Cyber Security Act 2024.",
      ],
    },
    {
      h2: "Who owns it inside the firm",
      body: [
        "Name one partner as the sponsor and one person, in-house or at your managed provider, as the owner of each strategy. Ask the owner for a short written statement each quarter: the level reached, the exceptions with their compensating controls, and the next review date. ASD says independent certification is not required, but a client, insurer or regulator may ask for an assessment, so keep your evidence in a form someone else could audit.",
      ],
    },
  ],
  checklistHeading: "Accounting firm level two checklist",
  checklist: [
    "Appoint a partner as sponsor and name an owner for each of the eight strategies.",
    "Inventory every user, shared mailbox, service account and contractor login, and remove anything without a named owner.",
    "Move partners and staff who handle client files to phishing-resistant multi-factor authentication such as security keys or passkeys.",
    "Revalidate privileged access every year, and disable administrator accounts that have been idle for 45 days.",
    "Run a vulnerability scanner on a fixed schedule and track patch times against the 48 hour, two week and one month limits.",
    "Turn on central logging for sign-ins, admin changes and application control events, and review alerts weekly.",
    "Apply application control to servers as well as laptops and review the rule set each year.",
    "Separate backup administration from daily administration and test a restore of a full client file set twice a year.",
    "Review every overseas team or cloud processor against APP 8.1 and confirm what client data they can reach.",
    "Write and rehearse an incident plan covering who tells the Information Commissioner, ASD, the insurer and affected clients.",
  ],
  faqs: [
    {
      q: "Is level two required for an accounting firm?",
      a: "No law requires it for a private firm. Your target should reflect the data you hold and who you act for, and a client contract, insurer or regulator can ask for an assessment.",
    },
    {
      q: "How is level two different from level one in practice?",
      a: "It mainly adds phishing-resistant multi-factor authentication, wider application control, tighter control of privileged and backup accounts, and logging with a response process.",
    },
    {
      q: "Does the Tax Agent Services Act mention cyber security?",
      a: "Section 30-10 sets a confidentiality duty and a competence duty rather than naming controls. The Essential Eight is a practical way to show you take reasonable care of client information.",
    },
    {
      q: "Do we have to tell clients about a breach?",
      a: "If an eligible data breach is likely to cause serious harm, the Privacy Act requires notification to the individuals affected and the Information Commissioner. Take legal advice on a specific incident.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Essential Eight maturity model FAQ", url: `${CYBER}/essential-eight-maturity-model-faq` },
    { label: "Tax Agent Services Act 2009, section 30-10 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2009A00013/latest/text" },
    { label: "Privacy Act 1988, sections 6D, 11, 26WH and APPs 8 and 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Cyber Security Act 2024, section 27 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Tax Practitioners Board", url: "https://www.tpb.gov.au/" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/essential-eight/for/accounting-practices", "/guides/essential-eight-small-business", "/offers/privacy-essential-eight-pack", "/industries/accountants", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
