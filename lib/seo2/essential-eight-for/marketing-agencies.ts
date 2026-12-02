import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "marketing-agencies",
  label: "Marketing agencies",
  title: "Essential Eight for Marketing Agencies",
  metaDescription: "What the ASD Essential Eight means for a marketing agency: client ad accounts, shared logins, CRM exports, expectations, threats and a numbered checklist.",
  h1: "The Essential Eight for marketing agencies",
  intro: [
    "A marketing agency should aim for maturity level one on all eight Essential Eight strategies, and start by sorting out who holds the keys to client accounts. The Essential Eight is the Australian Signals Directorate's (ASD) list of eight mitigation strategies, and level one targets attacks that use stolen passwords and unpatched software.",
    "Agencies carry other people's property: ad accounts with live budgets, social pages, website logins, email lists and analytics. A taken-over ad account can spend a client's money within hours. This page covers the systems, threats, what clients may ask and the first steps. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What an agency holds for clients",
      body: [
        "A typical agency has delegated access to advertising platforms, social media pages, website admin panels, email marketing tools, a CMS and analytics, plus files of brand assets and customer lists supplied for campaigns. Staff, freelancers and offshore contractors often reach these through shared credentials in a spreadsheet or a messaging channel.",
        "Shared credentials are the weak point. They cannot be tied to a person, they are rarely rotated, and they travel with whoever leaves.",
      ],
    },
    {
      h2: "Threats that fit agency work",
      body: [
        "Common incidents are a phished staff login that gives an attacker access to client ad accounts, a fake invoice sent from a hijacked mailbox, malicious files disguised as briefs or creative assets, and ransomware on the shared creative drive. Social pages are also taken over to run scams in the client's name.",
        "Scamwatch publishes warning signs for these scams, and ASD's Essential Eight pages explain why the strategies suit them.",
      ],
    },
    {
      h2: "Client expectations and privacy",
      body: [
        "No general law names the Essential Eight for agencies. Clients, particularly larger brands, financial services and government bodies, may add security terms to a services agreement or a vendor questionnaire. Ask for the clause in writing, answer with what you can evidence, and record the model edition you used.",
        "When you receive customer lists for a campaign, you may handle personal information for the client. Whether the Privacy Act covers you depends on your size and activities, and the Office of the Australian Information Commissioner (OAIC) explains the test. Spam and marketing rules are a separate topic that your campaign work will also need to follow.",
      ],
    },
    {
      h2: "Level one in a creative studio",
      body: [
        "This page uses the November 2023 edition of the maturity model, the edition on ASD's page when we checked. Look for a newer edition first.",
      ],
      bullets: [
        "**Delegated access.** Use each platform's partner or manager access in place of shared passwords, so every action ties to a named person.",
        "**Multi-factor authentication.** Required for email, the password vault, the creative drive and each ad and social platform that offers it.",
        "**Freelancers.** Give time limited access to specific accounts and remove it when the project ends.",
        "**Macros and downloads.** Block internet macros, and open client-supplied files in a protected view first.",
        "**Backups.** Back up creative files and campaign data, with one copy that a normal account cannot delete.",
      ],
    },
    {
      h2: "A password vault in place of a spreadsheet",
      body: [
        "A vault with per-client folders and logged access replaces the spreadsheet of logins. It lets you cut off one person without changing everything and gives you something to show a client who asks how credentials are held.",
      ],
    },
  ],
  checklistHeading: "Marketing agency Essential Eight checklist",
  checklist: [
    "List every client account you can reach: ad platforms, social pages, websites, email tools and analytics, with the named owner in each case.",
    "Replace shared passwords with partner or manager access, and move any that remain into a password vault.",
    "Turn on multi-factor authentication for agency email, the vault, the creative drive and every client platform that supports it.",
    "Give freelancers and contractors time limited access to named accounts and remove it when the work ends.",
    "Keep administrator rights for IT on separate accounts held by one or two people.",
    "Turn on automatic updates for operating systems, browsers and creative software, and replace unsupported machines.",
    "Block macros from the internet and set browsers to the hardened options in ASD guidance.",
    "Use application control on finance and admin machines first, then extend it to creative desktops.",
    "Back up creative and campaign files, keep an offline copy and restore a test project each quarter.",
    "Record your level on each strategy, the model edition used and the next review date, ready for client questionnaires.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight a legal requirement for agencies?",
      a: "Not under a general law. A client contract or vendor questionnaire may require it, so ask for the clause.",
    },
    {
      q: "Why are shared logins such a problem?",
      a: "They cannot be tied to one person, are rarely changed and stay active after staff or freelancers leave.",
    },
    {
      q: "Do we need to tell a client if their ad account is compromised?",
      a: "Check your contract, which usually sets the notice period. If personal information is involved, assess the notifiable data breaches scheme as well.",
    },
    {
      q: "Where should a small agency start?",
      a: "Multi-factor authentication on email and every client platform, a password vault, then backups of creative files.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-act/for/marketing-agencies", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
