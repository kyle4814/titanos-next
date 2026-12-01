import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-to-set-up-dmarc-for-my-domain",
  label: "How to set up DMARC for my domain",
  title: "How to Set Up DMARC for Your Domain Step by Step",
  metaDescription: "A first-time DMARC setup path for a small business: check SPF and DKIM, publish a monitoring record, read reports, then tighten to quarantine and reject.",
  h1: "How do I set up DMARC for my domain?",
  intro: [
    "You set up DMARC by publishing one TXT record at _dmarc.yourdomain in your DNS, after first making sure SPF and DKIM work for every service that sends email as you. Start with the policy set to none so nothing is blocked while you learn who sends in your name, then tighten it in stages. The record takes minutes to publish. The care goes into the weeks of reading reports before you tighten it.",
    "This page is for a first-time setup on a domain you own. The standard behind it is RFC 7489, and the Australian Signals Directorate describes the same policy options in its email guidance.",
  ],
  sections: [
    {
      h2: "Before you publish anything",
      body: [
        "Find out where your DNS is managed. It is usually your domain registrar, your web host or a service such as Cloudflare. You need to be able to add a TXT record there, so ask your IT provider if you do not have the login.",
        "Then list every system that sends mail using your domain: your main mailbox service, your accounting or invoicing tool, a newsletter platform, a booking system, a website contact form and any printers or scanners that email documents. Forgotten senders are the usual reason a strict policy breaks genuine mail.",
      ],
    },
    {
      h2: "Get SPF and DKIM working first",
      body: [
        "DMARC passes when either SPF or DKIM passes and matches your visible domain. Publish a single SPF record that includes each sending service, because a domain with two SPF records fails with a permanent error. Turn on DKIM signing in every service that offers it, using your own domain, which usually means adding a record the service gives you. The detail of each is in RFC 7208 and RFC 6376.",
      ],
    },
    {
      h2: "Publish the monitoring record",
      body: [
        "Create a TXT record named _dmarc. Its value starts with v=DMARC1, then a policy tag, then a reporting address. A typical first record reads v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.com.au. The p=none part asks receivers to take no action, and rua names where daily summary reports go. Use a mailbox someone reads, or a report-reading service, because the raw reports are compressed files of XML.",
        "Some DNS panels add the domain name for you, so you enter only _dmarc as the host. If yours appends it, typing the full name makes a doubled, broken record. Check the result afterwards with a lookup, as described in [how to check your DMARC record](/questions/how-to-check-my-dmarc-record).",
      ],
    },
    {
      h2: "Read reports, then tighten",
      body: [
        "After a few days you will start to receive reports listing each source that sent mail as your domain, with pass or fail results. Genuine sources that fail need fixing, usually by adding them to SPF or switching on DKIM. Sources you do not recognise are the forgeries DMARC exists to catch.",
        "When genuine mail passes consistently, change p=none to p=quarantine, optionally using the pct tag to apply it to a share of mail first. Later, move to p=reject. Watch for complaints of missing mail after each change. The step-by-step version is in [the guide to moving from none to quarantine to reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject).",
        "Expect the whole journey to take several weeks for a small business, mostly spent waiting for reports. Keep a short note of each change and its date, so that if a sender breaks you can see what moved and roll the policy back one step. Many small businesses stop at quarantine for a while before choosing reject.",
      ],
    },
  ],
  checklistHeading: "DMARC setup checklist",
  checklist: [
    "Confirm who has access to edit your domain's DNS.",
    "List every service and device that sends email as your domain.",
    "Check you have exactly one SPF record that covers those senders.",
    "Enable DKIM signing for each sending service on your own domain.",
    "Create a mailbox or reporting service to receive DMARC reports.",
    "Publish the TXT record at _dmarc with p=none and a rua address.",
    "Look the record up to confirm it is published once and correctly.",
    "Review reports weekly and fix genuine senders that fail.",
    "Move to p=quarantine when genuine mail passes consistently.",
    "Move to p=reject after a clean period, and keep reviewing reports.",
  ],
  faqs: [
    {
      q: "How long does a new DMARC record take to work?",
      a: "DNS changes can take from a few minutes to a day or more to spread, depending on the record's time to live. Reports then arrive as providers send them, usually daily.",
    },
    {
      q: "Should I go straight to reject?",
      a: "Not unless you have already confirmed every genuine sender passes. Going to reject first can cause your own invoices or newsletters to be refused.",
    },
    {
      q: "What if I have no DNS access?",
      a: "Ask whoever registered the domain or runs your website. If you cannot find them, your registrar can usually verify you as the owner and restore access.",
    },
    {
      q: "Do I need a DMARC record on every subdomain?",
      a: "A record on the main domain covers subdomains by default, and an optional sp tag sets a different subdomain policy. Domains that never send mail can use a strict record.",
    },
  ],
  sources: [
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
  ],
  related: ["/questions/what-is-dmarc-and-do-i-need-it", "/questions/how-to-check-my-dmarc-record", "/email-security/errors/multiple-spf-records-permerror", "/email-security/errors/reading-dmarc-aggregate-reports", "/email-security/setup", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
