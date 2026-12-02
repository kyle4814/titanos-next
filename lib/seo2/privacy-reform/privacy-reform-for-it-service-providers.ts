import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  "slug": "privacy-reform-for-it-service-providers",
  "label": "Privacy reform for IT service providers",
  "title": "Privacy Reform for IT Service Providers Holding Client Data",
  "metaDescription": "IT providers that hold client personal information face duties on security, overseas tools and shared breaches. See what to check in contracts and access.",
  "h1": "Privacy reform for IT service providers: what to change when you hold client data",
  "intro": [
    "An IT service provider or MSP that holds client personal information may be an APP entity in its own right. Whether the Privacy Act binds it depends on turnover, the section 6D small business test and its exceptions. Status: commenced. Date checked: 1 December 2026, against the Privacy Act 1988 compilation current that day.",
    "This page is for the provider's own obligations, not a promise about any client contract. General information, not legal advice."
  ],
  "sections": [
    {
      "h2": "Check whether you are bound (commenced)",
      "body": [
        "Section 6D treats a business with annual turnover of $3,000,000 or less as a small business, which is generally outside the APPs, with exceptions. A provider that holds client personal information should confirm its own status in writing and not assume its clients' status applies.",
        "A provider that is exempt for its own purposes will still meet client security questionnaires. Answer them with documents such as policies, access logs and training records rather than assurances, and keep copies of what you sent."
      ]
    },
    {
      "h2": "Security duty and the 2024 change (commenced)",
      "body": [
        "APP 11.1 requires reasonable steps to protect personal information, and APP 11.3 says that includes technical and organisational measures. For a provider, relevant steps include access controls for staff, separation of client environments and logging of administrator access. The [Essential Eight pages](/essential-eight/controls/multi-factor-authentication) describe a common technical baseline.",
        "Keep client environments apart and avoid shared administrator passwords between clients. If one technician account is compromised, a separated set-up limits how many clients' information is exposed."
      ]
    },
    {
      "h2": "Overseas support and tools (commenced)",
      "body": [
        "APP 8.1 requires reasonable steps before disclosing personal information to an overseas recipient. A provider that uses an offshore help desk, remote tool or cloud platform that receives client data should list each recipient and where it stores data."
      ]
    },
    {
      "h2": "Breach roles when two entities are involved (commenced)",
      "body": [
        "Section 26WM says that if an entity complies with sections 26WK and 26WL for a breach that is also a breach of other entities, those sections do not apply to those other entities. Section 26WJ does the same for the assessment duty. Subsection 26WK(4) lets the statement name the other entities.",
        "In practice a client and a provider should agree in advance who assesses, who prepares the statement and who notifies. If neither does it, both are exposed. See the [supplier breach page](/data-breach/supplier-or-cloud-provider-breach).",
        "The same logic applies when a provider is the one holding the data and the client is unaware of the incident. A provider that learns of unauthorised access to client information should record when it became aware, because the Act ties the duty to awareness of reasonable grounds to believe a breach occurred."
      ],
      "table": {
        "caption": "Provider tasks by theme",
        "head": [
          "Theme",
          "Rule",
          "Status"
        ],
        "rows": [
          [
            "Security of client data",
            "APP 11.1 and 11.3",
            "Commenced"
          ],
          [
            "Offshore recipients",
            "APP 8.1",
            "Commenced"
          ],
          [
            "Shared breach duties",
            "ss 26WJ, 26WK(4), 26WM",
            "Commenced"
          ]
        ]
      }
    },
    {
      "h2": "Contracts and evidence (practice)",
      "body": [
        "Nothing in the sections checked fixes contract wording. Practical terms cover who is responsible for assessing a breach, how fast the provider tells the client, what data the provider holds and when it is returned or destroyed. Evidence of controls helps both sides. Compare your position with the [MSP versus compliance specialist page](/compare/managed-service-provider-vs-compliance-specialist)."
      ]
    }
  ],
  "checklistHeading": "Changes an IT provider should make",
  "checklist": [
    "Confirm in writing whether you are an APP entity or an exempt small business.",
    "Map which client personal information you actually hold or can access.",
    "Document your technical and organisational security measures.",
    "Enforce multi-factor authentication on every administrator account.",
    "Log administrator and remote access to client systems.",
    "List offshore tools and support teams that can see client data.",
    "Agree in each contract who assesses and notifies a breach.",
    "Set a time limit for telling the client of a suspected breach.",
    "Define return and destruction of client data at contract end.",
    "Run a breach drill with one client each year."
  ],
  "faqs": [
    {
      "q": "Is an MSP automatically bound by the Privacy Act?",
      "a": "No. It depends on section 6D and its exceptions, and on whether it holds personal information as an entity."
    },
    {
      "q": "If the client notifies, do I have to as well?",
      "a": "Under section 26WM, if one entity complies for a breach that is also a breach of others, those sections do not apply to the others. Check your facts."
    },
    {
      "q": "Does APP 11.3 force specific tools?",
      "a": "No. It says reasonable steps include technical and organisational measures, with no tool named."
    },
    {
      "q": "Where do I start?",
      "a": "With a map of data you hold and a written statement of who does what in a breach."
    }
  ],
  "sources": [
    {
      "label": "Privacy Act 1988, sections 6D, 26WJ, 26WK and 26WM and APPs 8 and 11 (legislation.gov.au)",
      "url": "https://www.legislation.gov.au/C2004A03712/latest/text"
    },
    {
      "label": "OAIC: Notifiable data breaches",
      "url": "https://www.oaic.gov.au/privacy/notifiable-data-breaches"
    },
    {
      "label": "ASD Essential Eight (cyber.gov.au)",
      "url": "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight"
    }
  ],
  "related": [
    "/compare/managed-service-provider-vs-compliance-specialist",
    "/data-breach/supplier-or-cloud-provider-breach",
    "/templates/supplier-security-questionnaire",
    "/free-audit"
  ],
  "updated": "2026-12-01",
  "published": "2026-12-01"
};

export default entry;
