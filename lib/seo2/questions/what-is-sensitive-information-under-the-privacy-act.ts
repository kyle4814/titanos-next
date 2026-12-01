import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "what-is-sensitive-information-under-the-privacy-act",
  label: "Sensitive information under the Privacy Act",
  title: "What Is Sensitive Information Under the Privacy Act?",
  metaDescription: "Sensitive information is a defined subset of personal information with a higher bar for collection. The categories, the consent rule and what small firms miss.",
  h1: "What is sensitive information under the Privacy Act?",
  intro: [
    "Sensitive information is a defined subset of personal information that carries a higher risk of harm if misused, and the Privacy Act 1988 sets a stricter standard for it. It covers information or an opinion about a person's racial or ethnic origin, political opinions, religious or philosophical beliefs, sexual orientation or practices, criminal record, and union or professional association memberships. It also covers health information, genetic information and certain biometric information.",
    "The practical consequence is that you generally need the person's consent to collect it, and you may only use or disclose it for a secondary purpose in narrower circumstances. This page lists the categories, explains the higher bar in Australian Privacy Principles (APPs) 3, 6 and 7, and flags the places small businesses hold sensitive information without noticing. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The categories in section 6",
      body: [
        "The definition in section 6(1) is a closed list, so if a type of information is not on it, it is not sensitive under the Act, however private it feels. Everything on the list is also personal information, so the basic rules still apply on top.",
      ],
      bullets: [
        "Racial or ethnic origin.",
        "Political opinions and membership of a political association.",
        "Religious beliefs or affiliations, and philosophical beliefs.",
        "Membership of a professional or trade association, or of a trade union.",
        "Sexual orientation or practices.",
        "Criminal record.",
        "Health information about an individual.",
        "Genetic information about an individual that is not otherwise health information.",
        "Biometric information used for automated biometric verification or identification, and biometric templates.",
      ],
    },
    {
      h2: "The higher bar when you collect it",
      body: [
        "APP 3.3 says an organisation must not collect sensitive information unless the individual consents and the information is reasonably necessary for one or more of the organisation's functions or activities. There are exceptions, including where collection is required or authorised by law, or to prevent a serious threat to life or health.",
        "Consent should be voluntary, informed, current and specific. Pre-ticked boxes and bundled terms are weak ground. The OAIC's guidelines also say you should collect only what you need, so a gym that wants fitness data does not also need a member's religion.",
      ],
    },
    {
      h2: "Use, disclosure and marketing",
      body: [
        "APP 6.2 lets you use or disclose information for a secondary purpose when the person would reasonably expect it, but for sensitive information the secondary purpose must be directly related to the primary one. That is narrower than for ordinary personal information.",
        "APP 7.4 goes further for direct marketing: you may use sensitive information for marketing only with the person's consent. A fitness studio cannot send promotions based on injury notes without it. Compare that with the lighter rule for ordinary data in [using customer emails for marketing](/questions/can-i-use-customer-emails-for-marketing).",
      ],
    },
    {
      h2: "Where small businesses hold it without noticing",
      body: [
        "Health information is the biggest gap. Counsellors, massage therapists, personal trainers, childcare centres, allergy notes on a catering order and sick leave certificates in HR files all count. Our page on [consent to collect health information](/questions/do-i-need-consent-to-collect-health-information) goes through that case.",
        "Biometrics are rising: a fingerprint clock-in or a facial recognition door is a sensitive information system. Photos can reveal ethnicity or religion, and a screenshot of a social media profile may reveal political views. Holding health information as a provider also removes the small business exemption, which is why a tiny clinic still has to comply.",
      ],
      table: {
        caption: "Ordinary and sensitive information compared",
        head: ["Question", "Ordinary personal information", "Sensitive information"],
        rows: [
          ["Collection basis", "Reasonably necessary for a function or activity", "Consent plus reasonably necessary, unless an exception applies"],
          ["Secondary use", "Reasonable expectation, related purpose", "Reasonable expectation, directly related purpose"],
          ["Direct marketing", "Allowed with opt-out and conditions", "Only with consent"],
          ["Breach harm", "Considered case by case", "More likely to be rated serious harm"],
        ],
      },
    },
  ],
  checklistHeading: "Handling sensitive information safely",
  checklist: [
    "Identify every place you hold health, biometric or other sensitive details.",
    "Ask why you need each item, and stop collecting any you do not.",
    "Get clear, specific consent in writing or a recorded form before collecting.",
    "Keep sensitive fields in a separate, access-limited place.",
    "Switch on multi-factor authentication for any system that holds them.",
    "Do not use sensitive details for marketing unless the person agreed to that use.",
    "Train staff on who may see them and what to do if one is sent to the wrong person.",
    "Set a deletion date and delete on time.",
    "Treat any breach involving sensitive details as likely to need assessment at once.",
  ],
  faqs: [
    {
      q: "Is a person's financial information sensitive information?",
      a: "Not under the Act's definition. Financial details are personal information and need good security, but they are not on the sensitive list.",
    },
    {
      q: "Is a photo sensitive information?",
      a: "Not automatically. It becomes sensitive if it reveals a listed category, such as health or ethnic origin, or is used as a biometric template.",
    },
    {
      q: "Do I always need written consent?",
      a: "The Act does not say written, but you should be able to show consent was given. A record is the safest evidence.",
    },
    {
      q: "Does the small business exemption cover sensitive information?",
      a: "Not for health service providers. Others may be exempt if turnover is AU$3 million or less and no other exception applies.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 6(1) and APPs 3, 6 and 7 (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles guidelines", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/questions/what-is-personal-information-under-the-privacy-act", "/questions/do-i-need-consent-to-collect-health-information", "/questions/can-i-use-customer-emails-for-marketing", "/questions/what-are-the-australian-privacy-principles", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
