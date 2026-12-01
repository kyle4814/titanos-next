import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-and-external-domain-scans",
  label: "Insurer domain scans",
  title: "Cyber Insurance Domain Scans: SPF, DKIM and DMARC",
  metaDescription: "Why some insurers check your public domain and email DNS before quoting, which SPF, DKIM and DMARC findings matter, and how to fix them before you apply.",
  h1: "Insurer domain scans: what they see and how to fix email findings first",
  intro: [
    "Some cyber insurers and brokers run an outside-in check on your domain before they quote. They look at what anyone on the internet can see, such as your email DNS records, whether your website uses encryption and which services are exposed. Because the check is passive and public, you can run the same kind of check on yourself and fix the findings before you apply.",
    "This page focuses on email, because that is where small businesses most often have gaps. TITANOS does not sell insurance or give financial product advice. We cannot say what any given insurer scans for or how it uses the result, so treat this as general information, not insurance or legal advice, and ask your broker what applies to you.",
  ],
  sections: [
    {
      h2: "What an outside-in check can see",
      body: [
        "Public DNS records are open to everyone. A checker can read your SPF, DKIM selectors and DMARC records, your mail server names and whether your website serves pages over HTTPS. None of that needs access to your systems. Scores or flags from such tools are a rough view of the outside of the business, not a picture of what happens inside it.",
        "That is also the limit. A clean scan does not mean your accounts are protected by MFA or your backups work, and a poor scan does not mean you have been breached. Insurers tend to treat it as one signal alongside the proposal form.",
      ],
    },
    {
      h2: "The three email records in plain terms",
      body: [
        "SPF lists the servers allowed to send mail for your domain and is defined in RFC 7208. DKIM adds a digital signature to outgoing mail that receivers can check against a public key in your DNS, defined in RFC 6376. DMARC, defined in RFC 7489, tells receiving servers what to do when a message fails both checks in an aligned way, and where to send reports.",
        "Together they make it harder for someone to send mail that pretends to come from your domain, which is a common step in invoice fraud. ASD's guidance on [fake emails](https://www.cyber.gov.au/publication/how-to-combat-fake-emails) explains why this matters for small businesses.",
      ],
    },
    {
      h2: "Findings that tend to be flagged",
      body: [
        "Common findings are no DMARC record, a DMARC policy of none that never moves on, more than one SPF record, an SPF record that exceeds the ten DNS lookup limit, a missing DKIM signature for a mail service you use and old records for services you no longer use. Our pages on [multiple SPF records](/email-security/errors/multiple-spf-records-permerror), [too many SPF lookups](/email-security/errors/spf-too-many-dns-lookups) and [moving DMARC from none to reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject) cover the main ones.",
        "Be careful with the order. Moving DMARC to a strict policy before every legitimate sender is authenticated can send your own invoices and newsletters to spam or reject them.",
      ],
    },
    {
      h2: "A safe order of work before you apply",
      body: [
        "First list every service that sends mail as your domain, including your mail host, accounting software, marketing platform and website forms. Then publish one correct SPF record and enable DKIM for each service. Publish DMARC with a policy of none and a reporting address, and read the reports for a few weeks to find senders you missed. Move to quarantine and then reject when the reports show your legitimate mail passing.",
        "Allow time. Fixing records can take an afternoon, but watching reports takes weeks, so start before the proposal is due and do not promise a reject policy on a form unless it is live.",
      ],
    },
    {
      h2: "Answer the form on what is live",
      body: [
        "If a form or broker asks whether you have DMARC enforced, answer from your current DNS records, not from your plan. Keep a dated copy of the records and a note of any date you expect to tighten them. TITANOS runs only passive checks of public DNS and does not probe your systems.",
      ],
    },
  ],
  checklistHeading: "Fix email findings before you apply",
  checklist: [
    "List every service that sends mail as your domain.",
    "Look up your current SPF, DKIM and DMARC records and save a dated copy.",
    "Remove duplicate SPF records so only one remains.",
    "Check the SPF record stays within ten DNS lookups.",
    "Enable DKIM signing for each sending service and publish its key.",
    "Publish a DMARC record with a reporting address and policy of none.",
    "Review DMARC reports for several weeks and fix unauthenticated senders.",
    "Move the DMARC policy to quarantine, then reject, once reports are clean.",
    "Remove records for services you no longer use.",
    "Answer the proposal form from the live records and note your dates.",
  ],
  faqs: [
    { q: "Do all cyber insurers scan my domain?", a: "No. Practices differ by insurer and broker, and some rely on the form alone. Ask your broker whether an external check is part of the quote so you can prepare." },
    { q: "Is checking my own domain legal?", a: "Reading public DNS records is ordinary internet use. Active probing of systems you do not own is a different matter, so stick to passive checks of your own domain and public records." },
    { q: "Will a DMARC reject policy lower my premium?", a: "We cannot say, because pricing is set by each insurer and we have no data on it. A strict policy reduces spoofing of your domain, which is a benefit in itself, so treat any premium effect as a bonus." },
    { q: "Can I fix this without an IT provider?", a: "Often yes for a simple setup, because DNS records are text entries at your registrar. If several services send mail for you, an IT provider can save time and avoid blocking legitimate mail." },
  ],
  sources: [
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376, DomainKeys Identified Mail signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/cyber-insurance", "/email-security/errors/multiple-spf-records-permerror", "/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
