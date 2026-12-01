import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "should-i-pay-a-ransomware-demand",
  label: "Should I pay a ransomware demand?",
  title: "Should I Pay a Ransomware Demand in Australia?",
  metaDescription: "The Australian Government says never pay a ransom. What the ACSC says, when paying can break sanctions law, and the 72-hour reporting rule for larger businesses.",
  h1: "Should I pay a ransomware demand?",
  intro: [
    "The Australian Cyber Security Centre's position is plain: never pay a ransom. Paying does not guarantee you get your data back, it does not stop the criminals selling or leaking what they took, and it can make you a target for further attacks. We do not advise paying, and nothing on this page is a recommendation to pay.",
    "The decision is still yours and your board's, so this page sets out the facts around it: what the Government says, the legal traps that make some payments unlawful, the mandatory reporting rule that applies to businesses with turnover above AU$3 million, and what to do in the first hours instead. This is general information and not legal advice, so talk to a lawyer before any payment is made.",
  ],
  sections: [
    {
      h2: "What the Australian Government says",
      body: [
        "The Australian Signals Directorate's cyber.gov.au page on ransomware says: never pay a ransom. It gives three reasons. Paying does not guarantee you will regain access to your data. It does not guarantee the criminals will not sell or leak your information online. And it can even make you a target for further attacks.",
        "The Department of Home Affairs adds that the Australian Government maintains a strict policy of not paying ransoms in response to cyber extortion. The Cyber Security Centre adds that the best recovery method is to restore from an unaffected backup, so keep a copy that an attacker with your everyday logins could not reach.",
      ],
    },
    {
      h2: "Is it illegal to pay?",
      body: [
        "Home Affairs says ransom payments are not illegal in most circumstances. That does not make every payment lawful. Payments to sanctioned individuals or entities may breach Australian sanctions law and attract criminal penalties, and payments may also breach obligations under the anti-money laundering and counter-terrorism financing legislation. You often cannot tell who is behind a demand, which is why a sanctions check needs a lawyer.",
        "That is the practical reason to involve a lawyer and your insurer before anyone sends money. Read your cyber insurance policy for conditions about consent before a payment, because some policies treat an unapproved payment as a breach of their terms. Our page on [what cyber insurers expect](/cyber-insurance/multi-factor-authentication-requirement) covers the controls insurers look for.",
      ],
    },
    {
      h2: "The 72-hour reporting rule if you do pay",
      body: [
        "Part 3 of the Cyber Security Act 2024 requires a reporting business entity to report a ransomware or cyber extortion payment to the Australian Signals Directorate within 72 hours of making the payment, or of becoming aware that someone paid on its behalf. The obligation began on 30 May 2025. A reporting business entity is one carrying on business in Australia with annual turnover above AU$3 million in the previous financial year (with a pro-rata formula for part-year businesses), or the responsible entity for certain critical infrastructure assets. Commonwealth and State bodies are excluded.",
        "The rule applies only when a payment is made. Home Affairs says entities are not required to report where a demand was made and nothing was paid. Payments include non-monetary benefits, the report goes through the form on cyber.gov.au, and it covers the incident, the demand, the payment and your communications with the extorting party. Businesses below the threshold are not bound by the rule but can report voluntarily, which helps the ASD understand the threat.",
      ],
    },
    {
      h2: "The breach duties do not depend on whether you pay",
      body: [
        "A ransomware event can also be an eligible data breach under Part IIIC of the Privacy Act 1988 if personal information was accessed or disclosed and serious harm is likely. The assessment turns on what the attackers reached or copied. Encrypted files with no sign of copying are a different case from a threat to publish a client database. A payment does not undo access that already happened, so run the assessment either way and write down your reasoning. See [what is a notifiable data breach](/questions/what-is-a-notifiable-data-breach).",
      ],
    },
  ],
  checklistHeading: "What to do in the first hours",
  checklist: [
    "Isolate affected computers from the network, and leave them powered on if you can, so forensic evidence is kept.",
    "Call the ACSC hotline on 1300 CYBER1 (1300 292 371), which is open every day, all day.",
    "Notify your cyber insurer before engaging any vendor, and read the policy for its notice and consent conditions.",
    "Check which backups are intact, and confirm they were not reachable from the infected network.",
    "Do not contact the criminals or open any payment channel until you have taken legal advice.",
    "Work out whether the attackers copied data as well as encrypting it, from logs and any proof they offer.",
    "Start the 30-day breach assessment and record the time you became aware.",
    "If a payment is ever made, calendar the 72-hour report deadline if your turnover is above AU$3 million.",
    "Report the incident to the ASD through cyber.gov.au, whether or not you are bound to.",
    "After recovery, fix the entry point, such as missing multi-factor authentication or unpatched software.",
  ],
  faqs: [
    {
      q: "Will paying get my files back?",
      a: "Not necessarily. The ACSC says paying does not guarantee you regain access, and it does not guarantee the criminals will not leak or sell your data. Tested backups are the dependable route back.",
    },
    {
      q: "Does a small business have to report a ransom payment?",
      a: "The mandatory rule applies to entities with annual turnover above AU$3 million, and to certain critical infrastructure operators. A smaller business is not required to report a payment but can report the incident voluntarily to the ASD.",
    },
    {
      q: "What if I was told to pay but I did not?",
      a: "Nothing is reportable under the payment rule when no payment is made. Your Privacy Act duties are separate, so still assess whether personal information was accessed.",
    },
    {
      q: "Can my IT provider pay on my behalf?",
      a: "They can, but Home Affairs says you stay responsible for reporting within 72 hours of the payment if you are a reporting business entity. Agree in writing that no one pays without your approval and a lawyer's input.",
    },
  ],
  sources: [
    { label: "Australian Cyber Security Centre: Ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "Department of Home Affairs: Mandatory ransomware and cyber extortion payment reporting factsheet", url: "https://www.homeaffairs.gov.au/cyber-security-subsite/files/factsheet-ransomware-payment-reporting.pdf" },
    { label: "Cyber Security Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Cyber Security (Ransomware Payment Reporting) Rules 2025 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2025L00278/latest/text" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/cyber-insurance/multi-factor-authentication-requirement", "/essential-eight/controls/multi-factor-authentication", "/scan", "/privacy-care", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
