import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "mailerlite-domain-authentication",
  "label": "MailerLite",
  "title": "MailerLite Domain Authentication: DKIM, SPF, DMARC",
  "metaDescription": "Authenticate a sending domain in MailerLite, publish the DKIM and SPF records it gives you, and add DMARC so your newsletters are verified as your own.",
  "h1": "MailerLite: authenticating the domain your newsletters come from",
  "intro": [
    "MailerLite sends newsletters for small publishers and shops. To have those newsletters verified as coming from your domain, you authenticate that domain inside the account and publish the records it generates.",
    "This is a practical walk-through. It covers the order of work, the interaction with any SPF record you already have, and a simple way to test the result with a message you send yourself."
  ],
  "sections": [
    {
      "h2": "What the platform is asking you to prove",
      "body": [
        "The account wants evidence that you control the domain and permission to sign mail with it. Both are done with DNS entries, because DNS is the one place only you, or your IT provider, can write.",
        "Once DKIM is in place, each newsletter carries a signature that receivers check against a public key you published. That check is what lets a mailbox provider connect the message to your domain rather than to MailerLite's general sending pool."
      ]
    },
    {
      "h2": "Doing it without mistakes",
      "body": [
        "Add the domain in the authentication area of the account, then copy each record. Paste carefully, because a stray space or a missing character in a long key is the single most frequent fault.",
        "Some DNS hosts limit the length of one text string, so a long DKIM value may need splitting into quoted pieces. Our guide on [long DKIM keys](/email-security/errors/dkim-key-too-long-for-dns-txt) explains how, and many hosts do the split for you."
      ],
      "bullets": [
        "Do not edit the values the dashboard gives you.",
        "Keep a note of the date you published each record.",
        "Ask your IT provider to confirm there is no existing record with the same name."
      ]
    },
    {
      "h2": "SPF and DMARC alongside",
      "body": [
        "Your SPF record should list only senders you actually use. If MailerLite asks for an include, add it to the existing record; if it does not, leave SPF alone, since each unnecessary include uses a lookup out of the 10 allowed.",
        "Then publish DMARC, starting with monitoring. The reports tell you which systems send as you, and they often reveal a forgotten tool, such as an old invoicing platform, that has been quietly failing."
      ]
    },
    {
      "h2": "Keeping the setup healthy",
      "body": [
        "Treat the DNS entries as part of the business's records. Store a copy of what was published, the date, and who did it, in the place where you keep other account details. When a newsletter suddenly lands in spam six months later, that note saves an hour of searching.",
        "If you run more than one brand, authenticate each sending domain separately. A record for one domain does nothing for another, and a second brand on a free address will not benefit from your main domain's work.",
        "Reports are the other half of the habit. Once a month, glance at who is sending as your domain and whether each source passes. A new, unfamiliar source deserves a question, because it is either a tool someone adopted or someone pretending to be you."
      ]
    },
    {
      "h2": "How to test the outcome",
      "body": [
        "Send a real campaign to a Gmail account, open the message menu and view the original. You want to see dkim=pass naming your own domain, and dmarc=pass.",
        "If DKIM passes but names a MailerLite domain, the signature is not aligned with you, so the records are not yet taking effect. Recheck the host names and give DNS time to spread."
      ]
    }
  ],
  "checklistHeading": "MailerLite set-up list",
  "checklist": [
    "Identify the From address on your domain.",
    "Log in to DNS or arrange access with your provider.",
    "Add the domain in MailerLite's authentication settings.",
    "Copy every record exactly as displayed.",
    "Split long TXT values only if your DNS host requires it.",
    "Publish and wait for the account to confirm.",
    "Check you have one SPF record in total.",
    "Add a monitoring DMARC record.",
    "Test with a Gmail message and read the headers.",
    "Look at the first month of DMARC reports."
  ],
  "faqs": [
    {
      "q": "Do I need DKIM if I already have SPF?",
      "a": "Yes, for newsletters sent through a platform. SPF alone tends to match the platform's bounce domain, not yours, so DMARC alignment relies on DKIM."
    },
    {
      "q": "What does a failed verification mean?",
      "a": "The records are missing, mistyped or not yet visible. Compare them with the dashboard and wait before trying again."
    },
    {
      "q": "Can I use a free email address?",
      "a": "You can, but you cannot authenticate it, and mailbox providers apply their own strict policies to it."
    },
    {
      "q": "Is this legal advice?",
      "a": "No. It is general information. Spam Act duties on consent and unsubscribing apply separately."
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
    "/email-security/errors/dkim-key-too-long-for-dns-txt",
    "/email-security/setup",
    "/scan"
  ],
  "updated": "2026-12-01"
};

export default entry;
