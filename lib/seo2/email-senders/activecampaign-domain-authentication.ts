import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "activecampaign-domain-authentication",
  "label": "ActiveCampaign",
  "title": "ActiveCampaign Domain Authentication: SPF, DKIM, DMARC",
  "metaDescription": "What to publish in DNS when ActiveCampaign sends email as your own domain, how SPF, DKIM and DMARC fit together, and what goes wrong when a step is skipped.",
  "h1": "Sending ActiveCampaign email as your own domain",
  "intro": [
    "If ActiveCampaign sends your newsletters and automations from an address on your domain, receiving mail servers want proof that ActiveCampaign is allowed to do that. The proof lives in your DNS, and the specific record names and values are generated for your account, so they should be copied from the ActiveCampaign dashboard and never typed from memory or from a blog post, this one included.",
    "This page explains the three checks a receiver runs, which of them ActiveCampaign can complete for you, and how to confirm the result. Read it before you touch DNS, especially if another service already sends mail for the same domain."
  ],
  "sections": [
    {
      "h2": "What the receiving server checks",
      "body": [
        "Three separate tests happen on every message. SPF asks whether the sending server is listed by the domain in the envelope sender, DKIM asks whether a cryptographic signature in the headers verifies against a public key in DNS, and DMARC asks whether at least one of those two passes using a domain that matches the visible From address.",
        "The matching step is called alignment, and it is where hosted platforms usually trip. A message can pass SPF for the platform's own bounce domain and still fail DMARC, because that domain is not yours. A DKIM signature made with your own domain is the dependable way to align, which is why the platform asks you to add signing records."
      ]
    },
    {
      "h2": "The records ActiveCampaign will ask for",
      "body": [
        "Inside your account you enter the domain you want to send from, and the platform then displays the DNS entries to publish. Expect DKIM signing records, typically CNAME or TXT entries with a selector name, and possibly a tracking or return-path entry. Treat that list as authoritative for your account.",
        "If a value cannot be found on screen, do not guess it. Ask ActiveCampaign support, or have your IT provider read it from the dashboard. A record with one wrong character fails silently, and the message still sends, only with a weaker reputation."
      ],
      "table": {
        "caption": "What each ActiveCampaign-related record is for",
        "head": [
          "Check",
          "Where it lives",
          "What to do"
        ],
        "rows": [
          [
            "DKIM signing",
            "Records shown in your account",
            "Copy name and value exactly, publish in DNS"
          ],
          [
            "SPF",
            "One TXT record at your domain root",
            "Add the vendor's include only if the dashboard says so"
          ],
          [
            "DMARC",
            "TXT record at _dmarc",
            "Publish once for the whole domain, watch reports first"
          ]
        ]
      }
    },
    {
      "h2": "Keeping SPF to one record",
      "body": [
        "A domain may publish exactly one SPF record. If you already have one for your mailbox provider, merge any new include into it rather than adding a second line, because two SPF records cause a permanent error under RFC 7208. Our [SPF builder](/tools/spf-builder) shows the combined result.",
        "Each include counts toward a limit of 10 DNS lookups. Long chains of marketing tools are the usual reason a record breaks, so only add a vendor when the dashboard asks for it. [The lookup limit guide](/email-security/errors/spf-too-many-dns-lookups) covers how to count."
      ]
    },
    {
      "h2": "Handing the job to an IT provider",
      "body": [
        "If someone else manages your DNS, send them the three items they need: the domain name, the list of services that send as it, and the records displayed in your ActiveCampaign account. Ask them to reply with the date each change was made and a screenshot of the finished DNS entries, so there is a record of what changed.",
        "It also helps to ask whether any automation inside ActiveCampaign sends from a different address than your newsletters. Automations written years ago sometimes use an old From address, and that address needs the same treatment as the current one, or those messages will fail while campaigns pass."
      ]
    },
    {
      "h2": "What breaks if you skip it",
      "body": [
        "Unauthenticated campaigns still leave ActiveCampaign, but they reach inboxes less often and carry the platform's identity rather than yours in some mail clients. Large mailbox providers have published sender requirements that include authentication for bulk senders, so the risk grows as your list does.",
        "The other risk is to your own staff and customers. A domain with no DMARC policy is easier for a scammer to imitate, which is the problem the Australian Cyber Security Centre describes in its guidance on fake emails."
      ]
    }
  ],
  "checklistHeading": "ActiveCampaign authentication checklist",
  "checklist": [
    "Confirm who controls DNS for your domain and get access.",
    "List every service that already sends mail as this domain.",
    "Add the sending domain inside ActiveCampaign.",
    "Copy each record name and value from the dashboard without retyping.",
    "Paste only the host part if your DNS screen adds the domain for you.",
    "Merge any SPF change into your single existing record.",
    "Wait for the dashboard to show the domain as verified.",
    "Send a test and read the Authentication-Results header for dkim=pass.",
    "Publish DMARC at p=none with a report address.",
    "Review reports before moving to quarantine."
  ],
  "faqs": [
    {
      "q": "Do I have to authenticate my domain in ActiveCampaign?",
      "a": "It is strongly advisable. Without it, your messages are not signed as your domain, so DMARC alignment depends on luck and filters have little reason to trust you."
    },
    {
      "q": "Where do I find the exact record values?",
      "a": "In your ActiveCampaign account, on the screen where you add and verify the sending domain. The values are specific to your account, so copy them from there."
    },
    {
      "q": "Will changing SPF break my normal business email?",
      "a": "It can, if you replace the existing record instead of adding to it. Keep your mailbox provider's entry and add only what is missing."
    },
    {
      "q": "Does this cover consent rules for marketing email?",
      "a": "No. Authentication shows who sent a message. Consent, identification and unsubscribe duties come from the Spam Act 2003. This is general information, not legal advice."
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
    "/email-security/setup",
    "/free-audit"
  ],
  "updated": "2026-12-01"
};

export default entry;
