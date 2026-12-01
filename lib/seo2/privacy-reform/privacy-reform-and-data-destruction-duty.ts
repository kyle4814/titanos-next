import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "privacy-reform-and-data-destruction-duty",
  "label": "Privacy reform and the data destruction duty",
  "title": "Privacy Reform and the Data Destruction Duty (APP 11.2)",
  "metaDescription": "APP 11.2 requires reasonable steps to destroy or de-identify personal information you no longer need. See when it applies and how to keep a defensible schedule.",
  "h1": "Privacy reform and the data destruction duty: retention and destruction in practice",
  "intro": [
    "APP 11.2 requires an entity to take reasonable steps to destroy or de-identify personal information once it no longer needs it for any permitted purpose, unless the law requires it to keep the information. Status: commenced, checked against the Privacy Act 1988 compilation current on 1 December 2026.",
    "The 2024 reform did not add a fixed retention period. What changed is APP 11.3, which says reasonable steps include technical and organisational measures. General information, not legal advice."
  ],
  "sections": [
    {
      "h2": "The four conditions in APP 11.2 (commenced)",
      "body": [
        "The duty applies when all four of these are true: the entity holds the personal information, it no longer needs it for any purpose it may use or disclose it for under the APPs, the information is not in a Commonwealth record, and no Australian law or court or tribunal order requires the entity to keep it.",
        "If those conditions are met, the entity must take reasonable steps to destroy the information or ensure it is de-identified. Destroying or de-identifying are alternatives, so pick the one that suits the data.",
        "A common gap is backup copies. A record deleted from a live system may still sit in a backup for months. Reasonable steps can include a backup rotation that ages old copies out, and a note of how long that takes."
      ]
    },
    {
      "h2": "Technical and organisational measures (commenced)",
      "body": [
        "APP 11.3 applies to both APP 11.1 and 11.2. For destruction, a technical measure might be a scheduled deletion job and a verified wipe process for retired devices. An organisational measure might be a written schedule, a named owner and a quarterly review. These are examples of the kind of step, not a checklist set by the Act.",
        "Reasonable is judged on the circumstances, so a sole trader with one laptop and a hospital group with many systems will not be expected to take identical steps. Write down why your steps suit the size and risk of your business, because that reasoning is the evidence of reasonableness."
      ]
    },
    {
      "h2": "Retention you may be required to keep (commenced, outside the Privacy Act)",
      "body": [
        "Other laws can require records to be kept, for instance tax and employment laws. This page does not list those periods, because they change by law and by record type. See the [customer records page](/questions/how-long-to-keep-customer-records-australia) and your adviser, then record the law that justifies each retention."
      ]
    },
    {
      "h2": "Why destruction matters for breaches (practice)",
      "body": [
        "Information you no longer hold cannot be exposed. Section 26WE ties an eligible data breach to information an entity holds, so a smaller store of old records can mean a smaller set of people to notify. That is a practical benefit, not a legal exemption."
      ],
      "table": {
        "caption": "Keep, destroy or de-identify",
        "head": [
          "Question",
          "If yes",
          "If no"
        ],
        "rows": [
          [
            "Still needed for a permitted purpose?",
            "Keep and protect",
            "Go to next question"
          ],
          [
            "Law or order requires keeping it?",
            "Keep for that period",
            "Destroy or de-identify"
          ],
          [
            "Held in a Commonwealth record?",
            "APP 11.2 does not apply",
            "Apply APP 11.2"
          ]
        ]
      }
    },
    {
      "h2": "Proving you did it",
      "body": [
        "A defensible position is a short schedule, a dated log of deletions and a note of any record kept because of a legal duty. Compare your approach with the [retention schedule template](/templates/data-retention-and-destruction-schedule-template).",
        "Treat destruction as a routine rather than a clean-up project. A quarterly slot in the calendar, with a short log entry each time, is easier to keep up than a once-a-decade purge, and it shows a pattern of compliance rather than a single effort."
      ]
    }
  ],
  "checklistHeading": "Destruction steps that hold up",
  "checklist": [
    "List every system and box where personal information sits.",
    "Set a retention period for each record type and name the reason.",
    "Note the law that requires keeping any record longer.",
    "Name one owner for the schedule.",
    "Schedule automated deletion where your software allows it.",
    "Wipe or destroy retired laptops, phones and drives, and keep the receipt.",
    "De-identify data you want to keep for analysis and test the result.",
    "Remove old copies from backups on the next backup cycle.",
    "Log each destruction run with date and scope.",
    "Review the schedule once a year and after any system change."
  ],
  "faqs": [
    {
      "q": "How long must I keep customer records?",
      "a": "The Privacy Act sets no fixed period. Other laws do for some records. See the linked question page."
    },
    {
      "q": "Is de-identifying enough?",
      "a": "APP 11.2 allows reasonable steps to destroy or de-identify. De-identifying must actually work, so test it."
    },
    {
      "q": "Does the duty cover paper?",
      "a": "APP 11.2 refers to personal information in general, not a format. Paper files count."
    },
    {
      "q": "What if I am a small business?",
      "a": "The APPs may not bind an exempt small business, subject to exceptions. Check section 6D."
    }
  ],
  "sources": [
    {
      "label": "Privacy Act 1988, APP 11 and section 26WE (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2004A03712/latest/text"
    },
    {
      "label": "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2024A00128/latest/text"
    },
    {
      "label": "OAIC: Australian Privacy Principles",
      "url": "https://www.oaic.gov.au/privacy/australian-privacy-principles"
    }
  ],
  "related": [
    "/questions/how-long-to-keep-customer-records-australia",
    "/templates/data-retention-and-destruction-schedule-template",
    "/questions/do-i-need-a-data-breach-register",
    "/free-audit"
  ],
  "updated": "2026-12-01",
  "published": "2026-12-01"
};

export default entry;
