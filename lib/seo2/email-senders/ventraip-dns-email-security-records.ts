import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "ventraip-dns-email-security-records",
  label: "VentraIP DNS",
  title: "VentraIP DNS: SPF, DKIM and DMARC Records in VIPcontrol",
  metaDescription: "Add SPF, DKIM and DMARC records to a VentraIP domain: reaching the DNS table in VIPcontrol, the Hostname field, the nameserver condition and propagation.",
  h1: "SPF, DKIM and DMARC records for a VentraIP domain",
  intro: [
    "VentraIP customers manage DNS from VIPcontrol, in a single table where each row is a record. You pick a type, enter a hostname and a value, and click the plus icon. The same table takes the TXT and CNAME entries that SPF, DKIM and DMARC need.",
    "There is one condition before any of it works. VentraIP's help article says this editor applies when your nameservers use VentraIP DNS Hosting or your cPanel hosting's DNS. This page covers that condition, the fields, and how to confirm the records are visible to the outside world.",
  ],
  sections: [
    {
      h2: "Reaching the DNS table",
      body: [
        "VentraIP's help article on managing DNS records within VIPcontrol describes three moves: log in to VIPcontrol, select the Domains tab, then click the DNS button next to the domain. Records appear as rows in a table, with a blank row at the top for new entries.",
        "If the DNS button gives you nothing useful, the domain probably uses nameservers elsewhere. The article says to manage DNS with that other provider in that case, so find out who it is by reading the nameserver list first.",
      ],
    },
    {
      h2: "Filling in a new row",
      body: [
        "VentraIP's article lists the fields in order: Type, Hostname, Value and TTL, with Priority for MX records only. It says to leave Hostname blank for the root domain and to leave TTL at its default unless you have a reason to change it.",
      ],
      table: {
        caption: "Entries for each email record in the VIPcontrol table",
        head: ["Record", "Type", "Hostname", "Value"],
        rows: [
          ["SPF", "TXT", "Blank, for the root domain", "The v=spf1 string for your senders"],
          ["DKIM", "TXT or CNAME, as your provider states", "selector._domainkey from your provider", "Key text or target supplied"],
          ["DMARC", "TXT", "_dmarc", "The v=DMARC1 string with your policy"],
        ],
      },
    },
    {
      h2: "Presets and why to be careful with them",
      body: [
        "The same article describes DNS Presets, where you choose an app and apply a set of records for it. A preset is convenient for a known service, but it can write a record your domain already has. Look at the table afterwards and confirm there is still exactly one SPF record, because two will make SPF fail.",
      ],
    },
    {
      h2: "Waiting for the change",
      body: [
        "VentraIP's guide gives a range of roughly two to eight hours for changes to propagate, with the closing section of the same article saying two to six. Take two to eight hours as the safe bound and test after that. Older VentraIP pages quote up to 24 hours, so a slow result on the first day is not a fault.",
        "Check from outside: ask a public DNS lookup for TXT records at the root, at _dmarc and at your DKIM name. [Our SPF builder](/tools/spf-builder) can help you write a correct root record before you save it.",
      ],
    },
    {
      h2: "Where owners usually go wrong",
      body: [
        "The first slip is typing the full domain into Hostname. The VentraIP article asks for the subdomain only, so enter _dmarc and not _dmarc.yourbusiness.com.au. The second is publishing DMARC at p=reject on day one, which can block your own invoices if a sender is missing. Start at p=none, read reports, then tighten as the Australian Cyber Security Centre's guidance suggests.",
      ],
    },
  ],
  checklistHeading: "Add email records in VIPcontrol",
  checklist: [
    "Read the domain's nameservers and confirm they are VentraIP DNS Hosting or your cPanel DNS.",
    "Log in to VIPcontrol and open the Domains tab.",
    "Click the DNS button for the domain.",
    "In the top row, choose the Type your provider specifies.",
    "Enter the Hostname label only, leaving it blank for the root.",
    "Paste the Value as given, then click the plus icon.",
    "Leave TTL at its default.",
    "Check the table afterwards for a single SPF record.",
    "Test the records on a public DNS tool after two to eight hours.",
    "Send a test email and read the authentication results in its headers.",
  ],
  faqs: [
    { q: "Can I edit DNS in VIPcontrol if my nameservers are elsewhere?", a: "No. VentraIP says its editor applies when you use its DNS Hosting or your cPanel hosting DNS. Otherwise manage the records with your current DNS provider." },
    { q: "What goes in Hostname for an SPF record?", a: "Leave it blank for the root domain, which is what the VentraIP article says. SPF lives at the root." },
    { q: "How long until the record is live?", a: "VentraIP's guide says around two to eight hours, though older pages mention up to a day. Test with a public lookup rather than assuming." },
    { q: "Is a DNS preset safe to apply?", a: "It can be, but check the table afterwards. A preset can add a second SPF record, and two SPF records break authentication." },
  ],
  sources: [
    { label: "VentraIP, add, remove or manage DNS records within VIPcontrol", url: "https://ventraip.com.au/support-centre/add-remove-or-manage-dns-records-within-vipcontrol/" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/email-security/errors/multiple-spf-records-permerror", "/book"],
  updated: "2026-12-01",
};

export default entry;
