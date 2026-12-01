import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "mailchimp-spf-dkim-dmarc",
  label: "Mailchimp",
  title: "Mailchimp Domain Authentication: DKIM, SPF and DMARC",
  metaDescription: "How to authenticate your domain in Mailchimp with the two CNAME records and one TXT record it gives you, and how that fits your SPF and DMARC records.",
  h1: "Authenticating Mailchimp with your domain: DKIM, SPF and DMARC",
  intro: [
    "To send Mailchimp campaigns as you@yourbusiness.com.au without them landing in spam, you authenticate your domain inside Mailchimp. For a manual setup Mailchimp's own documentation says you add two CNAME records and one TXT record to your domain's DNS, and the exact names and values come from your account, so you copy them rather than typing them from a guide.",
    "This page explains what those records do, how they sit alongside the SPF and DMARC records you already publish, and the mistakes that leave a campaign sending from a Mailchimp address instead of your own. The steps follow Mailchimp's help centre; check that page if the screens change.",
  ],
  sections: [
    {
      h2: "Why a newsletter tool needs authenticating",
      body: [
        "When Mailchimp sends a campaign for you, the message is delivered by Mailchimp's servers, not yours. A receiving server asks whether those servers are allowed to send as your domain. Without authentication, the honest answer is no, which is exactly what a spoofer would look like, so the mail scores badly.",
        "Since 1 February 2024 Google has also required authentication for everyone who sends to Gmail addresses, and for senders above 5,000 messages a day to Gmail it requires SPF, DKIM and a published DMARC record. Mailchimp's help page repeats that requirement. A small list sits below the bulk threshold but still benefits, because unauthenticated mail is the first thing a filter distrusts.",
      ],
    },
    {
      h2: "The records Mailchimp asks for",
      body: [
        "In your account you verify the domain first, which proves you control it. Mailchimp then shows a guided screen with the records to publish, or can set them up automatically through a connection to your DNS provider. The manual route gives you three records.",
      ],
      table: {
        caption: "What the Mailchimp domain authentication records do",
        head: ["Record", "Type", "Purpose"],
        rows: [
          ["Two DKIM records", "CNAME", "Point to Mailchimp's signing keys so campaigns carry a DKIM signature for your domain"],
          ["Verification record", "TXT", "Proves you control the domain, shown in your Mailchimp account"],
          ["Your SPF record", "TXT, already published", "Lists your mailbox provider; the manual setup Mailchimp describes does not ask you to edit it"],
        ],
      },
    },
    {
      h2: "How this fits SPF and DMARC",
      body: [
        "The DKIM signature is what makes the campaign pass DMARC in your name, because it is signed with your domain. Mailchimp's manual setup does not ask you to add it to your SPF record, and an include you do not need spends one of the 10 allowed lookups. If your account screen does show an SPF record to add, follow it. See [our guide to the SPF lookup limit](/email-security/errors/spf-too-many-dns-lookups) for why that matters.",
        "Publish a DMARC record at _dmarc on your domain, starting at p=none with a reporting address so you can see every service that sends as you. Our [DMARC generator](/tools/dmarc-generator) builds the record. Do not move to quarantine or reject until the reports show your Mailchimp campaigns passing DKIM alignment.",
      ],
    },
    {
      h2: "Common mistakes",
      body: [
        "The most common is pasting the full hostname into a DNS screen that already appends your domain, which creates a record named something like name.yourbusiness.com.au.yourbusiness.com.au that never resolves. Many registrar panels want only the host part. Mailchimp's instructions show the name and value separately for that reason.",
        "Another is putting the CNAME behind a proxy, such as Cloudflare's orange cloud, which hides the target. Keep DKIM records in DNS only mode. A third is authenticating a domain but leaving the From address on a free Gmail or Yahoo address, which cannot be authenticated by you at all.",
      ],
    },
    {
      h2: "Check that it worked",
      body: [
        "Mailchimp reports whether authentication succeeded, and DNS changes can take a few hours to propagate. After it shows as authenticated, send a test campaign to a Gmail address, open the message, choose Show original, and look for dkim=pass with your own domain and dmarc=pass. If the DKIM result names a domain other than yours, the campaign is not yet signed as you, so recheck the records.",
      ],
    },
  ],
  checklistHeading: "Authenticate Mailchimp in 30 minutes",
  checklist: [
    "Confirm you can edit DNS for your domain, or who at your registrar or IT provider can.",
    "Verify the domain in Mailchimp's account settings.",
    "Open the domain authentication screen and choose automatic setup or the manual records.",
    "For manual setup, copy each record name and value exactly as Mailchimp shows them.",
    "Enter only the host part if your DNS screen appends the domain itself.",
    "Keep the DKIM CNAME records unproxied.",
    "Wait for Mailchimp to report the domain as authenticated.",
    "Check that you already publish one SPF record and one DMARC record at p=none with a reporting address.",
    "Send a test campaign to Gmail and read dkim and dmarc results in Show original.",
    "Review DMARC reports for two to four weeks before tightening your policy.",
  ],
  faqs: [
    { q: "Do I need to add Mailchimp to my SPF record?", a: "Usually not for DMARC, because the DKIM signature on your domain is what passes alignment. Mailchimp's manual setup does not ask you to change your SPF record. Adding an include you do not need costs one of your 10 SPF lookups." },
    { q: "Can I send Mailchimp campaigns from a Gmail address?", a: "You can, but you cannot authenticate a domain you do not control, and Gmail enforces DMARC on its own addresses, so campaigns from a free address are likely to be filtered. Use an address on your own domain." },
    { q: "How long does Mailchimp authentication take?", a: "The records are added in minutes, but DNS changes can take several hours to be visible everywhere. If Mailchimp does not confirm after a day, check the record names for a doubled domain and for proxy settings." },
    { q: "Does authenticating Mailchimp satisfy the Spam Act?", a: "No. Authentication proves who sent a message. The Spam Act 2003 separately requires consent, sender identification and a working unsubscribe link in commercial messages." },
  ],
  sources: [
    { label: "Mailchimp, set up email domain authentication", url: "https://mailchimp.com/help/set-up-email-domain-authentication/" },
    { label: "Google, email sender guidelines", url: "https://support.google.com/a/answer/81126" },
    { label: "RFC 6376, DomainKeys Identified Mail (DKIM) signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/scan"],
  updated: "2026-12-01",
};

export default entry;
