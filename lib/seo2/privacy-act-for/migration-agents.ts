import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "migration-agents",
  label: "Migration agents",
  title: "Privacy Act for Registered Migration Agents",
  metaDescription: "Migration agents hold passports, police checks and family histories. See how the Privacy Act and OMARA's Code of Conduct apply to you, plus a checklist.",
  h1: "The Privacy Act for migration agents",
  intro: [
    "A registered migration agent holds some of the most sensitive files in any small business: passports, police certificates, health examinations and family histories. Whether the Privacy Act 1988 binds your practice turns on turnover and on the exceptions in section 6D, but your professional duties apply either way.",
    "This page covers the test, what a client file really contains, the role of the Office of the Migration Agents Registration Authority (OMARA), and a numbered checklist. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Are you inside the Act?",
      body: [
        "Many migration practices are small operators with annual turnover of AU$3 million or less, and the Act exempts those unless an exception applies. The list of exceptions includes businesses related to a larger body corporate and businesses that disclose personal information for a benefit, service or advantage. Lodging an application with the Department of Home Affairs for a client discloses information, so the consent and legal-requirement exceptions in section 6D matter. A clear signed client consent is useful evidence.",
        "Because the question is a close one for many practices, a large number of agents choose to run as if the APPs apply, and a small business can formally opt in under section 6EA. Firms with several principals, a law firm structure or a corporate parent are more likely to be covered.",
      ],
    },
    {
      h2: "What a client file holds",
      body: [
        "The Act separates personal information from sensitive information, and a migration file is full of the second kind.",
      ],
      bullets: [
        "Passports, birth and marriage certificates, national identity documents and visa grant notices.",
        "Police certificates and other character material, which are criminal record information.",
        "Health examination results and medical reports for visa health requirements.",
        "Racial or ethnic origin, religion, political opinion and relationship history relevant to a claim.",
        "Employment, education and financial records, sponsor and employer details, and statements from family members.",
        "ImmiAccount credentials or authority details used to lodge on the client's behalf.",
      ],
    },
    {
      h2: "What OMARA and the Code of Conduct add",
      body: [
        "Registered migration agents are regulated under Part 3 of the Migration Act 1958. OMARA registers agents, handles complaints and can sanction an agent for breaching the Code of Conduct, which is made under the Migration Agents Regulations 1998. The Code covers client agreements, record keeping and the handling of client money and documents, and a loss of client files can be a conduct issue as well as a privacy one. Read the current Code on the OMARA website, because it is amended from time to time.",
        "If you are covered by the Privacy Act, APP 6 limits what you can do with a file beyond the purpose of the application, APP 8 covers sending documents to overseas offices and cloud tools, and APP 11 requires reasonable security. If you are not covered, the Code and your contract with the client still require you to look after the file.",
      ],
    },
    {
      h2: "Handling the identity and fraud risks",
      body: [
        "A set of passports, certificates and signatures is a ready-made kit for identity theft, so a breach of a migration practice is serious for the people involved. Scamwatch warns about fake immigration agents and fake visa messages, and clients often ask whether an email from your office is real. Agree a way of confirming genuine contact, such as using the same portal or phone number each time.",
        "Practical controls include multi-factor authentication on email and case management, no sharing of client passwords between staff, encryption on laptops, and a documented approach to delivering documents by secure link and not by attachment.",
      ],
    },
    {
      h2: "Breaches and record retention",
      body: [
        "If you are an APP entity, the notifiable data breaches scheme requires an assessment within 30 days and notice to the OAIC and clients where serious harm is likely. Stolen identity documents make that threshold easy to meet.",
        "Retention is a balance. The Code and other laws set minimum periods for client records, while APP 11 says to destroy what you no longer need. Settle a schedule with those two points in mind and check the Code's current record rules before you adopt it.",
      ],
    },
  ],
  checklistHeading: "Migration practice privacy checklist",
  checklist: [
    "Record whether the Privacy Act applies to your practice, with turnover, structure and the section 6D reasoning, and review it each year.",
    "Add a privacy section to your client agreement that explains what you collect and who it is disclosed to, including Home Affairs and any overseas parties.",
    "Map every place client documents live, including email, case software, phones, scanners and cloud storage.",
    "Require multi-factor authentication and unique logins for every system and every staff member.",
    "Send documents through a secure portal or an encrypted link, not as plain attachments.",
    "Encrypt laptops and phones, and keep scanned identity documents off personal devices.",
    "Set a retention and destruction schedule that meets the Code of Conduct and your obligations on client records.",
    "Write a breach plan that names who contacts clients, the OAIC and OMARA if needed.",
    "Give clients a way to confirm that a message really came from your office.",
    "Train every person who handles files, including interns and contractors, once a year.",
  ],
  faqs: [
    {
      q: "Does my turnover under AU$3 million exempt me?",
      a: "It may, but exceptions apply, including related companies and disclosure for a benefit. Because the position is not always clear, many agents follow the APPs anyway.",
    },
    {
      q: "Do I have to tell OMARA about a data breach?",
      a: "There is no automatic rule for every incident in the Privacy Act. Check the current Code of Conduct and OMARA guidance on your duties, and consider contacting OMARA if client documents or money are affected.",
    },
    {
      q: "Is a police certificate sensitive information?",
      a: "Yes. Criminal record information is sensitive information under the Act, and collecting it generally needs consent.",
    },
    {
      q: "Can I keep client files forever?",
      a: "No. Hold them for the period your professional rules and other laws require, then destroy or de-identify them, as APP 11 expects of covered entities.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6EA and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Office of the Migration Agents Registration Authority", url: "https://www.mara.gov.au/" },
    { label: "Scamwatch", url: "https://www.scamwatch.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
