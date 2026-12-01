import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "postmark-dkim-and-return-path",
  "label": "Postmark",
  "title": "Postmark DKIM and Return-Path Setup for Your Domain",
  "metaDescription": "What Postmark's DKIM and custom Return-Path records do, why the Return-Path matters for DMARC alignment, and how to verify them for your own domain.",
  "h1": "Postmark: DKIM and the custom Return-Path, explained",
  "intro": [
    "Postmark is a service for transactional email, the receipts, password resets and notifications a website sends. It asks you to verify a sender signature or a whole domain, and for the domain route it gives you a DKIM record and a Return-Path record.",
    "The Return-Path is the less understood of the two. It decides which domain SPF is checked against, and so whether SPF can contribute to DMARC for you. We explain it plainly below and leave the exact names for you to copy from the dashboard."
  ],
  "sections": [
    {
      "h2": "Sender signature or domain",
      "body": [
        "A sender signature verifies one address by sending a confirmation link to it. That is quick, but it covers only that address, and it leaves the signing and bounce handling on Postmark's own domain.",
        "Verifying a domain covers every address on it and lets you sign mail with your own DKIM key and use your own bounce domain. For a business that wants DMARC at an enforcing policy, the domain route is the one to take."
      ]
    },
    {
      "h2": "Reading the Return-Path",
      "body": [
        "Every message carries an envelope sender, also called the Return-Path or bounce address, which receivers use for SPF. By default Postmark uses its own domain there, so SPF passes, but for Postmark's domain and not yours.",
        "A custom Return-Path is a CNAME from a name on your domain, created from the host shown in your dashboard, pointing to Postmark's bounce handling. The envelope sender then sits on your domain, which lets SPF align as well as DKIM."
      ],
      "table": {
        "caption": "Postmark records and the check they support",
        "head": [
          "Record",
          "Supports",
          "Who supplies the value"
        ],
        "rows": [
          [
            "DKIM TXT",
            "DKIM signature on your domain",
            "Postmark dashboard"
          ],
          [
            "Return-Path CNAME",
            "SPF alignment, bounce routing",
            "Postmark dashboard"
          ],
          [
            "DMARC TXT",
            "Policy for all senders",
            "You publish"
          ]
        ]
      }
    },
    {
      "h2": "Putting DMARC on top",
      "body": [
        "With DKIM aligned, DMARC already has what it needs, since either mechanism passing in alignment is enough. The Return-Path record gives a second route, which helps when a forwarding hop breaks the DKIM signature.",
        "Publish DMARC at a monitoring policy first. A forwarding or mailing list step can make an otherwise correct message fail, a pattern described in our [guide to DKIM and forwarding](/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists)."
      ]
    },
    {
      "h2": "Reading a Postmark header",
      "body": [
        "Open a delivered message and find the Authentication-Results line. A healthy transactional message shows an SPF result, a DKIM result and a DMARC result. Look at the domain named in each, since a pass for a vendor domain is not a pass for yours.",
        "If SPF names a Postmark domain but DKIM names yours, DMARC still passes through DKIM and the message is fine. If neither names your domain, the verification is incomplete, and the dashboard will usually show which record is outstanding.",
        "Keep an eye on bounce handling after the Return-Path change. Bounces now route through the record you published, so deleting it later, perhaps during a DNS clean-up, will quietly break bounce processing and can hurt sender reputation."
      ]
    },
    {
      "h2": "What breaks if it is skipped",
      "body": [
        "Without a verified domain, Postmark still delivers, but the signing identity is not yours, so a strict DMARC policy on your domain will quarantine or reject the mail. Transactional messages are the ones customers actually wait for, which makes those failures costly.",
        "The records are cheap to publish and cheap to test, so leaving them out saves nothing."
      ]
    }
  ],
  "checklistHeading": "Postmark verification steps",
  "checklist": [
    "Open the Postmark sender signatures area and add your domain.",
    "Copy the DKIM record name and value from the dashboard.",
    "Publish the DKIM TXT record in DNS.",
    "Copy the Return-Path CNAME shown for that domain.",
    "Publish it under the host name Postmark displays.",
    "Use the verify buttons for each record.",
    "Check your existing SPF record is still one line.",
    "Send a transactional test to Gmail.",
    "Read the header for dkim=pass and dmarc=pass.",
    "Add a monitoring DMARC record if none exists."
  ],
  "faqs": [
    {
      "q": "Is the Return-Path record required?",
      "a": "No, DKIM alone can satisfy DMARC. It is still worth publishing, because it gives SPF a path to align too."
    },
    {
      "q": "What are the exact record names?",
      "a": "They are shown for your domain in the Postmark dashboard. Copy them from there, because the DKIM selector is unique."
    },
    {
      "q": "Can I verify a single address instead?",
      "a": "Yes, but the signature will not be on your domain, which limits what DMARC can do for you."
    },
    {
      "q": "Does Postmark send marketing newsletters?",
      "a": "It is built for transactional mail. Marketing mail has separate consent duties under the Spam Act 2003."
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
    "/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists",
    "/email-security/errors/dmarc-alignment-failure-spf-vs-dkim",
    "/tools/dmarc-generator",
    "/scan"
  ],
  "updated": "2026-12-01"
};

export default entry;
