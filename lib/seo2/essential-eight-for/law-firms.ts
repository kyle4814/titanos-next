import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "law-firms",
  label: "Law firms",
  title: "Essential Eight for Law Firms and Legal Practices",
  metaDescription: "How a law firm can reach ASD Essential Eight maturity level one, and how that supports solicitor confidentiality, trust money and the new AUSTRAC duties.",
  h1: "The Essential Eight for law firms and legal practices",
  intro: [
    "A law firm does not have to meet the Essential Eight by law, but it carries a duty that makes the model a practical fit: a solicitor must not disclose confidential client information, and a stolen mailbox discloses it just as surely as a careless conversation. Maturity level one is the sensible target for most small and mid-sized practices.",
    "This page explains what level one asks for in a legal setting, where the duty of confidentiality, the Privacy Act and the new AUSTRAC obligations meet it, and the order we would work in.",
  ],
  sections: [
    {
      h2: "What a law firm holds that others do not",
      body: [
        "A practice file combines identity documents, financial statements, medical reports, family court material, draft contracts and settlement figures, often years of it. Much of it is privileged, and some of it is worth money to someone before it is public, such as a pending acquisition or a contested will.",
        "Payment instructions are the second target. Trust account details, settlement amounts and disbursement requests move by email, and an attacker who reads a thread can write the one message that sends funds to the wrong account. Both risks start the same way, with one staff login that was phished, reused or guessed.",
      ],
    },
    {
      h2: "The professional duty comes first",
      body: [
        "Rule 9.1 of the Australian Solicitors' Conduct Rules says a solicitor must not disclose information confidential to a client that was acquired during the engagement, except to people inside the practice or engaged to deliver or administer the legal services, and subject to the exceptions in the rules. The rules are adopted in each state and territory, so read the version that binds you. The Law Council publishes the current text.",
        "Nothing in rule 9 names a cyber control. A regulator or insurer asked to judge whether a firm took reasonable care would still look for evidence of ordinary measures, and the Essential Eight is the Government's own baseline. Keeping a dated record of your position is the cheapest evidence you can create.",
      ],
    },
    {
      h2: "Level one, read through a legal practice",
      body: [
        "ASD describes level one as protection against attackers who use widely available methods rather than targeting one victim. That is the threat to a firm of ten lawyers. These are the requirements that matter most in practice:",
      ],
      bullets: [
        "**Multi-factor authentication** for email, the practice management and document systems, remote access and any client portal. ASD's level one text covers a firm's own online services and third-party ones that hold sensitive data.",
        "**Restricted administrative privileges.** Partners and principals often hold administrator rights because they set up the system. Level one asks for a dedicated privileged account used only for administration, which cannot browse the web or read email.",
        "**Macros.** Precedent libraries and costing spreadsheets often rely on Word and Excel macros. Level one blocks macros in files that come from the internet and disables them for people with no demonstrated business need.",
        "**Backups.** Matter files, email and the practice management database are backed up, restoration is tested, and ordinary staff accounts cannot change or delete the backups.",
        "**Patching.** Critical vulnerabilities in internet-facing systems are fixed within 48 hours, and workstations are patched within a month.",
        "**Application control and application hardening.** Only approved software runs on workstations, and browsers do not process Java or web advertisements.",
      ],
    },
    {
      h2: "AUSTRAC adds a second reason from 1 July 2026",
      body: [
        "AUSTRAC states that lawyers, conveyancers, accountants and real estate professionals who provide certain designated services have been regulated under the anti-money laundering and counter-terrorism financing regime from 1 July 2026. A firm in scope must enrol and keep an AML/CTF program. That program sits on customer identification records, which are exactly the documents an intruder wants.",
        "Check on AUSTRAC's site whether your services are designated services before assuming either way. Whatever the answer, identity records collected for the program are personal information that APP 11 requires you to protect and later destroy when no longer needed, unless a law requires you to keep them.",
      ],
    },
    {
      h2: "Where the Privacy Act applies",
      body: [
        "Section 6D of the Privacy Act 1988 exempts a small business operator with annual turnover of AU$3 million or less, but not one that holds health information while providing a health service, trades in personal information or meets other listed exceptions. A firm over the threshold is an APP entity. APP 11.3 says reasonable steps include technical and organisational measures.",
        "If an eligible data breach is suspected, the entity must complete an assessment within 30 days of becoming aware. Hold a plain incident plan that says who decides, who calls the insurer and who tells affected clients.",
      ],
    },
  ],
  checklistHeading: "Law firm Essential Eight checklist",
  checklist: [
    "Map where client information lives: email, the practice management system, document storage, personal devices and paper scans.",
    "Turn on multi-factor authentication for every lawyer, paralegal and assistant, starting with email and remote access.",
    "Review who holds administrator rights and move administration to separate accounts used for nothing else.",
    "Block macros from internet files and keep them for the few people who can show a reason.",
    "Apply operating system and browser updates on a set schedule, and retire anything the vendor no longer supports.",
    "Back up matter files and email, keep one copy that staff accounts cannot reach, and restore a sample file each quarter.",
    "Write a payment verification rule: any change to bank details is confirmed by phone on a number from the file.",
    "Check on AUSTRAC's site whether you provide a designated service and, if so, enrol and write your program.",
    "Set a retention and destruction schedule for identity documents and closed files, honouring any legal retention period.",
    "Date and sign a one page record of your target maturity level and review it each year.",
  ],
  faqs: [
    {
      q: "Is a law firm legally required to follow the Essential Eight?",
      a: "No general law requires it. A client contract, insurer or regulator can ask for it, and the duty of confidentiality and the Privacy Act make reasonable security expected whatever the model says.",
    },
    {
      q: "Does the small business exemption remove a firm's privacy obligations?",
      a: "It can remove Privacy Act obligations for a firm with turnover of AU$3 million or less and no other trigger. Solicitor confidentiality duties still apply, and we recommend following the same security steps either way.",
    },
    {
      q: "What is the first step for a small practice?",
      a: "Multi-factor authentication on email. It addresses the most common route into a mailbox, and it is quick to turn on.",
    },
    {
      q: "Should we use a cloud practice management system?",
      a: "It can be sound, provided you control logins, enable multi-factor authentication and know how you would recover your files if the account were unavailable. The vendor handles platform patching, but your accounts and devices stay your responsibility.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "Law Council of Australia: Australian Solicitors' Conduct Rules", url: "https://lawcouncil.au/policy-agenda/regulation-of-the-profession-and-ethics/australian-solicitors-conduct-rules" },
    { label: "AUSTRAC: AML/CTF reforms", url: "https://www.austrac.gov.au/amlctf-reform/about-reforms" },
    { label: "Privacy Act 1988, section 6D and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/essential-eight/for/accounting-practices", "/industries/law-firms", "/guides/essential-eight-small-business", "/offers/privacy-essential-eight-pack", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
