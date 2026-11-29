import type { Seo2Entry } from "@/lib/seo2/types";

const POLA = "https://www.legislation.gov.au/C2024A00128/latest/text";

const entry: Seo2Entry = {
  slug: "privacy-amendment-act-2024-overview",
  label: "The 2024 Privacy Act amendments in plain English",
  title: "The 2024 Privacy Act Amendments: What Changed, When",
  metaDescription: "The 2024 amending Act changed Australian privacy law in stages. See each change, its start date and what a small business should do about it.",
  h1: "The 2024 Privacy Act amendments: what changed, when it started and what to do",
  intro: [
    "The Privacy and Other Legislation Amendment Act 2024 received Royal Assent on 10 December 2024. It did not arrive in one hit. Most of Schedule 1 started on 11 December 2024, the new tort for serious invasions of privacy in Schedule 2 started on 10 June 2025, and the automated decision rule in Part 15 starts on 10 December 2026.",
    "This page walks through each part in the order a business owner meets it, with the start date and the practical effect. It is a map, and each major change has its own page linked below. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The three start dates",
      body: [
        "Section 2 of the Act sets a commencement table. The table is the safest way to keep the pieces apart, because commentary often talks about \"the reforms\" as if they landed together.",
      ],
      table: {
        caption: "Commencement under section 2 of the 2024 Act",
        head: ["Part of the Act", "Starts", "What it covers"],
        rows: [
          ["Schedule 1, Parts 1 to 7 and 9 to 14", "11 December 2024", "Objects, APP codes, emergency declarations, children's code mandate, security wording, overseas flows, data breach declarations, court orders, inquiries, penalties"],
          ["Schedule 2", "10 June 2025", "Statutory tort for serious invasions of privacy"],
          ["Schedule 1, Part 15", "10 December 2026", "Privacy policy disclosures about automated decisions (APP 1.7)"],
          ["Schedule 3", "11 December 2024", "Doxxing offences in the Criminal Code"],
        ],
      },
    },
    {
      h2: "Changes that affect most businesses",
      body: [
        "Part 5 added clause 11.3 to APP 11: the reasonable steps you must take to protect personal information include technical and organisational measures. That is one sentence, but it removes any argument that policy documents alone are enough. Access controls, patching, multi-factor authentication and staff training are the sort of measures a regulator will look for.",
        "Part 8 rebuilt the penalty framework. There is now a middle tier for interferences that are not serious, a higher tier for serious ones, infringement notices and compliance notices for listed administrative breaches such as a missing privacy policy or ignoring an opt-out. Our page on [penalty tiers and infringement notices](/privacy-reform/oaic-penalty-tiers-and-infringement-notices) sets out the detail.",
        "Part 9 lets the Federal Court or the Federal Circuit and Family Court make wider orders once it finds a civil penalty provision was breached, including orders to redress loss and to pay damages to an affected person. A person who suffered loss, or the Commissioner, can apply within 6 years of the contravention.",
      ],
    },
    {
      h2: "Changes aimed at particular groups",
      body: [
        "Part 4 requires the Information Commissioner to develop a Children's Online Privacy Code within 24 months of Royal Assent. It targets online services likely to be accessed by children, so it matters mainly to app, game, education and social media providers. See the page on the [Children's Online Privacy Code](/privacy-reform/childrens-online-privacy-code).",
        "Part 6 lets the regulations prescribe countries and binding schemes whose privacy laws are substantially similar to the APPs, which then helps with disclosures to overseas recipients under APP 8. A business that uses offshore software or support should watch for a prescribed list, but the Act itself does not name any country.",
        "Part 3 and Part 7 let the Minister make emergency declarations and eligible data breach declarations, which allow information sharing in a crisis. They are tools for government and responders, not new duties for a clinic or a trade business.",
      ],
    },
    {
      h2: "The new tort and the new policy rule",
      body: [
        "Schedule 2 created a cause of action for serious invasions of privacy by intruding on seclusion or misusing information. Unlike the APPs, it is aimed at any person, so the small business exemption does not shield a business from it. See the page on the [statutory tort](/privacy-reform/statutory-tort-serious-invasions-of-privacy).",
        "Part 15 inserted APP 1.7 to 1.9. From 10 December 2026, an APP entity that uses software to make, or substantially and directly support, a decision that could significantly affect a person must say so in its privacy policy. The detail is on the page about [automated decisions and your privacy policy](/privacy-reform/automated-decision-making-transparency).",
      ],
    },
    {
      h2: "Who is bound",
      body: [
        "The Privacy Act binds APP entities, which generally means agencies and organisations with annual turnover above AU$3 million, plus smaller businesses that fall into an exception such as health service providers or those that trade in personal information. The [comparison of the small business exemption and APP entity status](/compare/small-business-exemption-vs-app-entity) explains the test. The tort and the doxxing offences are the main places the Act reaches businesses outside that group.",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "Work out whether you are an APP entity, and write down the reason and the date you checked.",
    "Read your current privacy policy and confirm it contains every item APP 1.4 requires.",
    "List the technical measures you rely on for APP 11 and the date each was last tested.",
    "Confirm every marketing message has a working opt-out that is honoured within a reasonable period.",
    "Map where personal information goes overseas, including cloud software and offshore support.",
    "List any tool that scores, ranks, approves or refuses people, ahead of 10 December 2026.",
    "Write a short rule on what staff may record or share about customers, to reduce tort exposure.",
    "If you run an online service children may use, find out whether the Children's Online Privacy Code applies.",
    "Rehearse a data breach response and confirm who decides whether to notify.",
    "Put a yearly review date in the diary and record each check in one register.",
  ],
  faqs: [
    {
      q: "Are all the changes in force now?",
      a: "Almost all. Part 15, the automated decision policy rule, starts on 10 December 2026. The Children's Online Privacy Code is a separate instrument the Commissioner must register within 24 months of Royal Assent.",
    },
    {
      q: "Did the Act change the small business exemption?",
      a: "No. The AU$3 million threshold and its exceptions are unchanged by this Act. A separate tort and the doxxing offences apply regardless of size.",
    },
    {
      q: "Where do I read the Act itself?",
      a: "On legislation.gov.au. The Act is No. 128 of 2024, and the amended Privacy Act 1988 is on the same site as a current compilation.",
    },
    {
      q: "What is the biggest practical change for a small firm?",
      a: "For most, it is the stronger enforcement toolkit: infringement notices for basic policy and opt-out failures, and the explicit link between reasonable security steps and technical measures.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, sections 2 and Schedules 1 to 3 (legislation.gov.au)", url: POLA },
    { label: "Privacy Act 1988, current compilation (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-reform/automated-decision-making-transparency", "/privacy-reform/statutory-tort-serious-invasions-of-privacy", "/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/privacy-reform/childrens-online-privacy-code", "/compare/small-business-exemption-vs-app-entity", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
