import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "privacy-reform-and-ai-tools-in-small-business",
  "label": "Privacy reform and AI tools",
  "title": "Privacy Reform and AI Tools in Small Business",
  "metaDescription": "Staff pasting client details into AI tools engage APP 6, 8 and 11. See the duties in force now, what starts on 10 December 2026 and where OAIC guidance sits.",
  "h1": "Privacy reform and AI tools: what small businesses need to know when staff use them",
  "intro": [
    "When a staff member pastes a customer's details into an AI tool, the Australian Privacy Principles apply to that act the same way they apply to a spreadsheet or an email. Status: commenced. The principles discussed here were checked in the Privacy Act 1988 compilation current on 1 December 2026.",
    "A separate change, automated decision transparency, is passed but not commenced and is recorded as starting on 10 December 2026. General information, not legal advice."
  ],
  "sections": [
    {
      "h2": "Using a tool is a use or disclosure (commenced)",
      "body": [
        "APP 6.1 says an entity that holds personal information collected for a particular purpose must not use or disclose it for another purpose unless an exception applies, such as consent or a reasonable expectation that is related to the purpose. Entering client details into an AI product may be a use, and may be a disclosure if the provider receives the data. Whether it fits the original purpose depends on the facts.",
        "A simple test before any entry is whether you would be comfortable telling the customer where their details went. If the answer is no, the use probably needs a closer look under APP 6 and the privacy policy."
      ]
    },
    {
      "h2": "Offshore providers and APP 8 (commenced)",
      "body": [
        "APP 8.1 requires reasonable steps to ensure an overseas recipient does not breach the APPs, other than APP 1, before disclosing personal information to it. Many AI products are run from overseas. Read the provider's terms and its data location before any personal information goes in."
      ]
    },
    {
      "h2": "Security and breaches (commenced)",
      "body": [
        "APP 11.1 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access or disclosure. APP 11.3 says those steps include technical and organisational measures. A written staff rule, an approved tool list and account controls are examples of organisational and technical steps.",
        "If personal information is exposed to unauthorised access or disclosure and a reasonable person would conclude serious harm is likely, section 26WE can make it an eligible data breach. Not every paste into a tool meets that test, so assess each event on its facts. See the [notifiable data breach page](/questions/what-is-a-notifiable-data-breach)."
      ]
    },
    {
      "h2": "OAIC guidance (guidance, not law)",
      "body": [
        "The OAIC publishes guidance about privacy and the use of commercially available AI products. It explains how the regulator reads existing obligations. It does not add new legal duties. Read the current version on the OAIC website, because this page did not reproduce its content."
      ]
    },
    {
      "h2": "Automated decisions from 10 December 2026 (passed, not commenced)",
      "body": [
        "The Amendment Act records the automated decision changes as commencing on 10 December 2026. If you use software that makes or supports decisions about people, see the [automated decision page](/privacy-reform/automated-decision-making-transparency) and the [tool register page](/privacy-reform/automated-decision-tool-register). An AI chat tool used only for drafting is a different case from a tool that decides on a person's application."
      ],
      "table": {
        "caption": "Where each duty sits",
        "head": [
          "Topic",
          "Rule",
          "Status"
        ],
        "rows": [
          [
            "Use for a new purpose",
            "APP 6.1",
            "Commenced"
          ],
          [
            "Overseas provider",
            "APP 8.1",
            "Commenced"
          ],
          [
            "Protection steps",
            "APP 11.1 and 11.3",
            "Commenced"
          ],
          [
            "Automated decision wording",
            "Amendment Act Sch 1 items 87 to 89",
            "10 December 2026"
          ]
        ]
      }
    }
  ],
  "checklistHeading": "Steps for staff use of AI tools",
  "checklist": [
    "Decide which AI tools are approved and publish the list.",
    "Write one page telling staff what personal information must never be entered.",
    "Check each approved tool's terms for data location and retention.",
    "Prefer business accounts with admin controls over personal accounts.",
    "Record why each tool's use fits the purpose the information was collected for.",
    "Turn on multi-factor authentication for every AI account.",
    "Add AI tools to your privacy policy where personal information flows to them.",
    "Log an incident when personal information goes into an unapproved tool.",
    "Assess each logged incident against the eligible data breach test.",
    "List any tools that decide things about people ahead of 10 December 2026."
  ],
  "faqs": [
    {
      "q": "Can staff paste customer details into a chatbot?",
      "a": "Only if the use fits APP 6, APP 8 and APP 11 for your facts. See the linked question page and ask for advice where unsure."
    },
    {
      "q": "Is OAIC guidance binding?",
      "a": "No. It sets out the regulator's view of the existing law. The Act is the binding source."
    },
    {
      "q": "Does an AI tool make every paste a data breach?",
      "a": "No. An eligible data breach needs unauthorised access or disclosure and likely serious harm under section 26WE."
    },
    {
      "q": "What changes on 10 December 2026?",
      "a": "Automated decision transparency, per the commencement entry for Schedule 1 items 87 to 89 of the Amendment Act."
    }
  ],
  "sources": [
    {
      "label": "Privacy Act 1988, APPs 6, 8 and 11 and section 26WE (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2004A03712/latest/text"
    },
    {
      "label": "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2024A00128/latest/text"
    },
    {
      "label": "OAIC: Privacy and the use of commercially available AI products",
      "url": "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products"
    },
    {
      "label": "OAIC: Australian Privacy Principles",
      "url": "https://www.oaic.gov.au/privacy/australian-privacy-principles"
    }
  ],
  "related": [
    "/questions/can-i-put-client-data-into-chatgpt-or-ai-tools",
    "/privacy-reform/automated-decision-making-transparency",
    "/privacy-reform/automated-decision-tool-register",
    "/templates/acceptable-use-policy-template",
    "/free-audit"
  ],
  "updated": "2026-12-01",
  "published": "2026-12-01"
};

export default entry;
