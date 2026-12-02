import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "can-i-put-client-data-into-chatgpt-or-ai-tools",
  label: "Can I put client data into ChatGPT or AI tools?",
  title: "Can I Put Client Data Into ChatGPT or AI Tools?",
  metaDescription: "What the OAIC says about entering personal information into AI chatbots, how APP 6, 8 and 11 apply, and practical rules for a small Australian business.",
  h1: "Can I put client data into ChatGPT or other AI tools?",
  intro: [
    "Sometimes, but not casually. The Privacy Act 1988 applies to every use of AI that involves personal information, so anything about an identifiable person that you type, paste or upload is a use or disclosure that must fit the Australian Privacy Principles. The Office of the Australian Information Commissioner (OAIC) goes further for free public tools: as a matter of best practice, it recommends organisations do not enter personal information, and particularly sensitive information, into publicly available AI chatbots.",
    "That does not mean AI is off limits. It means the question is which tool, which data and which purpose. This page sets out the principles the OAIC points to, a sorting method for what can go in, and the rules we suggest for staff. It covers businesses bound by the Act, and Australian businesses outside it often owe the same duties through contracts and professional rules.",
  ],
  sections: [
    {
      h2: "The principles that apply",
      body: [
        "APP 6 is the main one. You may use or disclose personal information only for the purpose you collected it for, unless the person consents or the new use is within their reasonable expectations and related to the original purpose (directly related for sensitive information). Pasting a client file into an outside tool to summarise it is a use, and sending it to the vendor's servers can be a disclosure. The OAIC notes it may be hard to prove that an AI use was within reasonable expectations, and says that where you cannot clearly show it, you should seek consent or offer a real chance to opt out.",
        "APP 8 covers cross-border disclosure. The OAIC lists it among the obligations to weigh when staff use AI chatbots, because many tools process data on servers outside Australia. APP 11 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, and the OAIC asks you to check a tool's security history and what access it will have to your files. APP 10 asks for accuracy, which matters because generative AI can produce false statements. APP 1 and APP 5 require your privacy policy and collection notices to be open about your AI use.",
        "If a tool generates or infers personal information, for example a summary containing new details about a named client, the OAIC treats that as a collection of personal information that must meet APP 3: reasonably necessary, and by lawful and fair means. Invented or incorrect information about an identifiable person is still personal information.",
      ],
    },
    {
      h2: "Public chatbot, business account or private deployment",
      body: [
        "Free and consumer accounts are the highest risk, because the terms may allow your inputs to be kept or used to improve the product, staff may sign in with personal logins you cannot see, and you have no contract. Paid business plans and tools deployed inside your own Microsoft 365 or Google Workspace tenant come with written terms you can read for retention, training use, data location and sub-processors. Those terms are what you rely on to show the disclosure is controlled, so read them rather than trusting a marketing page.",
        "The OAIC recommends due diligence before adopting a commercial product: whether it has been tested for your use, how human oversight is built in, the privacy and security risks, and who will have access to what you enter or generate. It also says this is not set and forget, so review the tool and train staff over its life.",
      ],
      table: {
        caption: "A sorting method for what goes in",
        head: ["Kind of content", "Public chatbot", "Business account with reviewed terms"],
        rows: [
          ["No personal information (a generic policy draft, a template)", "Fine", "Fine"],
          ["Personal information that is truly de-identified", "Take care, re-identification is easy in small data sets", "Reasonable with review"],
          ["Client names, emails, case details", "Avoid, per OAIC best practice", "Possible if terms, purpose and notices support it"],
          ["Sensitive information such as health, identity documents", "Avoid", "Only with consent or clear necessity, and a privacy impact assessment"],
        ],
      },
    },
    {
      h2: "Rules a small business can adopt this week",
      body: [
        "Write a one-page AI use policy. Name the approved tools and the account type, list what may never be entered (identity documents, health information, bank and tax file numbers, anything under a confidentiality agreement) and say that staff must check AI output before it reaches a client. The OAIC advises policies and procedures for AI use, plus a privacy impact assessment for higher-risk uses.",
        "Update your privacy policy and collection notices to say you use AI tools, and label any public-facing chatbot as AI. Keep a short register of tools in use so a client request or a breach assessment can find where their information went. If an AI vendor suffers a breach, you may need to assess it as your own, so see [what is a notifiable data breach](/questions/what-is-a-notifiable-data-breach).",
      ],
    },
  ],
  checklistHeading: "Before anyone pastes client information into an AI tool",
  checklist: [
    "Decide whether the task needs personal information at all, or whether a placeholder such as Client A will do.",
    "Confirm the tool and account type are on your approved list, and that staff sign in with business logins.",
    "Read the vendor's terms for retention, use of inputs for training, data location and sub-processors.",
    "Check that the use fits the purpose you collected the information for, and your privacy policy says so.",
    "Remove names, contact details, identifiers and sensitive details unless the use clearly needs them.",
    "Seek client consent where the use is new and unexpected, or the information is sensitive.",
    "Review the output for errors before it is relied on or sent, because AI can state falsehoods with confidence.",
    "Record the tool, date and purpose in your register of AI use.",
    "Turn on multi-factor authentication for every AI account that can see business data.",
    "Review the tool and the policy again whenever the vendor changes its terms.",
  ],
  faqs: [
    {
      q: "Is it illegal to paste client data into ChatGPT?",
      a: "Not automatically, but it must fit the Privacy Act if your business is covered. The OAIC does recommend avoiding personal information in publicly available chatbots. A reviewed business account is a more defensible choice than a free personal one.",
    },
    {
      q: "Does the Privacy Act apply to my small business?",
      a: "It depends. Many businesses with turnover of AU$3 million or less are exempt, though health providers and several other groups are not. See our page on whether the [Privacy Act applies under AU$3 million](/questions/does-the-privacy-act-apply-under-3-million-turnover). Confidentiality duties and contracts often apply anyway.",
    },
    {
      q: "What if I remove the client's name first?",
      a: "That helps only if the person cannot reasonably be identified from what remains. A rare condition, a small town and a date can identify someone in a small data set, so treat partial removal with caution.",
    },
    {
      q: "Do I need to tell clients I use AI?",
      a: "The OAIC advises clear information about AI use in your privacy policy and notices, and says public-facing AI tools should be identified as AI. If the use is unexpected for a client, consent is the safer path.",
    },
  ],
  sources: [
    { label: "OAIC: Guidance on privacy and the use of commercially available AI products", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products" },
    { label: "Privacy Act 1988 including the Australian Privacy Principles (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/questions/does-the-privacy-act-apply-under-3-million-turnover", "/questions/do-i-need-a-privacy-policy", "/questions/what-is-a-notifiable-data-breach", "/free-audit", "/privacy-care", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
