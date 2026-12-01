import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-to-check-my-dmarc-record",
  label: "How to check my DMARC record",
  title: "How to Check Your DMARC Record in Five Minutes",
  metaDescription: "Look up your DMARC record with a DNS tool, a command line query or an online checker, then read the policy tag. What each part of the record means.",
  h1: "How do I check my DMARC record?",
  intro: [
    "Your DMARC record is a TXT record stored at _dmarc followed by your domain name, so you check it by looking up that name. You can use a command line tool such as dig or nslookup, the lookup tool in your DNS provider's dashboard, or a free online checker. A valid record starts with v=DMARC1 and includes a policy tag. If nothing comes back, you have no record.",
    "The format is set by RFC 7489. This page shows three ways to look it up and how to read what you find.",
  ],
  sections: [
    {
      h2: "Three ways to look it up",
      body: [
        "On a computer with a command line, run dig TXT _dmarc.yourdomain.com.au, or on Windows nslookup -type=TXT _dmarc.yourdomain.com.au. The answer section shows the text of the record. If you see no answer, no record exists at that name.",
        "Online DMARC checkers do the same lookup and format the result, often flagging errors. Your DNS or domain host usually also shows its records in a dashboard, which is useful for seeing what you published, although the public lookup is what receivers see. Where the two differ, trust the public lookup, since a change may still be spreading.",
      ],
    },
    {
      h2: "Reading what you find",
      body: [
        "A typical record reads v=DMARC1; p=none; rua=mailto:reports@example.com.au. The v tag must come first and say DMARC1. The p tag is the policy: none, quarantine or reject. The rua tag lists where summary reports go, and ruf, where present, asks for failure reports, which many providers do not send. The pct tag sets the percentage of mail the policy applies to, and sp sets a separate policy for subdomains. Alignment tags adkim and aspf set how strictly the domains must match.",
        "If you see p=none, the record only monitors. Our guide on [moving from none to quarantine to reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject) shows the next step.",
      ],
    },
    {
      h2: "Common problems when checking",
      body: [
        "A missing record usually means it was never published, or was added at the wrong name, such as the bare domain rather than _dmarc. A doubled name like _dmarc.yourdomain.com.au.yourdomain.com.au means your DNS panel added the domain for you. Two DMARC records at the same name cause receivers to ignore both. A typo in the tag names, such as a missing semicolon, makes the record invalid. See [what a missing or invalid record means](/email-security/errors/dmarc-record-not-found-or-invalid) for fixes.",
      ],
    },
    {
      h2: "Check SPF and DKIM at the same time",
      body: [
        "DMARC depends on the other two checks, so when you look up the record, also look up your SPF record at the bare domain and the DKIM key at its selector name. Send a test message to a mailbox you control and read the Authentication-Results line in the headers. It shows pass or fail for SPF, DKIM and DMARC as the receiver saw them, which is the most direct check of all. The set-up path is in [how to set up DMARC](/questions/how-to-set-up-dmarc-for-my-domain).",
        "When you look up another party's record, remember that a missing or monitoring-only policy does not mean they are unsafe, only that they have not asked receivers to act on failures. Use it as one input when deciding how much to rely on mail that claims to be from them.",
      ],
    },
  ],
  checklistHeading: "DMARC record check checklist",
  checklist: [
    "Pick a lookup method: dig, nslookup or a trusted online checker.",
    "Query the TXT record at _dmarc followed by your domain.",
    "Confirm the answer starts with v=DMARC1.",
    "Confirm there is exactly one DMARC record at that name.",
    "Read the p tag and note whether it is none, quarantine or reject.",
    "Check the rua address is a mailbox that someone reads.",
    "Look up SPF at the bare domain and confirm there is only one record.",
    "Send a test message and read the Authentication-Results header.",
    "Repeat the check after every DNS change.",
  ],
  faqs: [
    {
      q: "How do I know a DMARC record is working?",
      a: "Look for aggregate reports arriving at your rua address and for dmarc=pass in the headers of test messages. Both show receivers are reading the record.",
    },
    {
      q: "Why does my checker say no record found?",
      a: "Common reasons are the wrong host name, a change that has not spread yet, or a record added at the bare domain. Check the name is exactly _dmarc.yourdomain.",
    },
    {
      q: "Can I check someone else's DMARC record?",
      a: "Yes. DMARC records are public DNS data, so anyone can look up another domain's record. That is useful for checking a supplier before you trust their invoices.",
    },
    {
      q: "How often should I check it?",
      a: "After any change to your email providers or DNS, and at least once a quarter. A new sending service is the usual reason a record needs updating.",
    },
  ],
  sources: [
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
  ],
  related: ["/questions/how-to-set-up-dmarc-for-my-domain", "/questions/what-is-dmarc-and-do-i-need-it", "/email-security/errors/dmarc-record-not-found-or-invalid", "/email-security/errors/reading-dmarc-aggregate-reports", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
