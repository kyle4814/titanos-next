import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "salesforce-email-authentication",
  "label": "Salesforce",
  "title": "Salesforce Email Authentication: SPF, DKIM and DMARC",
  "metaDescription": "Make Salesforce emails pass SPF, DKIM and DMARC for your domain: why default sending fails alignment, the DKIM keys to create, and how to test the outcome.",
  "h1": "Salesforce email and your domain: getting SPF, DKIM and DMARC to align",
  "intro": [
    "Salesforce can send email on behalf of your staff, from Sales Cloud, Service Cloud and Marketing tools. If that mail uses your domain in the From line, you must configure authentication, or a strict DMARC policy will start rejecting your own CRM mail.",
    "This page is for administrators and IT providers. It outlines what to configure and why, and it refers you to Salesforce's setup screens for exact names, since orgs differ."
  ],
  "sections": [
    {
      "h2": "Why default sending fails alignment",
      "body": [
        "Out of the box, Salesforce may send through its shared servers with an envelope address of its own. SPF passes for that address, not for your domain, and there is no DKIM signature from you, so DMARC has nothing aligned to accept.",
        "The problem often appears the day a business moves its domain to an enforcing DMARC policy. Staff notice that CRM emails to customers bounce or vanish while ordinary mail is fine."
      ]
    },
    {
      "h2": "Creating your own DKIM key",
      "body": [
        "Salesforce lets an administrator create a DKIM key for a domain in its setup area. It then shows the records, typically CNAME entries, that you publish so the key can be found. Salesforce says to publish them as given, and then activate the key.",
        "Activation matters. A key that is published but not activated does not sign mail, which is why we suggest checking a real outgoing message and not only the setup screen."
      ],
      "bullets": [
        "Create the key for the exact domain used in the From address.",
        "Publish the records shown, then activate the key.",
        "Retest after any change to the org's email settings."
      ]
    },
    {
      "h2": "SPF and deliverability settings",
      "body": [
        "Salesforce documents an SPF include for its servers, and where it applies you add it to your existing record. As ever, there is one SPF record per name, and each include uses a lookup toward the cap of 10.",
        "Salesforce also has an email deliverability setting that controls whether the org can send externally at all. A sandbox copy often has it limited, so a test that fails there does not prove your production DNS is wrong."
      ],
      "table": {
        "caption": "Where each Salesforce email problem tends to sit",
        "head": [
          "Symptom",
          "Likely area",
          "First check"
        ],
        "rows": [
          [
            "DMARC fail on CRM mail",
            "No aligned DKIM",
            "Key created and activated"
          ],
          [
            "SPF permerror",
            "Two SPF records",
            "DNS TXT list for your domain"
          ],
          [
            "No external email",
            "Deliverability setting",
            "Org email settings"
          ]
        ]
      }
    },
    {
      "h2": "Which Salesforce mail is covered",
      "body": [
        "Salesforce sends several kinds of email: one-to-one messages from a user, automated alerts from flows and workflows, and bulk or marketing sends. They can use different From addresses and different sending paths, so test each type.",
        "Alerts from automation are the easiest to forget, because nobody sees them leave. A DMARC report is often the first sign that a forgotten workflow sends hundreds of messages as your domain. Fix the From address on the workflow or authenticate the domain it uses."
      ]
    },
    {
      "h2": "Testing and monitoring",
      "body": [
        "Send from a real user, such as a salesperson emailing a customer, to a Gmail account and view the original. Look for dkim=pass on your domain. Then watch DMARC aggregate reports, which show Salesforce as a source if it is sending as you.",
        "The Australian Cyber Security Centre advises publishing and enforcing these controls to make impersonation of your domain harder, and CRM systems are exactly the kind of sender that reports uncover."
      ]
    }
  ],
  "checklistHeading": "Salesforce set-up checklist",
  "checklist": [
    "Find every From domain used by Salesforce.",
    "Open the DKIM key area in Salesforce setup.",
    "Create a key for each From domain.",
    "Publish the records Salesforce shows.",
    "Activate the key once DNS is visible.",
    "Add Salesforce's SPF include if the documentation requires it.",
    "Check your single SPF record is under 10 lookups.",
    "Review the org's deliverability setting.",
    "Send a real user email to Gmail and read the headers.",
    "Monitor DMARC reports before enforcing."
  ],
  "faqs": [
    {
      "q": "Where do I get the DKIM records?",
      "a": "From the key you create in Salesforce setup. Copy them as shown rather than from a guide, as they are specific to your org and domain."
    },
    {
      "q": "Does sandbox testing prove production works?",
      "a": "Not fully. Sandboxes often have different email settings, so confirm with a message from production."
    },
    {
      "q": "Why does CRM mail fail while Outlook mail passes?",
      "a": "They are different senders. Outlook mail is signed by your mailbox provider, while Salesforce needs its own aligned DKIM."
    },
    {
      "q": "Is this advice about privacy law?",
      "a": "No. It is a technical guide. Privacy obligations sit separately, and this is general information, not legal advice."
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
    "/email-security/errors/dmarc-alignment-failure-spf-vs-dkim",
    "/email-security/errors/dmarc-p-none-to-quarantine-to-reject",
    "/tools/dmarc-generator",
    "/book"
  ],
  "updated": "2026-12-01"
};

export default entry;
