import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "klaviyo-sending-domain-setup",
  label: "Klaviyo",
  title: "Klaviyo Branded Sending Domain Setup: NS or CNAME",
  metaDescription: "Set up a branded sending domain in Klaviyo: dynamic routing with NS records or static routing with CNAMEs, DKIM selectors, a TXT proof and a DMARC record.",
  h1: "Klaviyo branded sending domain: dynamic NS or static CNAME setup",
  intro: [
    "Klaviyo's branded sending domain replaces its shared domain with a subdomain of yours, such as send.yourbusiness.com.au. You choose between two routing options: dynamic, which delegates the subdomain with four NS records, or static, which uses up to three CNAME records. Both also need one TXT record on your root domain to prove ownership.",
    "Most accounts start on Klaviyo's shared IP and domain, and recipients see via klaviyomail.com beside your name. This page covers which routing to pick, what each record is called, and what to do when your DNS host cannot create the records Klaviyo asks for.",
  ],
  sections: [
    {
      h2: "Pick dynamic or static routing first",
      body: [
        "Klaviyo describes dynamic routing as its recommendation for best sending performance, because Klaviyo selects a sending provider per message and your subdomain is delegated to it through NS records. Static routing uses CNAME records and a single sending provider, and Klaviyo says it is the right choice if your DNS provider does not support NS records.",
        "That is a real difference from the other senders in this series. Most tools hand you CNAMEs or a TXT key to publish. With dynamic routing you hand a whole subdomain to Klaviyo, so nothing else should be sending from it. Pick a subdomain nobody uses, such as send, and do not create it yourself in DNS, because the records redirect it automatically.",
      ],
    },
    {
      h2: "The records, by routing type",
      body: [
        "In both cases the TXT verification record goes on the root domain and has the value klaviyo-site-verification= followed by your public API key. The rest depends on the routing you chose.",
      ],
      table: {
        caption: "Klaviyo sending domain records",
        head: ["Routing", "Records", "Notes"],
        rows: [
          ["Dynamic", "Four NS records (ns1 to ns4 at klaviyo.com) plus the TXT", "Recommended by Klaviyo, delegates the sending subdomain"],
          ["Static", "Up to three CNAME records plus the TXT", "For DNS hosts that cannot add NS records"],
          ["Service domain", "As above, plus an MX record Klaviyo manages", "Needed because service domains receive customer replies"],
        ],
      },
    },
    {
      h2: "Send types and DKIM selectors",
      body: [
        "You can configure separate domains for marketing, transactional and service traffic, with one active domain per send type. For static routing the DKIM selectors differ by type: km1 and km2 for marketing, kt1 and kt2 for transactional, and ks1 and ks2 for service. A second domain of the same type takes the next pair, such as km3 and km4. Older static domains that use kl1 and kl2 keep working.",
        "A selector is the label that lets a domain publish several DKIM keys side by side, as RFC 6376 describes, so each type can be rotated or removed without touching the others. Keeping marketing and transactional mail on separate subdomains protects your order emails if a promotion draws complaints.",
      ],
    },
    {
      h2: "DMARC and who can do it",
      body: [
        "DMARC is optional in Klaviyo's setup but recommended. Switching on Add DMARC record generates v=DMARC1; p=none; which Klaviyo says meets the bulk sender DMARC requirement without asking inbox providers to quarantine or reject failures. If your root domain already has a DMARC record, work from that instead of adding a second. [RFC 7489](https://www.rfc-editor.org/rfc/rfc7489) expects one policy record per domain.",
        "Only the Owner, Admin, Manager and Campaign Coordinator roles can set up a branded sending domain. If your DNS provider is detected, Klaviyo can publish the records automatically through Entri after you log in. Otherwise you add them to the root domain's zone by hand.",
      ],
    },
    {
      h2: "Verify, then activate",
      body: [
        "DNS changes can take up to 48 hours to propagate. After Klaviyo verifies the records, you must still select Activate, which is what makes campaigns send from the branded domain. The Domains page then shows the name, status, send type and routing type. Send a test to Gmail and check that the via klaviyomail.com label is gone and dkim=pass names your domain.",
      ],
    },
  ],
  checklistHeading: "Klaviyo sending domain checklist",
  checklist: [
    "Check your role is Owner, Admin, Manager or Campaign Coordinator.",
    "Choose the send type: marketing, transactional or service.",
    "Pick an unused subdomain such as send and do not create it in DNS.",
    "Choose dynamic routing unless your DNS host cannot add NS records.",
    "Publish the NS or CNAME records and the TXT verification record on the root domain.",
    "Decide whether to let Klaviyo add DMARC or keep your existing record.",
    "Wait for verification, then click Activate.",
    "Send a test to Gmail and read the DKIM and DMARC results.",
    "Review DMARC reports before tightening the policy.",
  ],
  faqs: [
    { q: "Should I choose dynamic or static routing?", a: "Klaviyo recommends dynamic routing for sending performance, and it uses four NS records. Choose static only if your DNS provider does not support NS records." },
    { q: "Does Klaviyo need access to my root domain's DNS?", a: "You add the TXT verification record and the NS or CNAME records to the root domain's zone, but the sending subdomain itself is not created by you, because the records redirect it." },
    { q: "Why does my email still show via klaviyomail.com?", a: "Accounts begin on Klaviyo's shared domain. The label goes once you verify and activate a branded sending domain for that send type." },
    { q: "Do I need one domain for every kind of email?", a: "Klaviyo allows one active domain per send type, so marketing, transactional and service mail can each have their own. Separating them keeps a marketing complaint from hurting order emails." },
  ],
  sources: [
    { label: "Klaviyo Help Center, branded sending domain setup", url: "https://help.klaviyo.com/hc/en-us/articles/115000357752" },
    { label: "Australian Cyber Security Centre, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 6376, DKIM signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/setup", "/email-security/senders/mailchimp-spf-dkim-dmarc", "/scan"],
  updated: "2026-12-01",
};

export default entry;
