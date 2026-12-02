import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-to-check-if-your-domain-can-be-spoofed",
  label: "Check if your domain can be spoofed",
  title: "How to Check If Your Domain Can Be Spoofed",
  metaDescription: "A ten minute self-test of the SPF, DKIM and DMARC records in your public DNS, what each result means and which findings leave your domain open to spoofing.",
  h1: "How to check if your domain can be spoofed",
  intro: [
    "Your domain can be spoofed if a receiving server has no instruction to reject mail that falsely claims it. You can test that yourself in about ten minutes, because the instructions are public DNS records that anyone can read, with no login and nothing touched on your systems.",
    "The test looks at three records: SPF, DKIM and DMARC. Together they decide whether a message that uses your domain in the From line is believed. This page shows how to read each one and what a weak result looks like. A free [spoofing check](/tools/email-spoofing-check) does the same lookups for you.",
  ],
  sections: [
    {
      h2: "Start with DMARC, the deciding record",
      body: [
        "DMARC is a TXT record published at _dmarc.yourdomain.com.au. Look it up with any DNS lookup tool or with nslookup. If nothing comes back, you have no DMARC policy and receivers have no published rule for failing mail. That is the clearest sign your domain is easy to spoof.",
        "If a record exists, find the p= tag. A value of none means receivers are asked only to send reports, which monitors spoofing without blocking it. A value of quarantine asks them to treat failures as suspicious, usually the spam folder. A value of reject asks them to refuse the message. RFC 7489 defines these values.",
        "Also look for the sp= tag, which sets the policy for subdomains, and the rua= tag, which says where aggregate reports go. A policy of reject with no reporting address works but leaves you blind to problems.",
      ],
    },
    {
      h2: "Check SPF next",
      body: [
        "SPF is a TXT record on the domain itself that begins with v=spf1. It lists the servers allowed to send for you and ends with an all mechanism. A -all means other servers should fail, ~all means a soft failure, and +all or ?all means almost anything is allowed. A record ending in +all offers no protection.",
        "Confirm there is only one SPF record. Two records cause a permerror under RFC 7208, which receivers treat as a failure. Also check that it does not need more than 10 DNS lookups, since going over has the same effect. Our page on [too many SPF lookups](/email-security/errors/spf-too-many-dns-lookups) explains how to count.",
      ],
    },
    {
      h2: "Check DKIM for each sender",
      body: [
        "DKIM records live at a selector, for example selector1._domainkey.yourdomain.com.au, and you cannot see them without knowing the selector. The simplest way to find them is to send yourself a message from each service and read the DKIM-Signature header, where d= is the signing domain and s= is the selector.",
        "What matters is that d= matches your domain. If a service signs with its own domain, the signature may pass but will not align with your From address, so it will not help DMARC. Each service that sends for you should be set up to sign with your domain.",
      ],
    },
    {
      h2: "Reading the combined result",
      body: [
        "A domain is hard to spoof when SPF lists only your real senders, each sender signs with DKIM for your domain, and DMARC is at quarantine or reject. A domain is easy to spoof when DMARC is missing or at none, or when SPF is permissive.",
        "Remember that the test covers only the exact domain. It will not catch lookalike domains, which sit outside your DNS. The Australian Cyber Security Centre lists email protections among its guidance for businesses at cyber.gov.au.",
        "Check any domain you own that sends no mail, such as an old trading name. These often have no records and are the easiest to abuse.",
      ],
    },
    {
      h2: "Confirm with a real message",
      body: [
        "Send a test message from your normal mailbox to a Gmail or Outlook.com address you control, open the original message and look at Authentication-Results. You want to see spf=pass, dkim=pass and dmarc=pass, with the domain shown matching your own. Our guide to [reading Authentication-Results](/email-security/errors/email-header-analysis-spf-dkim-dmarc-pass-fail) shows each field.",
      ],
    },
  ],
  checklistHeading: "Ten minute spoofing self-test",
  checklist: [
    "Look up the TXT record at _dmarc.yourdomain.com.au and write down the p= value.",
    "Note whether an rua= reporting address is present.",
    "Look up the TXT records on your domain and find the one starting v=spf1.",
    "Confirm there is exactly one SPF record and note how it ends.",
    "Count the DNS lookups in the SPF record and check it is 10 or fewer.",
    "Send a message from each service that sends as your domain to a mailbox you control.",
    "In each message, read the DKIM-Signature header and confirm d= is your domain.",
    "Read Authentication-Results for spf, dkim and dmarc results.",
    "Repeat the lookups for every other domain you own.",
    "Record the date and results so you can compare after any change.",
  ],
  faqs: [
    { q: "Is it legal to look up another business's DMARC record?", a: "These records are published in public DNS so that receivers can read them, and reading them touches nothing on the other party's systems. You should still only run active tests against domains you own or have permission to test." },
    { q: "My DMARC policy is p=none. Can my domain be spoofed?", a: "Yes. A policy of none asks receivers to report but not to act, so spoofed mail may still be delivered. It is a sensible first stage, not a stopping point." },
    { q: "Does passing SPF alone protect me?", a: "No. SPF checks the hidden envelope address, which can differ from the From line people see. DMARC ties the result to the visible domain." },
    { q: "How often should I re-run the check?", a: "After any change of email provider or any new sending service, and at least a few times a year, since records drift as services are added and cancelled." },
  ],
  sources: [
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "Australian Cyber Security Centre, guidance for business", url: "https://www.cyber.gov.au/resources-business-and-government" },
    { label: "Scamwatch, protect yourself from scams", url: "https://www.scamwatch.gov.au/protect-yourself" },
  ],
  related: ["/tools/email-spoofing-check", "/tools/dmarc-generator", "/tools/spf-builder", "/email-security/errors"],
  updated: "2026-12-01",
};

export default entry;
