import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "email-sending-sources-inventory-template",
  label: "Email sending sources inventory",
  title: "Email Sending Sources Inventory Template",
  metaDescription: "A register template listing every system that sends email as your domain: columns, owners, SPF and DKIM status, and how to keep the register current.",
  h1: "An email sending sources inventory template for your domain",
  intro: [
    "An email sending sources inventory is a register of every system that sends mail using your domain in the From address: your mailbox provider, the invoicing package, the newsletter tool, the booking system and anything else. You need it before you can set SPF, DKIM or a DMARC policy safely.",
    "This page gives the columns, the order to fill them in and the mistakes that leave a copied register useless. It is a starting structure, general information and not legal advice.",
  ],
  sections: [
    {
      h2: "Why the register comes first",
      body: [
        "SPF, DKIM and DMARC all work from the same question: which systems are allowed to send as this domain. RFC 7208 defines SPF as the way a domain publishes its authorised sending hosts, and RFC 6376 defines how each sender signs its own mail. If the list is wrong, the records will be wrong too.",
        "The result of an incomplete list is predictable. You enforce a DMARC policy, and then the invoices from your accounting package or the receipts from your payment platform start landing in spam or are refused, because nobody knew they sent as you.",
      ],
    },
    {
      h2: "Columns to include",
      body: [
        "Keep the register to one row per sending system. Each row needs the following fields.",
      ],
      table: {
        caption: "Suggested columns for the sending sources register",
        head: ["Column", "What goes in it", "Why it matters"],
        rows: [
          ["System name", "The product or service, for example the mailbox or marketing platform", "Lets anyone find the right admin quickly"],
          ["Business owner", "A person, not a team", "Someone to ask before a change"],
          ["From addresses used", "Every address or subdomain it sends as", "Shows which names need alignment"],
          ["SPF method", "Include, IP address or not used", "Tracks the DNS lookup count"],
          ["DKIM status", "Selector name and signing domain", "Shows whether it signs as your domain"],
          ["Last verified", "Date and by whom", "Stops entries going stale"],
        ],
      },
    },
    {
      h2: "How to find every sender",
      body: [
        "Start with people. Ask each department what sends email to customers or suppliers. Then check the data: DMARC aggregate reports under RFC 7489 list the IP addresses that sent mail claiming to be your domain, which finds the systems nobody remembered.",
        "Look through your existing SPF record too. Each include is a prompt: it names a service someone once added. Remove those that are no longer used, since every entry counts against the 10 DNS lookup limit in RFC 7208.",
        "Finally, review your finance and operations software. Payroll, point of sale, helpdesk and CRM tools often send as a company address and are the systems most often missed.",
      ],
    },
    {
      h2: "Mistakes that make a copied register fail",
      body: [
        "Registers fail when they list only the mailbox provider. A single row is almost always incomplete.",
        "They also fail when they have no owner column, so when a vendor changes its DKIM instructions nobody is told. Another common gap is leaving out systems that send on behalf of staff, such as a sales tool using a salesperson's address.",
        "The last problem is age. A register filled in once and never touched is wrong within months. Tie its review to onboarding any new software, not to the calendar alone.",
      ],
    },
  ],
  checklistHeading: "Building the register",
  checklist: [
    "Create one row per system that sends mail with your domain in the From address.",
    "Add a named business owner for each row.",
    "Ask each department what sends to customers and suppliers, and add the answers.",
    "Compare your list with the sources shown in your DMARC aggregate reports.",
    "Read your SPF record and match each include to a row, flagging any that match nothing.",
    "Record the DKIM selector and signing domain for each sender that signs.",
    "Mark any system that cannot sign or align and decide whether to replace it.",
    "Add the date each row was last checked.",
    "Add a step to your new software process to update this register before go live.",
  ],
  faqs: [
    {
      q: "Does a system that sends from its own domain belong in the register?",
      a: "Only if your domain appears in the visible From address or the return path. A tool that sends as its own domain does not need your SPF or DKIM, although you may still list it for completeness.",
    },
    {
      q: "What about staff who send from personal email apps?",
      a: "If they send through your mailbox provider, that route is already covered. If a personal tool sends as your domain, add it, bring it under an approved platform or stop it.",
    },
    {
      q: "Where should the register be kept?",
      a: "Keep it somewhere the DNS owner and the system owners can all edit, and keep a dated copy with each DMARC review so changes can be traced.",
    },
    {
      q: "Is this register a legal requirement?",
      a: "No. It is a working control that supports your email authentication plan and your answers to insurers or clients.",
    },
  ],
  sources: [
    { label: "RFC 7208: Sender Policy Framework (SPF), authorised sending hosts and lookup limits", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "RFC 7489: DMARC aggregate reports", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD: Cyber security guidance for small business (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-and-medium-business" },
  ],
  related: ["/templates/email-authentication-rollout-plan-template", "/templates/dmarc-monitoring-review-log-template", "/email-security/errors/spf-too-many-dns-lookups", "/email-security/errors/multiple-spf-records-permerror", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
