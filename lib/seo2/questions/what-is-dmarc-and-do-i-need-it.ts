import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-is-dmarc-and-do-i-need-it",
  label: "What is DMARC and do I need it?",
  title: "What Is DMARC and Do I Need It for My Business?",
  metaDescription: "DMARC is a DNS record that tells inboxes what to do with mail that fails checks on your domain. Most businesses with a domain benefit. Plain-language guide.",
  h1: "What is DMARC, and does my business need it?",
  intro: [
    "DMARC is a short text record in your domain's DNS settings. It tells the inbox providers that receive mail claiming to come from your domain what to do when that mail fails the checks that prove it is really yours: let it through, send it to spam, or reject it. If your business has its own domain and sends email from it, you almost certainly benefit from having one, even if it starts in a watching-only mode.",
    "The name stands for Domain-based Message Authentication, Reporting and Conformance, and it is defined in RFC 7489. It builds on two older checks, SPF and DKIM, and adds two things they lack: a rule for what to do on failure, and reports that show who is sending mail in your name.",
  ],
  sections: [
    {
      h2: "What DMARC actually does",
      body: [
        "Email was designed without any proof of who sent a message. Anyone can type your domain into the From line of a message. SPF lets you list the servers allowed to send for your domain. DKIM lets a sending server add a digital signature that the receiver can check. DMARC then asks whether at least one of those checks passed and whether the domain it passed for matches the domain the person sees in the From line.",
        "If neither check lines up, the receiving provider looks up your DMARC record and follows your instruction. That instruction is called the policy. The record also names an address where providers send summary reports, so you can see which services are sending as you, including ones you forgot about and ones you never authorised.",
      ],
    },
    {
      h2: "The three policies in plain words",
      body: [
        "The policy tag has three settings. The first, none, asks receivers to take no action and only send you reports. The second, quarantine, asks them to treat failing mail as suspicious, which usually means the spam folder. The third, reject, asks them to refuse failing mail outright. Most businesses start at none, read the reports for a few weeks, fix any genuine senders that fail, and then move up.",
        "Receivers treat the policy as your request, not an order, and they may apply their own judgement. Even so, a reject policy is the clearest signal you can give that mail failing the checks is not yours.",
      ],
    },
    {
      h2: "Who needs it",
      body: [
        "Any business that owns a domain and uses it for email has a reason to publish a record. Without one, nothing tells receivers how to treat a forged message that uses your name, and you get no visibility of it. Businesses that send invoices, quotes or password resets by email are the most exposed, because those messages are exactly what scammers copy.",
        "The Australian Signals Directorate's Information Security Manual, which sets the baseline for Australian Government systems, includes a control that DMARC records are configured for an organisation's domains and subdomains so that failing email is rejected. That is a requirement for government, not for private business, but it shows where the guidance points. See [whether DMARC is mandatory in Australia](/questions/is-dmarc-mandatory-in-australia) for the detail.",
      ],
    },
    {
      h2: "What DMARC does not do",
      body: [
        "DMARC protects your domain name from being forged in the From line. It does not stop someone emailing your staff from a lookalike domain, it does not scan attachments, and it does not stop a genuine account being taken over. Treat it as one layer alongside multi-factor authentication, staff awareness and a way to verify payment changes by phone.",
      ],
    },
  ],
  checklistHeading: "DMARC first-steps checklist",
  checklist: [
    "Confirm who controls your domain's DNS, whether that is your registrar, web host or IT provider.",
    "List every service that sends email as your domain, such as your mailbox provider, invoicing tool and newsletter platform.",
    "Check that SPF is published and covers those services, using one SPF record only.",
    "Turn on DKIM signing in each service that offers it.",
    "Publish a DMARC record with the policy set to none and a reporting address you read.",
    "Read the first few weeks of reports and note any sender that fails but is genuine.",
    "Fix those senders, then move the policy to quarantine.",
    "Move to reject once reports show only forged mail failing, and keep reading the reports.",
  ],
  faqs: [
    {
      q: "Is DMARC the same as SPF or DKIM?",
      a: "No. SPF and DKIM are the two checks. DMARC sits on top of them, decides whether the results match your visible domain, and tells receivers what to do when they do not.",
    },
    {
      q: "Will DMARC stop my own emails reaching customers?",
      a: "Not at policy none, which only reports. Problems appear when you tighten the policy before every genuine sender passes, which is why the reports come first.",
    },
    {
      q: "Do I need DMARC if I only use a free webmail address?",
      a: "No. You cannot publish DNS records for a domain you do not own, and the provider manages that for its own domain. DMARC matters once you use your own domain.",
    },
    {
      q: "Does a DMARC record cost anything?",
      a: "The record itself is free to publish. Some people pay for report-reading tools or for help with setup, but the standard needs only a DNS text record.",
    },
  ],
  sources: [
    { label: "RFC 7489: Domain-based Message Authentication, Reporting and Conformance (DMARC)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
  ],
  related: ["/questions/is-dmarc-mandatory-in-australia", "/questions/how-to-set-up-dmarc-for-my-domain", "/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/email-security/setup", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
