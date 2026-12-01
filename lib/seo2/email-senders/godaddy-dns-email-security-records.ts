import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "godaddy-dns-email-security-records",
  label: "GoDaddy DNS",
  title: "GoDaddy DNS: SPF, DKIM and DMARC Records Step by Step",
  metaDescription: "How to publish SPF, DKIM and DMARC records in GoDaddy DNS: the Name and Value fields, the @ shortcut, TTL, propagation and how to test the result.",
  h1: "Publishing SPF, DKIM and DMARC records in GoDaddy DNS",
  intro: [
    "In GoDaddy, email authentication records are added from the DNS settings of the domain, using the Add New Record button. Choose TXT from the Type menu, type a Name, paste a Value and save. That covers SPF, DMARC and most DKIM keys. If your email service asks for a CNAME instead, the same screen handles it.",
    "What follows explains the fields as GoDaddy's help page describes them, the habits that avoid a broken record, and how to confirm your work from outside GoDaddy. Always take the actual names and values from your email provider, because they differ for every account.",
  ],
  sections: [
    {
      h2: "Where the records are added",
      body: [
        "GoDaddy's help page for TXT records says to select the domain, open its DNS settings, choose Add New Record and pick TXT from the Type menu. Labels and menu positions change from time to time and vary between regional sites, so use the wording on your own screen as the guide.",
        "The records only count if GoDaddy is serving DNS for the domain. If the nameservers point to a website host or another DNS provider, edits in GoDaddy are ignored by the rest of the internet. Check the nameserver setting first, and make your changes where the zone is actually hosted.",
      ],
    },
    {
      h2: "The Name, Value and TTL fields",
      body: [
        "According to GoDaddy, the Name field takes the @ symbol for the root domain, or a prefix such as mail for a subdomain. For email authentication that translates into three common names.",
      ],
      table: {
        caption: "Typical Name entries in GoDaddy",
        head: ["Record", "Name field", "Value field"],
        rows: [
          ["SPF", "@", "The string beginning v=spf1 from your provider or builder"],
          ["DKIM", "selector._domainkey, using your provider's selector", "The public key text or CNAME target your provider supplies"],
          ["DMARC", "_dmarc", "A string beginning v=DMARC1 with a policy and reporting address"],
        ],
      },
      bullets: [
        "The Value field holds the text your provider gave you. Paste it as one piece.",
        "TTL is the time resolvers may keep the answer. GoDaddy's pages show a default of one hour, which is reasonable for new records.",
        "Save each record, or use the option to add several and save them together, as GoDaddy describes.",
      ],
    },
    {
      h2: "Verification prompts and protection",
      body: [
        "GoDaddy's help page notes that a domain with Domain Protection needs extra identity checks before a change, such as a verification code. If a save seems to stall, look for that prompt before assuming the record is wrong.",
      ],
    },
    {
      h2: "Waiting for DNS to catch up",
      body: [
        "GoDaddy says most DNS updates take effect within an hour but can take up to 48 hours to reach everywhere. Treat that as the outer limit. A record that is missing after a day deserves a second look at the Name field and the nameservers, not more waiting.",
        "Look the record up with a public DNS lookup tool, not with a mail client. Search for the TXT record at the root for SPF, at _dmarc for DMARC, and at selector._domainkey for DKIM. If the lookup shows your domain name twice inside the host, the Name field was filled in with the full hostname when only the prefix was needed.",
      ],
    },
    {
      h2: "Order of work for a small business",
      body: [
        "Start with the sender you already use for staff mail, then add each extra service that sends as your domain, such as an invoicing or newsletter tool. Publish DMARC at p=none first. The reports show which services pass, and the Australian Cyber Security Centre's email guidance describes moving to a stronger policy once legitimate mail is aligned. Our [DMARC generator](/tools/dmarc-generator) can write the first record.",
      ],
    },
  ],
  checklistHeading: "Add email records in GoDaddy",
  checklist: [
    "Confirm GoDaddy hosts the DNS by checking the domain's nameservers.",
    "Sign in and open the DNS settings for the domain.",
    "Select Add New Record and choose TXT, or CNAME if your provider says so.",
    "Type @ for the SPF record, _dmarc for DMARC, or the selector name for DKIM.",
    "Paste the Value exactly as supplied, with no added spaces.",
    "Leave TTL at the default unless you are fixing a mistake.",
    "Save, and complete any verification code GoDaddy asks for.",
    "Check that only one SPF record exists for the domain.",
    "Look the record up on a public DNS tool after an hour.",
    "Send a test email and read the authentication results in the headers.",
  ],
  faqs: [
    { q: "What do I type in the Name field for SPF?", a: "GoDaddy's help page says @ stands for the root domain, and SPF is published at the root. Use @ rather than typing your full domain." },
    { q: "Can I add a DKIM CNAME in GoDaddy?", a: "Yes, pick CNAME in the same Add New Record screen and follow your provider's name and target exactly. Your provider will say whether it wants TXT or CNAME." },
    { q: "How long does GoDaddy take to publish a record?", a: "GoDaddy says most updates take effect within an hour and some take up to 48 hours. Test with a public lookup before changing anything." },
    { q: "My record saved but my mail still fails. Why?", a: "Often the domain's nameservers are elsewhere, or a second SPF record exists. Check both, then read the authentication results from a test message." },
  ],
  sources: [
    { label: "GoDaddy Help, add a TXT record", url: "https://www.godaddy.com/en-au/help/add-a-txt-record-19232" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/email-security/errors/dmarc-record-not-found-or-invalid", "/book"],
  updated: "2026-12-01",
};

export default entry;
