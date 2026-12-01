import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "constant-contact-domain-authentication",
  "label": "Constant Contact",
  "title": "Constant Contact Domain Authentication for Your Business",
  "metaDescription": "Authenticate your domain in Constant Contact so campaigns pass DKIM and DMARC as you, with a plain guide to the DNS steps and the mistakes that cause failures.",
  "h1": "Constant Contact and your domain: getting authentication right",
  "intro": [
    "Constant Contact lets you send from an address on your own domain, such as hello@yourbusiness.com.au. Once you do, mail servers expect the message to prove it belongs there, and that proof is a set of DNS records published by you.",
    "The exact records are created inside your Constant Contact account. This guide tells you what they accomplish and how to avoid the errors we see most, and it deliberately avoids quoting values that differ from account to account."
  ],
  "sections": [
    {
      "h2": "Why shared sending is not enough",
      "body": [
        "By default a campaign may go out through Constant Contact's infrastructure with its own identity. That works for delivery, but the message does not carry a signature from your domain, so a strict DMARC policy on your domain would treat it as a stranger.",
        "Authenticating the domain changes that. Constant Contact signs outgoing mail using a key whose public half you publish, and the receiving server can then verify the signature against your own DNS."
      ]
    },
    {
      "h2": "The setup, in the order that works",
      "body": [
        "Start in the account settings area where sending domains are managed and add the domain. The platform then shows the DNS entries for DKIM, commonly CNAME records that point to keys the vendor hosts. Publish them exactly as shown.",
        "Then return to the account and ask it to check the domain. If the check fails, the cause is almost always a typed value, a doubled domain name in the host field, or a DNS change that has not yet spread. Waiting a few hours is a legitimate fix."
      ],
      "bullets": [
        "Copy values with the copy button, not by retyping.",
        "Leave DKIM CNAME records unproxied if you use a DNS service that proxies traffic.",
        "Do not delete the records later, since signing stops when they go."
      ]
    },
    {
      "h2": "SPF and DMARC around it",
      "body": [
        "The domain's SPF record belongs to your mailbox provider first. Add a Constant Contact entry only if the dashboard tells you to, and keep everything on one line, as RFC 7208 allows a single SPF record per name.",
        "DMARC is a separate record at _dmarc. Start with monitoring only and an address that receives reports, then read what the reports say about every service using your name. Our [DMARC generator](/tools/dmarc-generator) writes the record for you."
      ]
    },
    {
      "h2": "Questions for whoever manages your DNS",
      "body": [
        "Ask who last edited the domain's records and whether any old email tools still publish entries there. Leftover records from a retired newsletter service are common, and they can push an SPF record past its lookup limit without anyone noticing.",
        "Also ask whether the domain is renewed and locked. Authentication records are only useful while you control the domain, and a lapsed registration hands your sending identity to whoever buys it next. A calendar reminder for renewal costs nothing."
      ]
    },
    {
      "h2": "Signs it is not working",
      "body": [
        "The common symptoms are campaigns marked as sent on behalf of another address, a Gmail warning about the sender, or DMARC reports showing Constant Contact traffic failing alignment. Each points at the DKIM records, so recheck those before anything else.",
        "A different cause is a From address on a free webmail domain. You cannot authenticate someone else's domain, and those providers enforce DMARC on their own addresses, so move to an address on a domain you own."
      ]
    }
  ],
  "checklistHeading": "Constant Contact set-up steps",
  "checklist": [
    "Decide which address on your own domain will be the From address.",
    "Check you can edit DNS, or ask your IT provider to.",
    "Add the domain in Constant Contact's account settings.",
    "Copy the DKIM records the dashboard shows.",
    "Publish them and avoid adding your domain a second time to the host field.",
    "Run the domain check in the account after DNS settles.",
    "Confirm you still have exactly one SPF record.",
    "Publish a monitoring-only DMARC record.",
    "Send yourself a test and open the full headers.",
    "Look at DMARC reports for a few weeks before enforcing."
  ],
  "faqs": [
    {
      "q": "Are the Constant Contact records the same for every customer?",
      "a": "No. The values are generated for your account and domain, so take them from your dashboard rather than from a guide."
    },
    {
      "q": "Why does the domain check say it failed?",
      "a": "Usually a mistyped value, a doubled domain in the host name, or DNS that has not spread yet. Fix the first two and wait for the third."
    },
    {
      "q": "Can I use a Gmail address as the sender?",
      "a": "You can, but it cannot be authenticated by you, and Gmail applies its own DMARC policy, so deliverability suffers."
    },
    {
      "q": "Is DMARC required before I authenticate?",
      "a": "No, but publishing it is the way you will see if authentication works for every sender. It is worth doing straight after."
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
    "/tools/dmarc-generator",
    "/email-security/senders/mailchimp-spf-dkim-dmarc",
    "/email-security/setup",
    "/scan"
  ],
  "updated": "2026-12-01"
};

export default entry;
