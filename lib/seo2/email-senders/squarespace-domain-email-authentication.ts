import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "squarespace-domain-email-authentication",
  label: "Squarespace domains",
  title: "Squarespace Domains: SPF, DKIM and DMARC Records",
  metaDescription: "Add SPF, DKIM and DMARC records to a Squarespace managed domain: the DNS panel fields, shared TTLs, the 24 to 48 hour wait and what support will not do.",
  h1: "SPF, DKIM and DMARC for a Squarespace managed domain",
  intro: [
    "If your domain is registered with Squarespace, or connected to it using Nameserver Connect, its email authentication records are edited in the DNS panel of the domains dashboard. Squarespace's help page says that any other domain should be edited with the provider that holds its DNS, so check that condition before you start.",
    "The sections below cover that panel's fields, the TTL behaviour Squarespace documents, and the limits of what its support team will do. They also say plainly what the help page leaves out, so you can fill the gaps from your email provider's instructions.",
  ],
  sections: [
    {
      h2: "Check that Squarespace is your DNS host",
      body: [
        "Squarespace's help page on custom DNS records says it applies when the domain is registered through Squarespace or connected through Nameserver Connect. For a domain registered elsewhere and only pointed at a Squarespace site, the DNS lives with the registrar. In that case use the registrar's panel, such as [Cloudflare](/email-security/senders/cloudflare-dns-email-security-records) or [GoDaddy](/email-security/senders/godaddy-dns-email-security-records).",
        "A public lookup of the domain's nameservers settles it. If they are not Squarespace's, nothing you save in its panel will be seen by receiving mail servers.",
      ],
    },
    {
      h2: "The panel and its fields",
      body: [
        "The help page says to open the domains dashboard, select the domain and choose DNS in the side panel. A record is edited by hovering over it and clicking the pencil icon, and you enter values in the Type, Name, Priority, TTL and Data fields. Changing a record asks for your password, or for two factor reauthentication if you use it.",
        "The page does not describe adding a brand new record and links to separate articles for TXT records, so read those for the add step on your own screen. The mapping from record to field is the same everywhere.",
      ],
      table: {
        caption: "Mapping email records to the Squarespace fields",
        head: ["Record", "Type", "Name", "Data"],
        rows: [
          ["SPF", "TXT", "@ for the root", "A single v=spf1 string"],
          ["DKIM", "TXT or CNAME, as your provider states", "selector._domainkey from your provider", "Key or target as supplied"],
          ["DMARC", "TXT", "_dmarc", "A v=DMARC1 string with policy and report address"],
        ],
      },
    },
    {
      h2: "TTL and shared names",
      body: [
        "Squarespace documents two behaviours that surprise people. Custom records default to a four hour TTL, and records that share the same Name share one TTL. If several records sit at @, changing the TTL on one changes it on all of them. That matters when you are testing, because a four hour TTL slows corrections.",
        "A record that conflicts with another record or with a forwarding rule on the domain will not save and can show an error on your site. If a save fails, look for an existing record on the same name first.",
      ],
    },
    {
      h2: "Waiting, and what support will do",
      body: [
        "The help page says changes can take 24 to 48 hours to appear. Allow that long before concluding something is wrong, and check progress with a public DNS lookup instead of your mail client. The page also says Squarespace support can show where to add records but cannot advise on how DNS records behave or interact with other services. For that, the page points you to the Squarespace Forum or your email provider.",
        "One warning from the page is worth repeating. If you log in with an email address on the domain, change your account email before deleting MX records, or you could lock yourself out.",
      ],
    },
    {
      h2: "A sensible first DMARC policy",
      body: [
        "Add SPF and DKIM first, then DMARC at p=none with a reporting address. The Australian Cyber Security Centre's email guidance describes checking that legitimate mail passes before enforcing. If a website form on a Squarespace site sends mail as your domain, count it as a sender. Our [SPF builder](/tools/spf-builder) helps you add it without creating a second SPF record.",
      ],
    },
  ],
  checklistHeading: "Add email records for a Squarespace domain",
  checklist: [
    "Check the domain's nameservers to confirm Squarespace hosts its DNS.",
    "Open the domains dashboard, choose the domain and select DNS.",
    "Find the TXT guide on the Squarespace help site for the add step on your screen.",
    "Enter the Type and Name from your email provider's instructions.",
    "Use @ in Name for the root SPF record, or _dmarc or the DKIM name.",
    "Paste the Data exactly as supplied.",
    "Keep TTL in mind: records on one Name share it.",
    "Reauthenticate with your password or two factor code when asked.",
    "Allow 24 to 48 hours, then check each record with a public DNS lookup.",
    "Send a test email and read the authentication results in its headers.",
  ],
  faqs: [
    { q: "Can Squarespace support configure my SPF record?", a: "Its help page says support can show you where to add records but cannot give technical advice on how DNS records work with other services. Take the values from your email provider." },
    { q: "Why would my DNS record not save?", a: "Squarespace says a record that interferes with another record or a forwarding rule on the domain will not save. Look for a clash on the same name." },
    { q: "How long do changes take?", a: "The help page says 24 to 48 hours. A public DNS lookup shows progress sooner than a mail client does." },
    { q: "Does the TTL apply per record?", a: "Squarespace says records with the same Name share one TTL, so changing it on one changes it on all of them." },
  ],
  sources: [
    { label: "Squarespace Help, adding custom DNS records to your Squarespace managed domain", url: "https://support.squarespace.com/hc/en-us/articles/360002101888-Adding-custom-DNS-records-to-your-Squarespace-managed-domain" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/email-security/senders/cloudflare-dns-email-security-records", "/book"],
  updated: "2026-12-01",
};

export default entry;
