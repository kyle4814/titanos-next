import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "zendesk-support-email-authentication",
  "label": "Zendesk",
  "title": "Zendesk Support Email Authentication: SPF, DKIM, DMARC",
  "metaDescription": "When Zendesk replies to customers from support@yourbusiness.com.au, receivers check SPF, DKIM and DMARC. Here is what to publish and how to confirm it works.",
  "h1": "Zendesk support replies sent as your domain",
  "intro": [
    "A help desk sends mail on your behalf all day. When a Zendesk agent replies from support@yourbusiness.com.au, the message actually leaves Zendesk's servers, and the customer's mail provider needs a reason to believe it.",
    "Support mail is also the most likely to be impersonated, because customers expect to receive it and act on it. Authenticating this stream protects both deliverability and your customers."
  ],
  "sections": [
    {
      "h2": "Two ways to set up the support address",
      "body": [
        "You can forward your own mailbox into Zendesk, so customers write to your address and tickets are created, and you can send replies as that address. Receiving and sending are separate paths and each needs its own attention.",
        "Forwarding in is mostly a mailbox setting. Sending out as your domain is the part that needs DNS, since Zendesk's servers are third parties from the point of view of everyone checking your records.",
        "If tickets arrive but replies never seem to reach customers, suspect the sending side first. Ask a customer, or a spare personal mailbox, to confirm that a reply landed in the inbox and not in junk, then compare the headers with a message sent from your normal mailbox."
      ]
    },
    {
      "h2": "What Zendesk expects you to publish",
      "body": [
        "Zendesk's own help centre describes SPF and DKIM for support addresses, and the values shown for your account are the ones to follow. Expect an SPF include for its mail servers and DKIM entries that you create after the sender address is added.",
        "If you cannot see a value, contact Zendesk or your administrator. We do not list the record names here because they are issued for your account, and an invented record is worse than a missing one."
      ],
      "table": {
        "caption": "Support mail checks and their owners",
        "head": [
          "Check",
          "Owner",
          "Failure looks like"
        ],
        "rows": [
          [
            "SPF",
            "You, in DNS",
            "Reply marked as unverified sender"
          ],
          [
            "DKIM",
            "You, from Zendesk's values",
            "Signature missing or not aligned"
          ],
          [
            "DMARC",
            "You, one record per domain",
            "Replies quarantined"
          ]
        ]
      }
    },
    {
      "h2": "Interaction with your main mail",
      "body": [
        "Your mailbox provider already has SPF, DKIM and DMARC. Zendesk adds a second sender, so the SPF record must list both, in a single record. The [multiple SPF records error](/email-security/errors/multiple-spf-records-permerror) is a common cause of silent failures at this stage.",
        "Keep DMARC at monitoring until the reports show Zendesk passing. Many businesses discover the help desk only after DMARC reports reveal an unfamiliar source."
      ]
    },
    {
      "h2": "Planning for more than one support address",
      "body": [
        "Many businesses run sales@, accounts@ and support@ through the same help desk. Each address that sends replies needs checking, and addresses on different domains each need their own records.",
        "Write down which agents may send as which address. A short list stops a new staff member from replying as the accounts address and sending mail that your records do not cover. It also makes DMARC reports easier to read, because every source has an owner you can name.",
        "One more habit helps. Whenever a new agent or department joins the help desk, repeat a single test reply to a Gmail address and read the headers. It takes two minutes and catches a broken record the same day, not weeks later."
      ]
    },
    {
      "h2": "Customer-facing risk",
      "body": [
        "An attacker who can spoof your support address can ask customers for payment details or remote access. The Australian Cyber Security Centre and Scamwatch both describe scams that use impersonated business email.",
        "A DMARC policy that rejects unauthenticated mail makes that trick harder. It is only safe to enable once your help desk is signing correctly."
      ]
    }
  ],
  "checklistHeading": "Zendesk authentication steps",
  "checklist": [
    "List every support address that sends from Zendesk.",
    "Add each as a sending address inside Zendesk.",
    "Read the SPF and DKIM instructions shown for it.",
    "Copy the values from the dashboard into DNS.",
    "Merge SPF additions into your existing single record.",
    "Ask Zendesk to re-check the domain.",
    "Send a reply from a test ticket to Gmail.",
    "Check the headers for dkim and dmarc passes.",
    "Publish DMARC at monitoring level.",
    "Raise the policy only after clean reports."
  ],
  "faqs": [
    {
      "q": "Do I need to authenticate if I only receive tickets?",
      "a": "No, authentication applies to mail you send. Replies are sending, so it matters as soon as agents answer."
    },
    {
      "q": "Can I use the Zendesk default address instead?",
      "a": "Yes, and it sidesteps DNS work, but customers see the vendor address rather than yours."
    },
    {
      "q": "Why did my replies start going to junk?",
      "a": "Often SPF or DKIM is missing for the help desk, or DMARC became stricter. Check the headers on a reply."
    },
    {
      "q": "Is this a legal compliance step?",
      "a": "It is a technical control. Privacy and consent duties are separate, and this is general information, not legal advice."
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
      "label": "Scamwatch, protect your small business from invoice email scams",
      "url": "https://www.scamwatch.gov.au/about-us/news-and-alerts/protect-your-small-business-from-invoice-email-scams"
    }
  ],
  "related": [
    "/email-security/errors/multiple-spf-records-permerror",
    "/tools/spf-builder",
    "/email-security/setup",
    "/free-audit"
  ],
  "updated": "2026-12-01"
};

export default entry;
