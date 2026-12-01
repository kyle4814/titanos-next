import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "crazy-domain-dns-email-security-records",
  label: "Crazy Domains DNS",
  title: "Crazy Domains DNS: Add SPF, DKIM and DMARC Records",
  metaDescription: "Where to add SPF, DKIM and DMARC records for a Crazy Domains domain, why nameservers decide which panel counts, and how to check the records worked.",
  h1: "Adding SPF, DKIM and DMARC records for a Crazy Domains domain",
  intro: [
    "A domain registered with Crazy Domains can have its DNS managed in more than one place, and only one of them is live at a time. Which panel you edit depends on the nameservers the domain uses. Edit the wrong one and your SPF, DKIM or DMARC record will sit there doing nothing.",
    "This page shows how to work out which panel counts, what Crazy Domains' own help says about adding a record, and how to confirm the record is public. The names and values still come from your email provider.",
  ],
  sections: [
    {
      h2: "Start with the nameservers",
      body: [
        "Crazy Domains' help article on managing DNS records in Account Manager says records on the DNS Settings tab only take effect when the domain uses Crazy Domains nameservers. Domains pointed at web hosting nameservers are managed in the hosting control panel instead, which the same help centre describes for cPanel and Plesk.",
        "So the first job is to read the nameservers on the domain's page, then edit DNS in the matching place. If they name a hosting service, the Account Manager records will not be seen by anyone.",
      ],
    },
    {
      h2: "Adding a record in Account Manager",
      body: [
        "Crazy Domains' help article describes opening the domain, going to the DNS Settings tab and choosing Add Record. You then choose the type, enter the value and save. Its Sub Domain field is left empty for the main domain, and takes a prefix such as _dmarc or a DKIM selector name for the others.",
        "Because panel labels change, treat those words as a guide and match them to what you see. If you cannot find an Add Record control or the TXT type is missing, ask Crazy Domains support whether your DNS plan supports TXT records. The company's own English-language pages are not fully consistent on which record types sit on which plan, so ask rather than guess.",
      ],
      table: {
        caption: "What to enter for each record",
        head: ["Record", "Sub Domain field", "What goes in the value"],
        rows: [
          ["SPF", "Empty, for the root", "One TXT string starting v=spf1"],
          ["DKIM", "selector._domainkey as your provider names it", "TXT key text or CNAME target, as instructed"],
          ["DMARC", "_dmarc", "TXT string starting v=DMARC1"],
        ],
      },
    },
    {
      h2: "Quotes, length and pasting",
      body: [
        "A DKIM key is long, and DNS holds TXT data in character strings of at most 255 characters each, per RFC 1035. Many panels split a long value for you. If yours does not, and your provider says to split it, follow the provider's instructions.",
        "Paste from a plain text source. Text copied out of a formatted email or document can bring in curly quotation marks or hidden spaces, and a stray character is enough to make a record unreadable.",
      ],
    },
    {
      h2: "How long to wait",
      body: [
        "Crazy Domains' article gives a long window, from several hours up to two days, for a change to take effect, and a longer one for records edited in cPanel. Plan around that range. Do not edit the same record again every hour, because each edit restarts your own wait.",
        "To confirm, use a public lookup for TXT records on the root, _dmarc and the DKIM name. Our [email spoofing check](/tools/email-spoofing-check) shows what a receiving server finds for your domain.",
      ],
    },
    {
      h2: "Order of work and the first DMARC policy",
      body: [
        "Add or confirm SPF first, then DKIM for each sender, then DMARC at p=none with a reporting address. The Australian Cyber Security Centre's email hardening guidance covers these three together, and a small business gains the most by getting all three in place before tightening anything. If you run several senders, [our setup guide](/email-security/setup) walks through each.",
      ],
    },
  ],
  checklistHeading: "Add email records for a Crazy Domains domain",
  checklist: [
    "Read the domain's nameservers to learn where its DNS is really managed.",
    "If they are Crazy Domains nameservers, open the DNS Settings tab in Account Manager.",
    "If they point to web hosting, use the hosting control panel instead.",
    "Choose Add Record and select TXT, or CNAME where your provider says so.",
    "Leave Sub Domain empty for SPF, or enter _dmarc or the DKIM name for the others.",
    "Paste the value from plain text, with no curly quotes.",
    "Save and note the time of the change.",
    "Keep only one SPF record for the domain.",
    "Look the records up on a public DNS tool after a few hours.",
    "Send a test email and read the authentication results in its headers.",
  ],
  faqs: [
    { q: "Why did my new record not appear?", a: "The usual cause is that the domain uses different nameservers from the panel you edited. Crazy Domains says records in Account Manager only apply to domains using its nameservers." },
    { q: "Do I need a paid DNS plan to add a TXT record?", a: "Crazy Domains' own pages do not agree on this, so ask support or check your plan before paying for anything. Do not assume the answer either way." },
    { q: "How long should I wait?", a: "Crazy Domains allows from several hours to about two days, and longer for cPanel edits. Test with a public lookup, not with an email client." },
    { q: "What do I enter for DMARC?", a: "A TXT record at _dmarc whose value starts v=DMARC1, with a policy and a reporting address. Start with p=none and review reports." },
  ],
  sources: [
    { label: "Crazy Domains, manage DNS records in Account Manager", url: "https://www.crazydomains.com.au/help/article/manage-dns-records-in-account-manager" },
    { label: "Crazy Domains, Crazy Domains DNS", url: "https://www.crazydomains.com.au/help/article/crazy-domains-dns-management" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 1035, domain names implementation and specification", url: "https://www.rfc-editor.org/rfc/rfc1035" },
  ],
  related: ["/tools/dmarc-generator", "/tools/email-spoofing-check", "/email-security/setup", "/email-security/errors/multiple-spf-records-permerror", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
