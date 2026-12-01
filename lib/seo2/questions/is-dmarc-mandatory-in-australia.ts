import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "is-dmarc-mandatory-in-australia",
  label: "Is DMARC mandatory in Australia?",
  title: "Is DMARC Mandatory in Australia for Businesses?",
  metaDescription: "DMARC is expected of Australian Government systems under ASD guidance, but we found no law requiring it of private businesses. What applies and what to do.",
  h1: "Is DMARC mandatory in Australia?",
  intro: [
    "For Australian Government systems, DMARC is part of the security baseline. For a private business, we found no Australian law or regulator rule that makes publishing a DMARC record compulsory. That could change, so check the sources below before you rely on this page, but at the time of writing it is strong guidance and good practice rather than a legal duty for most businesses.",
    "The distinction matters because it is easy to read a government cyber standard and assume it binds everyone. It does not, though a business that handles personal information still has a separate duty to take reasonable steps to protect it, and email authentication is one practical way to show that.",
  ],
  sections: [
    {
      h2: "Where it is required: government systems",
      body: [
        "The Australian Signals Directorate publishes the Information Security Manual (ISM), the cyber security baseline used by Australian Government entities. Its email guidelines include a control that DMARC records are configured for an organisation's domains, including subdomains, so that email failing DMARC checks is rejected, and a companion control that incoming email failing DMARC is rejected. The Protective Security Policy Framework (PSPF) is the government's wider protective security policy, and government entities use the ISM within it.",
        "We could not retrieve and confirm the exact PSPF clause that points to these controls, so we do not quote one here. If you work in or supply to government, ask the entity's security adviser which controls your contract adopts, and read the current ISM, because control numbers and revisions change.",
      ],
    },
    {
      h2: "Private business: no DMARC-specific duty found",
      body: [
        "We found no federal statute that tells a private business to publish a DMARC record. The Australian Cyber Security Centre treats DMARC as a recommended protection, and its guidance for the public sector shows the standard it considers sound. A client, insurer or large customer may still require it by contract or questionnaire, and that is a more common source of pressure than the law.",
        "If you are bound by an industry scheme or a supplier agreement, read it directly. We have not checked every sector code or state rule, so absence from this page is not proof that nothing applies to you.",
      ],
    },
    {
      h2: "The Privacy Act angle",
      body: [
        "Where the Privacy Act 1988 applies to your business, Australian Privacy Principle 11 requires you to take reasonable steps to protect personal information from misuse, interference and loss, and from unauthorised access, modification or disclosure. The law does not name DMARC. But a forged invoice sent in your name to a customer, or a hijacked mailbox, can lead to a data breach, and a regulator asking what you did would expect to hear about basic controls such as email authentication and multi-factor authentication. See [what counts as a notifiable data breach](/questions/what-is-a-notifiable-data-breach).",
      ],
    },
    {
      h2: "Why many Australian businesses publish one anyway",
      body: [
        "Large mailbox providers use authentication results when deciding where to deliver mail, so a domain with SPF, DKIM and DMARC in place is less likely to have genuine mail treated as junk. It also gives you reports that show forged mail using your name. If a scammer sends fake invoices as you, a record at reject makes it harder for those messages to land in an inbox.",
        "A practical test is to ask who would be hurt if your domain were forged. Customers who pay invoices by email, staff who act on instructions from the owner and suppliers who trust your remittance advice all rely on mail that claims to come from you. Weighing that exposure, rather than waiting for a rule, is a sensible way to decide when to publish a record.",
      ],
    },
  ],
  checklistHeading: "What to do whether or not it is mandatory",
  checklist: [
    "Check any contract, tender or insurer questionnaire for an email authentication requirement.",
    "If you serve government clients, ask which ISM controls your agreement adopts.",
    "Find out whether your domain already has a DMARC record.",
    "Publish a monitoring-only record if you have none, with reports sent to an address you read.",
    "Make sure SPF and DKIM are set up for every service that sends as you.",
    "Plan a move to quarantine and then reject once the reports are clean.",
    "Record the date and decision in your security notes so you can show reasonable steps.",
    "Review the position at least yearly, because rules and guidance change.",
  ],
  faqs: [
    {
      q: "Is there a fine for not having DMARC?",
      a: "We found no penalty that attaches to DMARC itself for a private business. Penalties under the Privacy Act relate to failures to protect personal information, not to a missing DNS record.",
    },
    {
      q: "Does the ISM apply to my private company?",
      a: "Not directly. The ISM is written for government systems, but the Australian Cyber Security Centre makes it available to everyone, and many businesses use it as a reference.",
    },
    {
      q: "What if a government client asks for DMARC?",
      a: "Treat it as a contract term. Ask which policy they expect, because their requirement may be reject, and check that every genuine sender of yours passes before you set it.",
    },
    {
      q: "Where do I check the current position?",
      a: "Read the ISM email guidelines on cyber.gov.au and the PSPF pages on protectivesecurity.gov.au, which are the primary sources and are updated over time.",
    },
  ],
  sources: [
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
    { label: "Protective Security Policy Framework (protectivesecurity.gov.au)", url: "https://www.protectivesecurity.gov.au/" },
    { label: "Privacy Act 1988, Schedule 1, APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/questions/what-is-dmarc-and-do-i-need-it", "/questions/how-to-set-up-dmarc-for-my-domain", "/questions/do-i-need-a-privacy-policy", "/email-security/setup", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
