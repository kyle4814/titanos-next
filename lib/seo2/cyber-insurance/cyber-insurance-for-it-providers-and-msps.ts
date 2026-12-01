import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-for-it-providers-and-msps",
  label: "Cyber insurance for MSPs",
  title: "Cyber Insurance for IT Providers and MSPs in Australia",
  metaDescription: "What managed service providers should expect when buying cyber cover, why insurers read their controls closely, and what clients now ask to see.",
  h1: "Cyber insurance for IT providers and managed service providers",
  intro: [
    "A managed service provider (MSP) holds the keys to many other businesses. That makes it a more interesting target to attackers than any single client, and it is why insurers look harder at MSP applications than at an ordinary office. Clients have noticed too, and more of them now ask their IT provider for evidence of cover and of security practice before they sign or renew.",
    "This page covers the usual shape of cover for IT providers, the questions that tend to decide price and acceptance, and what clients commonly ask for. TITANOS does not sell insurance or give financial product advice. This is general information, not insurance or legal advice, so confirm details with a licensed broker and your own policy wording.",
  ],
  sections: [
    {
      h2: "Why MSPs are rated differently",
      body: [
        "Most small businesses have one network and one set of staff accounts. An MSP has remote management tools, administrator credentials and sometimes backup consoles for dozens of clients, all reachable from a handful of its own accounts. If an attacker gets into the provider, they may reach every client at once. Insurers price that aggregation of risk, and many ask extra questions about how client access is separated and monitored.",
        "Expect the proposal form to ask how many clients you support, what share of their data you can reach, which remote management and remote access tools you use, and whether each client has its own credentials rather than a shared one.",
      ],
    },
    {
      h2: "Which policies an MSP usually looks at",
      body: [
        "Two policy types matter, and they are different products. A cyber policy responds to your own incident, such as ransomware on your systems, and often to costs like forensics, restoration and notification. Technology errors and omissions or professional indemnity cover responds when a client says your work or advice caused them a loss. Some insurers bundle them for technology businesses, and others sell them separately. Our page on [cyber insurance versus professional indemnity](/cyber-insurance/cyber-insurance-vs-professional-indemnity) explains the split.",
        "Read the definitions closely. A common question for MSPs is whether a client's loss, caused by a breach of your remote tools, falls under your cyber section, your professional section or neither. Ask your broker to show you in the wording where that scenario lands.",
      ],
    },
    {
      h2: "Controls insurers tend to press on",
      body: [
        "The controls are the same ones other businesses are asked about, with more weight on privileged access. Multi-factor authentication on every technician account and on the remote management platform is close to universal. Insurers also ask about tested backups that an attacker with administrator rights cannot delete, patching of your own systems, endpoint detection and an incident response plan that names who calls clients.",
        "The Australian Signals Directorate publishes the Essential Eight as a baseline that many insurers and clients recognise. Working to it, and keeping evidence, gives you a common language with underwriters. See our [Essential Eight guide](/essential-eight/controls/maturity-level-one-checklist) for how the controls fit together.",
      ],
    },
    {
      h2: "What your clients are starting to ask",
      body: [
        "Larger clients and clients in regulated sectors often add security and insurance clauses to service agreements. Typical requests are a certificate of currency, the policy limit, confirmation that your staff use MFA, notice to the client if you have an incident, and a statement about where their data is stored. A [supplier security questionnaire](/templates/supplier-security-questionnaire) is the format many use.",
        "Do not promise in a contract more than you can show. If a clause says you maintain a control at all times and you cannot evidence it, that is a risk to the contract as well as to a claim.",
      ],
    },
    {
      h2: "Obligations you cannot insure away",
      body: [
        "Insurance can pay certain costs after an incident, but it does not replace legal duties. Where you handle personal information for a client, the Privacy Act 1988 and the notifiable data breach scheme may apply to you, to the client or to both, depending on who holds the information and who controls it. Work this out in the contract, not after a breach.",
      ],
    },
  ],
  checklistHeading: "Prepare an MSP cyber insurance application",
  checklist: [
    "List the clients you support and the systems and data you can reach for each.",
    "Confirm MFA is enforced for every technician and for your management platform.",
    "Check that client credentials are separate and stored in a managed vault.",
    "Test a restore of one client backup and record the date and result.",
    "Document how your own devices are patched and monitored.",
    "Write an incident plan that names who contacts clients and in what order.",
    "Ask your broker whether cyber and professional cover sit in one policy or two.",
    "Check how the policy treats a client loss caused by your remote tools.",
    "Collect evidence for each answer before you submit the form.",
    "Prepare a one page summary of your controls for clients who ask.",
  ],
  faqs: [
    { q: "Does an MSP need both cyber and professional indemnity cover?", a: "Many do, because they answer different events. Cyber cover responds to an incident on your systems, while professional cover responds to a client claim about your services. Some insurers combine them. A broker can show how your wording treats a breach that affects a client." },
    { q: "Will my insurer ask about my clients' security?", a: "Often yes, in general terms. Insurers may ask how many clients you support, what access you hold and how that access is separated. They are usually asking about your controls over client access, not auditing each client." },
    { q: "Can a client require me to hold a minimum level of cover?", a: "Yes, a service agreement can set a minimum limit and ask for a certificate of currency. Check the figure against your actual exposure and your premium before you agree to it." },
    { q: "Does TITANOS sell cyber insurance?", a: "No. TITANOS does not sell insurance or give financial product advice. We publish general information and public-record security checks, and a licensed broker is the right person for cover decisions." },
  ],
  sources: [
    { label: "ASD, Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/cyber-insurance-vs-professional-indemnity", "/templates/supplier-security-questionnaire", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
