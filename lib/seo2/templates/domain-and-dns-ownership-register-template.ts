import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "domain-and-dns-ownership-register-template",
  label: "Domain and DNS ownership register",
  title: "Domain and DNS Ownership Register Template",
  metaDescription: "A register template recording who holds your domain registrar and DNS logins, renewal dates and recovery contacts, so one lost login never locks you out.",
  h1: "A domain and DNS ownership register template for small business",
  intro: [
    "A domain and DNS ownership register records, for every domain your business uses, who holds the registrar account, who can change DNS, where the recovery email goes and when the domain renews. It matters because control of your domain is control of your website, your email and the records that prove your mail is genuine.",
    "The structure below is a starting point, general information and not legal advice. Note that .au domains also have their own eligibility rules, set out by the .au registry, so check those for your names.",
  ],
  sections: [
    {
      h2: "What goes wrong without one",
      body: [
        "Domains are often registered once by a founder, a web designer or a former employee, using a personal email address. Years later the business cannot change a record, renew the name or prove it owns it, and the person who can has left.",
        "The consequences are practical. An expired domain stops your website and your email. A DNS login held by an ex-supplier means you cannot publish the SPF, DKIM and DMARC records described in RFC 7208, RFC 6376 and RFC 7489. And an account without multi-factor authentication is exactly the kind ASD advises securing first.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Use one row per domain, plus a short block of general notes.",
      ],
      table: {
        caption: "Suggested columns for the domain register",
        head: ["Field", "What to record", "Note"],
        rows: [
          ["Domain name", "The full name, including subdomains in use", "Include parked and defensive domains"],
          ["Registrant", "The legal entity that owns it", "Should be the business, not an individual"],
          ["Registrar account", "Provider name and the account holder", "Never record the password here"],
          ["DNS host", "Where the live records are edited", "May differ from the registrar"],
          ["Admin contacts", "Two named people", "Avoid a single point of failure"],
          ["Recovery email and phone", "Where resets are sent", "Must be a business-controlled address"],
          ["MFA status", "Method used on the account", "Prefer an authenticator app or security key"],
          ["Renewal date and auto-renew", "Expiry and payment method owner", "Set a reminder 60 days out"],
        ],
      },
    },
    {
      h2: "Storing access safely",
      body: [
        "The register should say who holds access and where the credentials live, never the credentials themselves. Keep them in the business password manager, as ASD's small business guidance suggests for important accounts, and give a second trusted person recovery access.",
        "Where an agency or IT provider manages your DNS, record their name, the scope of what they may change and how to contact them. Ask that registrar accounts stay in your business's name even when they do the work.",
      ],
    },
    {
      h2: "Mistakes that make a copied register fail",
      body: [
        "Registers fail when the registrant is a person's name. If that person leaves, proving ownership becomes a dispute rather than a form.",
        "They fail when the recovery email is on the same domain. If the domain lapses, the reset email goes nowhere. Use an address on a separate domain that you control.",
        "Another mistake is leaving off the old domains. Names you no longer use can still be spoofed to send mail that looks like yours, so record them and decide whether to keep a protective record on each.",
        "Finally, a register with no review date drifts. Review it when staff leave, when a supplier changes and at least once a year.",
      ],
    },
  ],
  checklistHeading: "Setting up the register",
  checklist: [
    "List every domain the business owns or uses, including old and defensive ones.",
    "Check each domain's registrant is the business and not an individual.",
    "Record the registrar, DNS host and the account holder for each.",
    "Name two administrators per domain so one absence cannot block a change.",
    "Move recovery emails to business-controlled addresses on a separate domain.",
    "Turn on multi-factor authentication for every registrar and DNS account.",
    "Store credentials in the business password manager and note where, not what.",
    "Record renewal dates, turn on auto-renew where suitable and set reminders.",
    "Review the register when a person with access leaves.",
  ],
  faqs: [
    {
      q: "Who should be the registrant of our domain?",
      a: "The business entity that trades under the name. If a web designer registered it in their own name, ask them to transfer it, as the registrant is generally treated as the owner.",
    },
    {
      q: "Is the registrar the same as the DNS host?",
      a: "Not always. The registrar holds the domain registration, while DNS can be run by the registrar, your website host or a separate service. Record both, since changes happen in the DNS host.",
    },
    {
      q: "Should the register contain passwords?",
      a: "No. Record who has access and where the credentials are stored. Passwords belong in a password manager.",
    },
    {
      q: "What is the first thing to check?",
      a: "Who can log in right now, and whether the recovery email still works. Those two answers reveal most of the risk.",
    },
  ],
  sources: [
    { label: "ASD: Securing accounts and identities, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
    { label: "auDA: .au domain administration rules and policies (auda.org.au)", url: "https://www.auda.org.au/policies" },
    { label: "RFC 7489: DMARC records are published in DNS", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/templates/email-authentication-rollout-plan-template", "/templates/password-and-mfa-policy-template", "/templates/new-starter-and-leaver-access-checklist", "/email-security/errors/null-spf-and-dmarc-for-parked-domains", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
