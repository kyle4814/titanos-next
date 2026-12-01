import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "zoho-mail-spf-dkim-dmarc",
  label: "Zoho Mail",
  title: "Zoho Mail SPF, DKIM and DMARC Setup for Your Domain",
  metaDescription: "Set up SPF, DKIM and DMARC for a domain on Zoho Mail: the SPF include, a DKIM selector in the Admin Console, why MX differs by data centre, and how to test it.",
  h1: "Zoho Mail: SPF, DKIM and DMARC for your own domain",
  intro: [
    "If your business mailboxes live on Zoho Mail, you publish three things in your domain's DNS: one SPF record that includes zohomail.com, one DKIM key that you generate inside the Zoho Admin Console, and one DMARC record of your own. Zoho does not publish DMARC for you, and it does not turn DKIM on until you verify the key.",
    "Zoho hosts accounts in separate data centres, and Australian customers are often asked which one they are on. This page separates what changes by data centre from what does not, using Zoho's own help pages, so you are not guessing a hostname.",
  ],
  sections: [
    {
      h2: "What changes by data centre and what does not",
      body: [
        "Zoho's MX page says the top-level domain of the MX hostname varies with the data centre where your data is hosted. The generic example it gives is mx.zoho.com at priority 10, mx2.zoho.com at 20 and mx3.zoho.com at 50, and it tells you to take the exact values for your domain from the Tools and Configurations section of the Admin Console. We have not found Zoho documentation that lists Australian MX hostnames, so copy yours from the console rather than from a blog post.",
        "The SPF page is different. Zoho gives a single include, zohomail.com, and does not list a separate include for each data centre. If you use several Zoho services, the same page shows include:one.zoho.com instead. So a record copied from a guide written for a US or European account is not automatically wrong for an Australian one, but your MX records are the part to take from your own console.",
      ],
    },
    {
      h2: "The SPF record",
      body: [
        "Zoho's example for a business that sends only through Zoho is v=spf1 include:zohomail.com -all. If other systems also send as your domain, such as a shop platform or an invoicing tool, Zoho shows the softer ending ~all and tells you to merge entries into one record, for example combining include:abc.com and include:zohomail.com.",
        "A domain must carry only one SPF record. Zoho warns that several TXT records starting with v=spf1 can cause SPF failures and spam placement. Publish the record at the DNS host your nameservers actually point to; a record placed at a registrar that is no longer the active DNS host is never read. Each include counts towards the limit of 10 DNS lookups, covered in [the SPF lookup limit guide](/email-security/errors/spf-too-many-dns-lookups).",
      ],
    },
    {
      h2: "The DKIM key, step by step",
      body: [
        "In the Admin Console open Domains, choose your domain, then Email Configuration and DKIM, and click Add. You choose a selector name and a key length of 1024 or 2048 bits. Zoho then shows a value to publish as a TXT record at selector._domainkey.yourdomain.com.au, for example zoho._domainkey if you chose zoho as the selector.",
        "Some DNS hosts, including GoDaddy, Wix, Squarespace and Namecheap, add your domain to the end for you, so you enter only the selector._domainkey part. Zoho says to copy the entire key it displays as the TXT value, so do not trim it. Back in the console, click Verify next to the selector; once verified you can switch DKIM on straight away or later.",
      ],
      bullets: [
        "The default selector applies to every user on the domain.",
        "You can give extra selectors to particular users from the User List, which suits separate offices or teams.",
        "DKIM applies only to mail generated in Zoho and delivered directly to outside servers. Zoho says it is not supported for domains that use Email Routing or Outbound Gateways.",
        "Allow up to 12 to 24 hours for a long TTL to expire before assuming a record is wrong.",
      ],
    },
    {
      h2: "DMARC on top",
      body: [
        "Zoho's pages cover SPF and DKIM; the DMARC record is yours to add at _dmarc on your domain. Start at p=none with a reporting address so you learn which services send as you, then tighten once the reports are clean. DMARC passes when either SPF or DKIM both passes and aligns with the visible From domain, as RFC 7489 section 4.2 sets out. Because Zoho signs with your own domain, DKIM is the more dependable route, since SPF breaks when a message is forwarded.",
        "The Australian Cyber Security Centre's guidance on combating fake emails recommends DMARC together with SPF and DKIM, and starting in monitoring mode. Our [DMARC generator](/tools/dmarc-generator) writes the record for you.",
      ],
    },
    {
      h2: "Checking that Zoho mail passes",
      body: [
        "Send a message from a Zoho mailbox to a Gmail address, open it, choose Show original and read the three results. You want spf=pass, dkim=pass with d= set to your own domain, and dmarc=pass. If dkim=pass names a Zoho domain instead of yours, DKIM is not yet enabled for your domain. Zoho also offers a DKIM checker and an SPF verify button in the console, which catch typos before a receiving server does.",
      ],
    },
  ],
  checklistHeading: "Zoho Mail authentication checklist",
  checklist: [
    "Confirm which DNS host your nameservers point to and that you can edit it.",
    "Copy your MX values from Tools and Configurations in the Admin Console, not from a guide.",
    "List every other system that sends as your domain before you edit SPF.",
    "Publish one SPF record that merges include:zohomail.com with those other senders.",
    "Verify the SPF record from Email Configuration in the console.",
    "Add a DKIM selector, choose 2048 bits unless your DNS host rejects it, and copy the whole key.",
    "Publish the TXT record at selector._domainkey and verify it in the console.",
    "Switch DKIM on and check Zoho's DKIM checker shows a valid record.",
    "Publish a DMARC record at p=none with a reporting address.",
    "Send a test to Gmail and read spf, dkim and dmarc in Show original.",
  ],
  faqs: [
    { q: "Is there a different SPF include for the Australian Zoho data centre?", a: "Zoho's SPF help page gives one include, zohomail.com, and does not list one per data centre. Your MX hostnames do vary by data centre, so read those from your Admin Console." },
    { q: "Should I choose a 1024 or 2048 bit DKIM key?", a: "Zoho offers both. A 2048 bit key is stronger, but some DNS hosts struggle with its length, so if the record will not save, check the whole value pasted and ask your host before falling back to 1024." },
    { q: "Does DKIM work if I route mail through a gateway?", a: "Zoho states DKIM is not supported for domains using Email Routing or Outbound Gateways, so signing would have to come from the gateway instead." },
    { q: "Do I still need DMARC if SPF and DKIM pass?", a: "Yes. SPF and DKIM prove a message passed a check, but DMARC tells receivers what to do when it does not and sends you reports. Gmail and Yahoo also expect it from bulk senders." },
  ],
  sources: [
    { label: "Zoho Mail, SPF configuration", url: "https://www.zoho.com/mail/help/adminconsole/spf-configuration.html" },
    { label: "Zoho Mail, DKIM configuration", url: "https://www.zoho.com/mail/help/adminconsole/dkim-configuration.html" },
    { label: "Zoho Mail, configure email delivery and MX records", url: "https://www.zoho.com/mail/help/adminconsole/configure-email-delivery.html" },
    { label: "Australian Cyber Security Centre, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/email-security/senders/mailchimp-spf-dkim-dmarc", "/scan"],
  updated: "2026-12-01",
};

export default entry;
