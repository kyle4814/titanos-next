import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "what-are-the-australian-privacy-principles",
  label: "The 13 Australian Privacy Principles",
  title: "What Are the Australian Privacy Principles (APPs)?",
  metaDescription: "The 13 Australian Privacy Principles in plain language: what each one asks of a business, who must follow them, and a simple way to check your own practice.",
  h1: "What are the Australian Privacy Principles?",
  intro: [
    "The Australian Privacy Principles (APPs) are 13 rules in Schedule 1 of the Privacy Act 1988 that set out how organisations and government agencies must handle personal information. They cover the whole life of the data: why you collect it, what you tell people, how you use and share it, how you keep it safe, and how people can see and correct it. They bind agencies and organisations with turnover above AU$3 million, and some smaller businesses such as health providers.",
    "This page gives each principle in one plain sentence, groups them by stage, and shows where small and mid-sized firms tend to slip. It is a summary of the Act and the OAIC's APP guidelines, not a replacement for them. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Who has to follow them",
      body: [
        "The APPs apply to APP entities, meaning Commonwealth agencies and organisations that are not exempt. A business with annual turnover of AU$3 million or less is generally exempt, unless it provides a health service, trades in personal information, or meets another listed exception. [Sole traders](/questions/does-the-privacy-act-apply-to-my-sole-trader-business) are checked the same way.",
        "The principles are written as outcomes. They ask for reasonable steps, not a fixed checklist, so what is reasonable for a five-person firm differs from what is reasonable for a bank.",
      ],
    },
    {
      h2: "The principles, in plain language",
      body: [
        "The numbered list below follows the order in the Act. Read it as a lifecycle: openness first, then collection, then use, then care and access.",
      ],
      bullets: [
        "APP 1, open and transparent management: have a clear, current privacy policy and manage information properly.",
        "APP 2, anonymity and pseudonymity: let people deal with you without giving their name, where lawful and practical.",
        "APP 3, collection of solicited information: only collect what is reasonably necessary, by fair and lawful means, with consent for sensitive details.",
        "APP 4, unsolicited information: if you receive personal information you did not ask for, decide whether you could have collected it, and destroy or de-identify it if not.",
        "APP 5, notification of collection: tell people at or before collection who you are, why you are collecting and who you share it with.",
        "APP 6, use or disclosure: use information only for the purpose you collected it, or a related one the person would expect, unless an exception applies.",
        "APP 7, direct marketing: market only within set conditions and always give an easy way to opt out.",
        "APP 8, cross-border disclosure: before sending information overseas, take reasonable steps to ensure the recipient protects it.",
        "APP 9, government related identifiers: do not adopt, use or disclose a government identifier such as a licence number as your own customer ID.",
        "APP 10, quality: take reasonable steps to keep the information accurate, up to date and complete.",
        "APP 11, security: protect information from misuse, interference, loss and unauthorised access, and destroy or de-identify it when no longer needed.",
        "APP 12, access: give people access to their information on request, within the exceptions.",
        "APP 13, correction: correct information that is wrong, out of date or misleading when asked.",
      ],
    },
    {
      h2: "Where businesses commonly slip",
      body: [
        "The OAIC's enforcement history and complaint data point to the same weak spots. Security (APP 11) is the principle most tied to data breaches, and keeping information longer than needed is a regular finding. Direct marketing without a working opt-out and missing privacy policies are the easiest failures for a regulator to prove, and both can attract an infringement notice.",
        "Overseas tools matter too. Using a cloud service or an AI tool hosted outside Australia can be a disclosure under APP 8, so check what your supplier does with the data first. See [using client data in AI tools](/questions/can-i-put-client-data-into-chatgpt-or-ai-tools).",
      ],
      table: {
        caption: "The principles by stage",
        head: ["Stage", "APPs", "Core question"],
        rows: [
          ["Openness", "1, 2", "Can people see how you handle data and deal with you anonymously?"],
          ["Collection", "3, 4, 5", "Do you need it, and have you told them?"],
          ["Use and sharing", "6, 7, 8, 9", "Are you using it as promised, and sending it only to careful hands?"],
          ["Care", "10, 11", "Is it correct and protected?"],
          ["Access", "12, 13", "Can people see it and fix it?"],
        ],
      },
    },
    {
      h2: "A simple way to check yourself",
      body: [
        "Pick one customer journey, from first enquiry to deletion, and ask which principle applies at each step. Write what you do, and mark where the answer is a guess. The marked items are your work list, and fixing them gives you a record of reasonable steps if the OAIC ever asks.",
      ],
    },
  ],
  checklistHeading: "Putting the principles into practice",
  checklist: [
    "Confirm whether the APPs apply to your business.",
    "Publish a privacy policy that matches what you really do.",
    "Collect only the details you need, and say why at the point of collection.",
    "Get consent before collecting sensitive information.",
    "Use customer details only as promised, and keep a record of any new purpose.",
    "Test the unsubscribe link in every marketing message.",
    "Check where your software suppliers store data and who can access it.",
    "Use multi-factor authentication and keep systems patched.",
    "Set a retention period and delete or de-identify old records.",
    "Name who handles access and correction requests, and log each one.",
  ],
  faqs: [
    {
      q: "How many Australian Privacy Principles are there?",
      a: "There are 13 principles, set out in Schedule 1 of the Privacy Act 1988 and covering collection, use, security, access and correction.",
    },
    {
      q: "Do the APPs apply to every business in Australia?",
      a: "No. They apply to agencies and organisations that are not exempt, so many businesses under AU$3 million turnover are outside them unless an exception applies.",
    },
    {
      q: "Are the APPs the same as the GDPR?",
      a: "No. They overlap in places, but the Australian rules are separate and are enforced by the OAIC.",
    },
    {
      q: "Where can I read the full text?",
      a: "The principles are in Schedule 1 of the Act on legislation.gov.au, and the OAIC publishes plain-language guidelines for each one.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 Australian Privacy Principles (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Australian Privacy Principles guidelines", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines" },
    { label: "OAIC: APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/questions/what-is-personal-information-under-the-privacy-act", "/questions/does-the-privacy-act-apply-to-my-sole-trader-business", "/questions/do-i-need-a-privacy-policy", "/questions/can-i-put-client-data-into-chatgpt-or-ai-tools", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
