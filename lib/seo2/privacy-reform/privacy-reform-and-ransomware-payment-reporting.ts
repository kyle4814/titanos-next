import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "privacy-reform-and-ransomware-payment-reporting",
  "label": "Privacy reform and ransomware payment reporting",
  "title": "Ransomware Payment Reporting and the Privacy Act",
  "metaDescription": "Part 3 of the Cyber Security Act 2024 requires some businesses to report a ransomware payment within 72 hours. See who is covered and how it fits with privacy law.",
  "h1": "Ransomware payment reporting and the Privacy Act: two separate duties",
  "intro": [
    "Under Part 3 of the Cyber Security Act 2024, a business that is a reporting business entity and pays a ransomware demand must report the payment within 72 hours. Status: commenced. The Act provides that Part 3 starts on a proclaimed day or, failing that, by the day after six months from Royal Assent, so no later than 30 May 2025. Date checked: 1 December 2026.",
    "This is a different duty from the Privacy Act breach statement. General information, not legal advice."
  ],
  "sections": [
    {
      "h2": "Who is a reporting business entity (commenced)",
      "body": [
        "Section 26 of the Cyber Security Act says an entity is a reporting business entity if it carries on a business in Australia with annual turnover for the previous financial year above the threshold, is not a Commonwealth or State body and is not a responsible entity for a critical infrastructure asset. A responsible entity for a critical infrastructure asset covered by Part 2B of the Security of Critical Infrastructure Act 2018 is also covered.",
        "Section 6 of the Cyber Security (Ransomware Payment Reporting) Rules 2025 sets the turnover threshold at $3 million. The same figure appears in the Privacy Act small business test, but they are separate laws with separate tests."
      ]
    },
    {
      "h2": "What triggers the duty (commenced)",
      "body": [
        "Section 26 applies where a cyber security incident affects a reporting business entity, someone makes a demand to benefit from it, and the entity provides a payment or benefit directly related to the demand, or knows another entity did so on its behalf. Then section 27 requires a report within 72 hours of making the payment or becoming aware it was made. The civil penalty is 60 penalty units."
      ]
    },
    {
      "h2": "What the report contains (commenced)",
      "body": [
        "Section 27 lists the entity's details, the incident and its impact, the demand, the payment and communications with the extorting entity. Section 7 of the Rules adds required detail, such as ABN, when the incident occurred and when you became aware, the amount demanded and paid and the method, and a brief description of prepayment negotiations. Information is required to the extent you know or can find out by reasonable search or enquiry."
      ],
      "table": {
        "caption": "Ransomware report and Privacy Act statement compared",
        "head": [
          "Item",
          "Cyber Security Act 2024",
          "Privacy Act 1988"
        ],
        "rows": [
          [
            "Trigger",
            "Ransomware payment made",
            "Eligible data breach (s 26WE)"
          ],
          [
            "Time",
            "Within 72 hours (s 27)",
            "As soon as practicable (s 26WK)"
          ],
          [
            "Goes to",
            "Designated Commonwealth body",
            "Information Commissioner"
          ],
          [
            "Status",
            "Commenced",
            "Commenced"
          ]
        ]
      }
    },
    {
      "h2": "Protections and limits (commenced)",
      "body": [
        "Section 28 protects an entity from damages proceedings for acts done in good faith in complying. Section 29 says ransomware payment reports may only be used or disclosed for permitted purposes, and sections 30 and 32 deal with secondary use and admissibility. Read them in full, because exceptions apply."
      ]
    },
    {
      "h2": "The interaction with the Privacy Act (practice)",
      "body": [
        "The sections read for this page do not make one report stand in for the other. A ransomware incident can involve a payment report, an eligible data breach assessment and a statement to the Commissioner. See the [ransomware breach page](/data-breach/ransomware-attack-notifiable-data-breach) and keep each deadline in your response plan.",
        "Build the reporting step into your incident response plan before you need it. Under pressure, the people handling a ransom demand are unlikely to remember a 72 hour limit unless it is written on the first page of the plan."
      ]
    }
  ],
  "checklistHeading": "Steps for a ransomware plan",
  "checklist": [
    "Work out whether your turnover or critical infrastructure status makes you a reporting entity.",
    "Name who can approve any payment decision and who files a report.",
    "Start a clock log the moment a payment is made or you learn it was.",
    "Collect the demand, the amount, the method and the contact details early.",
    "Keep copies of communications with the extorting entity.",
    "Use the form and manner the designated body requires at the time.",
    "Run the eligible data breach assessment in parallel.",
    "Prepare a Privacy Act statement template for the Commissioner.",
    "Tell your insurer under your policy terms.",
    "Test the plan once a year with a tabletop exercise."
  ],
  "faqs": [
    {
      "q": "Does my small business have to report?",
      "a": "Only if it meets section 26 and the rules, which currently set a $3 million turnover threshold unless it is a critical infrastructure responsible entity."
    },
    {
      "q": "Does the report replace the OAIC statement?",
      "a": "Not on the sections read. They are separate duties with separate triggers."
    },
    {
      "q": "How long do I have?",
      "a": "72 hours from making the payment or becoming aware it was made, under section 27."
    },
    {
      "q": "Where do I check the current threshold?",
      "a": "On the Federal Register of Legislation, for the current Rules."
    }
  ],
  "sources": [
    {
      "label": "Cyber Security Act 2024, Part 3, sections 26 to 32 (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2024A00098/latest/text"
    },
    {
      "label": "Cyber Security (Ransomware Payment Reporting) Rules 2025 (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/F2025L00278/latest/text"
    },
    {
      "label": "Privacy Act 1988, sections 26WE, 26WK and 26WL (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2004A03712/latest/text"
    },
    {
      "label": "Australian Cyber Security Centre (cyber.gov.au)",
      "url": "https://www.cyber.gov.au/"
    }
  ],
  "related": [
    "/data-breach/ransomware-attack-notifiable-data-breach",
    "/cyber-insurance/ransomware-cover-and-sublimits",
    "/questions/how-long-do-i-have-to-notify-a-data-breach",
    "/free-audit"
  ],
  "updated": "2026-12-01",
  "published": "2026-12-01"
};

export default entry;
