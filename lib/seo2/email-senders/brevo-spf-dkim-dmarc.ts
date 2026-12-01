import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "brevo-spf-dkim-dmarc",
  "label": "Brevo",
  "title": "Brevo SPF, DKIM and DMARC Setup for Your Domain",
  "metaDescription": "How to authenticate your domain in Brevo (formerly Sendinblue), which DNS records to copy from the dashboard, and how to check DMARC alignment afterwards.",
  "h1": "Brevo: SPF, DKIM and DMARC for the domain you send from",
  "intro": [
    "Brevo, previously known as Sendinblue, sends marketing and transactional email for many small businesses. When it sends as your domain, receivers check DNS for permission, and Brevo shows the records you need after you add the domain.",
    "We do not reproduce record values here, since they are produced per account and the platform has changed its set of records over time. What follows is the reasoning, the order of work and a way to prove the result."
  ],
  "sections": [
    {
      "h2": "Domain ownership first, then signing",
      "body": [
        "Brevo usually asks you to prove you own the domain with a record it generates, then offers DKIM records so mail can be signed as you. These are two jobs. The first proves control, the second makes your messages verifiable.",
        "Only the second affects whether a message passes DMARC. If you complete ownership proof and stop there, campaigns go out but the identity on the message still points at the platform."
      ]
    },
    {
      "h2": "Sorting out SPF",
      "body": [
        "SPF names the servers allowed to send for your domain. With Brevo, whether you need to edit it depends on what the dashboard shows. Where an include is requested, add it to your single existing SPF record rather than publishing a second.",
        "Count the lookups afterwards. Our [SPF builder](/tools/spf-builder) flags a record that has gone past the 10 lookup ceiling in RFC 7208, which turns a working record into an error at the receiving end."
      ],
      "table": {
        "caption": "Brevo checks and where to read the answer",
        "head": [
          "Check",
          "Pass means",
          "Where to look"
        ],
        "rows": [
          [
            "Ownership",
            "Dashboard shows domain verified",
            "Brevo domain settings"
          ],
          [
            "DKIM",
            "Header reads dkim=pass for your domain",
            "Message source in Gmail"
          ],
          [
            "DMARC",
            "Header reads dmarc=pass",
            "Message source in Gmail"
          ]
        ]
      }
    },
    {
      "h2": "Writing the DMARC record",
      "body": [
        "DMARC is yours to publish, because it states how receivers should treat mail that fails. A first record with p=none and an rua address gives you data without changing delivery.",
        "When reports show Brevo traffic passing consistently, you can raise the policy. If they show it failing, fix the DKIM records before tightening anything, or your own campaigns will be the first casualty."
      ]
    },
    {
      "h2": "When something changes later",
      "body": [
        "Authentication is not a one-off job. Moving DNS to a new host, changing registrar or switching website platform can wipe records that were added by hand. After any such move, send a test message through Brevo and check the headers again.",
        "The same applies when staff leave. If a former employee created the Brevo account, make sure the login belongs to the business, because losing access to the dashboard means losing the ability to read the records you need to maintain.",
        "A short written runbook is worth the ten minutes. Note the domain, the date it was authenticated, the DMARC address that receives reports and the person who reads them. Reports that go to an unread inbox protect nobody."
      ]
    },
    {
      "h2": "Transactional mail is different",
      "body": [
        "If Brevo also sends your order confirmations or password resets, those messages matter more than a newsletter. They should go out from a subdomain or address you have tested, and you should repeat the header check on a transactional message, not only on a campaign.",
        "The Australian Cyber Security Centre recommends publishing SPF, DKIM and DMARC for any domain used in email, which includes every service sending under your name."
      ]
    }
  ],
  "checklistHeading": "Brevo domain checklist",
  "checklist": [
    "Open Brevo's domain settings and add your sending domain.",
    "Copy the ownership record from the dashboard.",
    "Copy the DKIM records from the same screen.",
    "Publish all records, host part only where your DNS requires it.",
    "Confirm the dashboard marks the domain as authenticated.",
    "Edit your one SPF record only if instructed.",
    "Publish DMARC with p=none and a reporting address.",
    "Send a campaign and a transactional test to Gmail.",
    "Read the original message for dkim and dmarc results.",
    "Review reports for several weeks before enforcement."
  ],
  "faqs": [
    {
      "q": "Is Brevo the same as Sendinblue?",
      "a": "Sendinblue renamed itself Brevo. Older guides use the previous name, so check that any record names you see match your own dashboard."
    },
    {
      "q": "What if I cannot find the record values?",
      "a": "Open the domain settings in your Brevo account, or contact its support. Do not guess values, because a wrong DKIM record fails without a visible error."
    },
    {
      "q": "Do I need a separate subdomain?",
      "a": "It is optional. A subdomain keeps marketing reputation apart from your main business mail, which some owners prefer."
    },
    {
      "q": "Does authentication stop spam complaints?",
      "a": "No. It proves identity. Complaints depend on consent and content, which the Spam Act 2003 regulates."
    }
  ],
  "sources": [
    {
      "label": "RFC 7208, Sender Policy Framework (SPF)",
      "url": "https://www.rfc-editor.org/rfc/rfc7208"
    },
    {
      "label": "RFC 6376, DomainKeys Identified Mail (DKIM) signatures",
      "url": "https://www.rfc-editor.org/rfc/rfc6376"
    },
    {
      "label": "RFC 7489, DMARC",
      "url": "https://www.rfc-editor.org/rfc/rfc7489"
    },
    {
      "label": "Australian Cyber Security Centre, how to combat fake emails",
      "url": "https://www.cyber.gov.au/publication/how-to-combat-fake-emails"
    },
    {
      "label": "ACMA, avoid sending spam",
      "url": "https://www.acma.gov.au/avoid-sending-spam"
    }
  ],
  "related": [
    "/tools/spf-builder",
    "/tools/dmarc-generator",
    "/email-security/errors/spf-too-many-dns-lookups",
    "/free-audit"
  ],
  "updated": "2026-12-01"
};

export default entry;
