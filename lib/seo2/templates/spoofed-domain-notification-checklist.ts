import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spoofed-domain-notification-checklist",
  label: "Spoofed domain notification checklist",
  title: "Spoofed Domain Notification Checklist",
  metaDescription: "A checklist for when someone spoofs or lookalikes your domain: what to tell customers, who to report to (Scamwatch, ReportCyber) and how to harden DNS.",
  h1: "A spoofed domain notification checklist for customers and regulators",
  intro: [
    "A spoofed domain incident is when someone sends mail that appears to come from your business, either by forging your exact address or by registering a lookalike name. Your systems may be untouched, yet your customers can still be tricked. This checklist covers what to tell them, who to report to and what to fix in DNS.",
    "It is a starting structure for your own notice, general information and not legal advice.",
  ],
  sections: [
    {
      h2: "Two different problems",
      body: [
        "Exact-domain spoofing forges your real domain in the From address. DMARC, defined in RFC 7489, exists to let receivers refuse that mail when SPF and DKIM do not line up and your policy says to reject.",
        "A lookalike domain is a different name, such as one letter changed, that you do not control. DMARC does nothing about it. The responses are reporting, asking the registrar or host to act, and telling customers what to look for.",
        "Work out which one you face first, because the customer message and the technical fix differ.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Write the notice and the internal plan together.",
      ],
      bullets: [
        "Facts: what was seen, when, and the sender address or domain used. Quote it exactly so customers can match it.",
        "Customer message: short, plain and calm. Say what to look for, what you will never ask for, and how to reach you on a trusted number.",
        "Channels: your website, email to known customers, social pages and a note on invoices if payments are involved.",
        "Reports: Scamwatch for the scam, ReportCyber for the cyber incident, and a takedown request to the registrar or host.",
        "DNS actions: DMARC policy review, SPF and DKIM checks, and records on unused domains.",
        "Record keeping: copies of the messages and the report references.",
      ],
    },
    {
      h2: "What to tell customers",
      body: [
        "Keep the message factual. State that fraudulent messages have used your name, show how to recognise a genuine one, and give a trusted way to check. Say plainly that you will not ask for passwords or change bank details by email.",
        "Avoid alarming language. A calm notice that helps people check is more useful than a dramatic one, and it fits the guidance on Scamwatch, which advises people to verify a request by contacting the organisation through details they find themselves.",
      ],
      table: {
        caption: "Where to report a spoofed domain",
        head: ["Who", "What for", "Notes"],
        rows: [
          ["Scamwatch (ACCC)", "Scams using your name against the public", "Reports help the ACCC warn others"],
          ["ReportCyber (ASD)", "Cyber crime and incidents", "Keep the reference number"],
          ["Domain registrar or host", "Taking down a lookalike site or domain", "Send the evidence and ask for suspension"],
          ["Your bank", "If any payment was misdirected", "Phone at once"],
        ],
      },
    },
    {
      h2: "Mistakes that make a copied checklist fail",
      body: [
        "A common error is treating a DMARC record as the whole answer. It protects your exact domain only, so lookalikes need reports and customer warnings.",
        "Another is waiting for certainty. You can warn customers with what you know and update the notice later.",
        "Notices also fail when they ask customers to click a link to verify. That is the same behaviour fraudsters rely on. Direct people to type your address or call a published number.",
        "Finally, remember unused domains. A name you own but never send from still needs a record saying no mail comes from it.",
      ],
    },
  ],
  checklistHeading: "Notification steps",
  checklist: [
    "Collect and save the fraudulent messages with full headers and note the dates.",
    "Decide whether it is exact-domain spoofing or a lookalike domain.",
    "Check your DMARC, SPF and DKIM records and the policy currently published.",
    "Draft a short customer notice that shows how to recognise genuine messages.",
    "Publish the notice on your website and send it to affected customers by a trusted channel.",
    "Report the scam to Scamwatch and the incident to ReportCyber, recording the references.",
    "Send a takedown request to the registrar or host of any lookalike domain.",
    "Phone your bank if any payment was sent to the wrong details.",
    "Add protective records to unused domains and review the DMARC policy for enforcement.",
    "Update the notice when you know more, and file the evidence.",
  ],
  faqs: [
    {
      q: "Where do I report a scam using my business name?",
      a: "Report it to the ACCC's Scamwatch, and report the cyber incident to ASD's ReportCyber. Keep copies of the messages and the references you receive.",
    },
    {
      q: "Can DMARC stop lookalike domains?",
      a: "No. DMARC applies to the domain that publishes the record. A lookalike is another domain, so you need reports, takedown requests and customer warnings.",
    },
    {
      q: "Do we have to notify customers?",
      a: "There is no general rule that requires it where no personal information was lost from your systems. It is good practice to warn people who may be targeted. If personal information was breached, see the notifiable data breach checklist.",
    },
    {
      q: "What should the notice not say?",
      a: "Avoid asking people to click a link or log in to check. Give a number or an address they can find themselves.",
    },
  ],
  sources: [
    { label: "ACCC Scamwatch: Report a scam (scamwatch.gov.au)", url: "https://www.scamwatch.gov.au/report-a-scam" },
    { label: "ASD: Report cyber crime and incidents, ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "RFC 7489: DMARC policy and receiver handling", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/templates/email-authentication-rollout-plan-template", "/templates/ndb-notification-checklist", "/email-security/errors/null-spf-and-dmarc-for-parked-domains", "/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
