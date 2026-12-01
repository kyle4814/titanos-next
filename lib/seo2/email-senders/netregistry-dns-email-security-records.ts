import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "netregistry-dns-email-security-records",
  label: "Netregistry DNS",
  title: "Netregistry DNS: Add SPF, DKIM and DMARC Records",
  metaDescription: "Publishing SPF, DKIM and DMARC records at Netregistry: using the Zone Manager, what to match against your own panel, and how to test the records publicly.",
  h1: "Adding SPF, DKIM and DMARC records at Netregistry",
  intro: [
    "Netregistry customers edit DNS in a tool the company's support pages call the Zone Manager. Netregistry's guide to MX records says that page allows changes to A, CNAME, MX, NS, TXT and SRV records, and that a new entry starts with an Add a zone record button. SPF, DKIM and DMARC are all TXT or CNAME entries, so they belong there.",
    "Netregistry's support site has changed address and layout over the years, and a number of its articles were not reachable when this page was checked. So this page sticks to the concept and to what the one verified guide says, and asks you to match your own panel's labels instead of relying on menu names written here.",
  ],
  sections: [
    {
      h2: "What the three records are",
      body: [
        "SPF is a TXT record at the root of the domain that lists who may send mail for you, defined in RFC 7208. DKIM publishes a public key under a selector name followed by _domainkey, so receivers can check a signature, as RFC 6376 describes. DMARC is a TXT record at _dmarc that tells receivers what to do when SPF and DKIM do not line up, set out in RFC 7489.",
      ],
      table: {
        caption: "Records to create in a zone editor",
        head: ["Record", "Type", "Name (relative to your domain)"],
        rows: [
          ["SPF", "TXT", "The domain itself, which some editors show as blank or @"],
          ["DKIM", "TXT or CNAME, per your provider", "selector._domainkey"],
          ["DMARC", "TXT", "_dmarc"],
        ],
      },
    },
    {
      h2: "Working in the Zone Manager",
      body: [
        "From the Netregistry guide, the route is to open the Zone Manager for the domain and choose Add a zone record. Pick the type, fill in the name and the content, and save. Because the exact field labels are not confirmed here, read them on your screen and map them to the table above: whichever field holds the host or name takes the left column, and the field holding the text takes the value your provider supplied.",
        "A zone editor either wants a name relative to the domain or the full name, and the label usually hints at which. If the field shows your domain already greyed beside it, enter only the prefix. If you are unsure, save a record and check how it displays, then correct it. A doubled domain in the displayed name is the sign of an error.",
      ],
    },
    {
      h2: "Nameservers and who is serving the zone",
      body: [
        "A Zone Manager only matters if the domain's nameservers point at Netregistry. If your website host or a service such as Cloudflare serves the zone, the records you add here are never queried. Look up the nameservers with any public DNS tool, then edit at the provider that appears. Our [setup guide](/email-security/setup) shows what each record should contain once you are in the right place.",
      ],
    },
    {
      h2: "Time and checking",
      body: [
        "The Netregistry MX guide mentions standard propagation of up to two hours, and Netregistry's troubleshooting page suggests an online DNS lookup tool to check zone records. Both are sensible for TXT and CNAME entries too, though resolvers that cached an older answer may take longer.",
        "Query the root for SPF, _dmarc for DMARC and selector._domainkey for DKIM. Then send yourself a message and read the authentication results in the headers. The [email spoofing check](/tools/email-spoofing-check) is a quicker way to see what a receiver sees.",
      ],
    },
    {
      h2: "Mistakes to watch",
      body: [
        "Two SPF TXT records break SPF, so merge them into one. A DKIM value pasted with line breaks inside it will not validate, and a very long key may need splitting into strings, which [our DKIM length page](/email-security/errors/dkim-key-too-long-for-dns-txt) explains. Finally, leave DMARC at p=none until the reports show every legitimate sender passing.",
      ],
    },
  ],
  checklistHeading: "Add email records through the Zone Manager",
  checklist: [
    "Look up the domain's nameservers and confirm they belong to Netregistry.",
    "Sign in and open the Zone Manager for the domain.",
    "Choose Add a zone record.",
    "Select TXT, or CNAME if your provider asks for it.",
    "Enter the name relative to the domain, matching the field labels on your screen.",
    "Paste the content from your provider as one block.",
    "Save and confirm the displayed name has no doubled domain.",
    "Keep a single SPF record at the root.",
    "Check each record with a public DNS lookup after a couple of hours.",
    "Send a test email and read the authentication results in its headers.",
  ],
  faqs: [
    { q: "Where does Netregistry manage DNS records?", a: "Its support pages describe a Zone Manager that handles A, CNAME, MX, NS, TXT and SRV records. Confirm the menu path on your own account, since it may differ." },
    { q: "Can I trust a menu name from a third-party guide?", a: "Treat it as a hint. Panels get redesigned, so match the concept, such as the name and the value fields, to the labels you actually see." },
    { q: "How long does a change take?", a: "Netregistry's MX guide mentions up to about two hours. Resolvers that hold an older answer may take longer, so test with a public lookup." },
    { q: "Why does my record not show up in tests?", a: "Most often the nameservers point somewhere else, or the name was entered with the domain twice. Check both before editing anything." },
  ],
  sources: [
    { label: "Netregistry, creating MX zone records", url: "https://www.netregistry.com.au/support/creating-mx-zone-records/" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376, DKIM signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/email-spoofing-check", "/tools/dmarc-generator", "/email-security/setup", "/email-security/errors/dkim-key-too-long-for-dns-txt", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
