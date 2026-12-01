import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "wix-domain-email-authentication",
  label: "Wix domains",
  title: "Wix Domain Email Authentication: SPF, DKIM, DMARC",
  metaDescription: "How to add SPF, DKIM and DMARC TXT records to a domain managed in Wix, what changes when the domain is only pointed to Wix, and how to check the result.",
  h1: "Email authentication for a domain managed in Wix",
  intro: [
    "A Wix site owner often assumes the website builder looks after email authentication. It does not do that for a domain you use with another mail service. SPF, DKIM and DMARC are DNS records, and for a domain whose DNS Wix manages, you add them under the domain's DNS records in your Wix account.",
    "The catch is that not every Wix site uses Wix for DNS. Wix's help centre says a domain connected by pointing must have its TXT records edited at the domain host, not at Wix. This page explains how to tell which case you are in, then what to enter.",
  ],
  sections: [
    {
      h2: "Work out where your DNS lives",
      body: [
        "Wix's help article on TXT records draws one line clearly. If the domain is connected to Wix via pointing, you add or update TXT records with your domain host, not with Wix. Domains registered through Wix, or connected by nameservers, are different, and their records are managed from your Wix account.",
        "The quickest test is to look up the domain's nameservers with a public DNS tool. If they belong to Wix, use the Wix panel. If they belong to a registrar or another provider, go there. Our pages for [GoDaddy](/email-security/senders/godaddy-dns-email-security-records) and [Namecheap](/email-security/senders/namecheap-dns-email-security-records) cover two common hosts.",
      ],
    },
    {
      h2: "Adding a TXT record in Wix",
      body: [
        "The Wix article describes the path as the Domains page, then the Domain Actions icon beside your domain, then Manage DNS Records. In the TXT (Text) section you click Add Record, fill in Host Name and Value, and save. Since menus move, match this to the words on your own screen.",
        "On the Host Name field the article is specific: leave it blank if you were told to use an @ sign. Otherwise enter the host name you were given.",
      ],
      table: {
        caption: "Wix Host Name and Value for each record",
        head: ["Record", "Host Name", "Value"],
        rows: [
          ["SPF", "Blank, for the root", "One v=spf1 string listing your senders"],
          ["DKIM", "selector._domainkey as supplied", "Key text from your email provider"],
          ["DMARC", "_dmarc", "A v=DMARC1 string with policy and report address"],
        ],
      },
    },
    {
      h2: "What the article does not cover",
      body: [
        "Wix's TXT article does not give a propagation time, and it does not describe CNAME records. If your email provider asks for CNAME records for DKIM, look for a matching section in your Wix DNS screen and use the labels there. If you cannot find one, ask Wix support before trying a workaround, because a record in the wrong place will not work.",
        "Without a published figure, plan on a few hours and test with a public lookup rather than waiting a fixed time. DNS changes everywhere vary with caching.",
      ],
    },
    {
      h2: "Wix mailboxes, other mailboxes and your own domain",
      body: [
        "If your staff mail is hosted at Google or Microsoft but your website is at Wix, the email records come from the mailbox provider, and the Wix DNS page is only the place you enter them. A Wix website that sends form notifications from an address on your domain is another sender. Treat it like any service that sends as you, and check whether your SPF record has to include it.",
        "Publish DMARC at _dmarc with p=none and a reporting address first. The Australian Cyber Security Centre's email hardening guidance supports reviewing results before enforcement, and our [DMARC generator](/tools/dmarc-generator) writes the starting record.",
      ],
    },
    {
      h2: "How to confirm",
      body: [
        "After saving, query the root, _dmarc and the DKIM name on a public lookup site. Then send a test message to a free mailbox and open its original headers. Look for spf=pass, dkim=pass and dmarc=pass against your own domain. A pass for another domain does not count.",
      ],
    },
  ],
  checklistHeading: "Add email records for a Wix domain",
  checklist: [
    "Look up the domain's nameservers to see whether Wix serves its DNS.",
    "If the domain is only pointed to Wix, edit DNS at the domain host instead.",
    "In your Wix account, open Domains and the Manage DNS Records screen.",
    "Find the TXT (Text) section and choose Add Record.",
    "Leave Host Name blank for SPF, or enter _dmarc or the DKIM name.",
    "Paste the Value from your email provider and save.",
    "Keep one SPF record only, merging any second one into it.",
    "For CNAME based DKIM, use the matching section of your screen or ask Wix support.",
    "Check each record on a public DNS lookup after a few hours.",
    "Send a test message and read the authentication results in its headers.",
  ],
  faqs: [
    { q: "Does Wix set up SPF and DKIM for me?", a: "Not for mailboxes you host elsewhere. Those records come from your mailbox provider, and you enter them in the DNS screen of whoever serves your domain's DNS." },
    { q: "What if my domain is only pointed to Wix?", a: "Wix says to add TXT records with your domain host, not with Wix. Edit them where the domain's nameservers actually are." },
    { q: "What do I put in Host Name for SPF?", a: "Wix's article says to leave it blank if you were instructed to use an @ sign, and SPF is published at the root." },
    { q: "How long until the records work?", a: "Wix's TXT article does not say. Allow a few hours and test with a public lookup." },
  ],
  sources: [
    { label: "Wix Help Centre, adding or updating TXT records in your Wix account", url: "https://support.wix.com/en/article/adding-or-updating-txt-records-in-your-wix-account" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/email-security/senders/godaddy-dns-email-security-records", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
