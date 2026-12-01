import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "notifying-affected-individuals-sample-wording",
  label: "Notice to affected individuals: structure and wording",
  title: "Data Breach Notice to Individuals: What to Include",
  metaDescription: "What a data breach notice to affected people must contain under the Privacy Act, how to structure it and plain wording principles. Structure only.",
  h1: "What your data breach notice to affected people must say",
  intro: [
    "A notice to affected individuals must contain four things set out in section 26WK(3) of the Privacy Act and applied by section 26WL: who you are, what happened, what information was involved and what the person should do next. Everything else is judgement about tone and order.",
    "This page gives the structure and the wording principles. It does not offer a fill-in letter with invented company details, because a notice that sounds generic is the quickest way to lose the reader. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The four required elements",
      body: [
        "The Privacy Act is specific about content, so use it as the skeleton for the notice:",
      ],
      bullets: [
        "Your identity and contact details, including a way for people to reach a real person.",
        "A description of the eligible data breach.",
        "The kinds of information concerned.",
        "Recommendations about the steps the person should take in response.",
      ],
    },
    {
      h2: "A structure that people actually read",
      body: [
        "Lead with the fact, not the apology. The first two sentences should say that an incident affected the person's information and name the main category of information. Readers decide in seconds whether the message is for them, so the subject line should say that it concerns their personal information, without alarm language.",
        "Follow with a short account in the order things happened: what you found, when, and what you did about it. Then the information involved, described in terms the person recognises, such as your address and date of birth, rather than a field name from your database. Then the recommendations, then the contact details, then the apology if you want one.",
      ],
    },
    {
      h2: "Wording principles",
      body: [
        "Write in plain words and short sentences. Avoid the passive phrasing that hides who did what, and avoid certainty you do not have. If you do not know whether a particular person's data was copied, say that you cannot yet tell and say when you will know.",
        "Keep recommendations specific to the information involved. If email addresses and passwords were exposed, say to change that password everywhere it is used and to turn on multi-factor authentication. If identity documents were exposed, point to the [steps for driver licence and passport details](/data-breach/breach-involving-driver-licence-or-passport-details). Generic advice such as stay vigilant helps nobody.",
      ],
    },
    {
      h2: "Things to leave out",
      body: [
        "Do not include links that ask the person to log in, to confirm their details or to download anything. Scammers copy breach notices, and the Australian Cyber Security Centre warns about messages that push people to click. Give a phone number and a web address the person can type for themselves.",
        "Do not minimise. Phrases that suggest the incident was minor when you have not established that will read badly if the facts later change. Do not name the individual responsible or speculate about motive, and do not make promises about compensation or outcomes.",
      ],
    },
    {
      h2: "How it is delivered",
      body: [
        "Section 26WL allows you to notify every affected person, or only those at risk of serious harm, using your usual contact method. If neither is practicable, you publish the statement on your website and take reasonable steps to publicise it. The detail of lodging with the regulator is in [the OAIC step by step page](/data-breach/notifying-the-oaic-step-by-step).",
      ],
    },
  ],
  checklistHeading: "Notice to individuals checklist",
  checklist: [
    "Open with who you are and that the notice concerns the person's personal information.",
    "Describe the incident in a few plain sentences, in the order it happened.",
    "State the date you became aware and any date range of the exposure if known.",
    "List the kinds of information involved using everyday descriptions.",
    "Say what you have already done to contain the incident.",
    "Give recommendations specific to the information that was exposed.",
    "Provide a phone number and email address staffed by someone who knows the facts.",
    "Tell people how to make a complaint and that they can contact the OAIC.",
    "Remove any link that asks the reader to log in or confirm details.",
    "Have someone outside the project read the notice for tone and clarity before it goes.",
  ],
  faqs: [
    { q: "Do I have to name the individual who caused the breach?", a: "No. The law requires a description of the breach, not the identity of whoever caused it, and naming staff or suspects can create separate problems." },
    { q: "Can I send the notice by email?", a: "Section 26WL refers to notifying in the way you normally communicate with the person, so email is acceptable where that is your usual method. Make sure the notice is not mistaken for a phishing message." },
    { q: "Must the notice be identical to the OAIC statement?", a: "The required content is the same, but you can write the notice for a lay reader and keep the regulator version more detailed." },
    { q: "What if I cannot reach some of the people?", a: "Where direct notice is not practicable, section 26WL provides for publishing a copy of the statement on your website and taking reasonable steps to publicise it." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC (sections 26WK and 26WL)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
    { label: "Australian Cyber Security Centre, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/data-breach/notifying-the-oaic-step-by-step", "/data-breach/breach-involving-driver-licence-or-passport-details", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
