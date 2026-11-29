import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "collection-notice-template",
  label: "Collection notice template",
  title: "Privacy Collection Notice Template (APP 5) for Australia",
  metaDescription: "A plain-language collection notice template built on the ten matters in Australian Privacy Principle 5, with sample wording, timing and common mistakes.",
  h1: "A privacy collection notice template for Australian small business",
  intro: [
    "A collection notice is the short statement you give a person at or before the time you collect their personal information, and Australian Privacy Principle 5 lists ten matters it can cover. It is not your privacy policy. The policy is the full document on your website. The notice is the few lines beside a form or at the top of a paper intake sheet that tell the person what is happening to their details right then.",
    "This page gives a structure that follows APP 5.2 clause by clause, sample wording with placeholders, guidance on timing and the mistakes that make a copied notice useless. It is a starting structure, not legal advice.",
  ],
  sections: [
    {
      h2: "What the law requires, and who it applies to",
      body: [
        "APP 5.1 says that at or before the time, or if that is not practicable as soon as practicable after, an APP entity collects personal information about an individual, it must take the steps that are reasonable in the circumstances to notify the individual of the APP 5.2 matters, or otherwise make sure they are aware of them. The words \"such steps (if any) as are reasonable\" matter: where the matters are obvious, little notice may be needed, but sensitive information or collection from a third party calls for more.",
        "The principle binds APP entities, which means private businesses above the AU$3 million turnover threshold and smaller ones caught by an exception such as providing a health service or trading in personal information. If you are outside the Act, a notice is still good practice and platforms and clients often expect one. Our guide to [who the Privacy Act covers](/guides/privacy-act-small-business-australia) explains the test.",
      ],
    },
    {
      h2: "The ten matters, with sample wording",
      body: [
        "Use the table as a build sheet. Replace anything in square brackets, and delete a matter only if it genuinely does not apply to that form.",
      ],
      table: {
        caption: "APP 5.2 matters and sample wording for a collection notice",
        head: ["APP 5.2 matter", "What to say", "Sample wording"],
        rows: [
          ["(a) Who you are", "Your legal name and a contact you actually monitor.", "[Business name] collects this information. Contact us at [email] or [phone]."],
          ["(b) Indirect collection", "Say so if you got the information from someone else, or the person may not know you hold it.", "We may also receive your details from [referrer or agent]."],
          ["(c) Required by law", "Name the law if collection is required or authorised.", "We are required to keep this record under [name of law]."],
          ["(d) Purposes", "The real reasons, in plain words.", "We use your details to [book your appointment, quote the job, send your invoice]."],
          ["(e) If you do not provide it", "The main consequence.", "If you do not give us this, we cannot [complete your booking]."],
          ["(f) Usual disclosures", "Who or what types of recipients usually get it.", "We usually share it with [our payment provider, our accountant, your referring practitioner]."],
          ["(g) Access and correction", "Say the privacy policy explains this.", "Our privacy policy explains how to ask for access to or correction of your information."],
          ["(h) Complaints", "Say the privacy policy explains this too.", "Our privacy policy explains how to make a complaint and how we handle it."],
          ["(i) Overseas disclosure", "Whether you are likely to send it overseas.", "We [do / do not] usually disclose personal information to overseas recipients."],
          ["(j) Which countries", "If yes, the countries, when practicable.", "Those recipients are likely to be in [countries]."],
        ],
      },
    },
    {
      h2: "A short notice you can adapt",
      body: [
        "A complete notice for a booking form, assembled from the table, can sit under the submit button.",
        "\"[Business name] collects your name, contact details and [booking details] to [arrange and confirm your appointment and send your invoice]. If you do not provide them we cannot complete your booking. We usually share them with [payment provider] and [other recipients]. We [do not usually] disclose personal information to overseas recipients. Our privacy policy at [link] explains how to access or correct your information and how to make a complaint. Questions: [email].\"",
        "A health intake or finance application justifies a fuller notice that says why each sensitive question is asked.",
      ],
    },
    {
      h2: "When and where to give it",
      body: [
        "Give the notice before or when you collect, where the person is looking: beside a website form, not behind a footer link, spoken in the call for a phone booking and printed on the page the person signs for paper forms. If you must collect first, as with a referral from another practice, send the notice as soon as practicable afterwards.",
        "Keep each version with the dates it was in use, so you can show a regulator or client what you told people in a given month.",
      ],
    },
    {
      h2: "Mistakes that make a notice worthless",
      body: [
        "Copying another business's notice is the main one. If yours names purposes you do not have or recipients you do not use, it is inaccurate, which is worse than a short true one. Others are hiding the notice behind a tick box nobody reads, burying the overseas disclosure statement, using legal jargon and letting the notice drift from the privacy policy. Your notice points to the policy on access, correction and complaints, so the two have to match.",
        "From 10 December 2026, a privacy policy must also describe certain decisions made by computer programs. If you use software to make or substantially drive decisions about people, such as who gets credit or a service, update the policy and check your notice does not contradict it.",
      ],
    },
  ],
  checklistHeading: "Collection notice checklist",
  checklist: [
    "List every collection point: web forms, booking tools, phone calls, paper sheets, referrals and social messages, noting what you collect, why, who receives it and whether it leaves Australia.",
    "Draft one notice per collection point from the APP 5.2 table in plain words, and place it where the person sees it before they submit.",
    "Add a link or reference to your privacy policy so matters (g) and (h) are accurate.",
    "Check the notice and the policy agree on purposes, recipients and overseas disclosure, and send a notice soon after any third-party collection.",
    "Have a lawyer review the version for any form that collects health, financial or identity information.",
    "Date and archive each version.",
    "Review all notices every year and whenever you add a supplier or a new use of the data.",
  ],
  faqs: [
    {
      q: "Is a collection notice the same as a privacy policy?",
      a: "No. The privacy policy is the full document required by APP 1. A collection notice is a short statement given at the point of collection under APP 5, and it should link back to the policy.",
    },
    {
      q: "Do I need a notice if the purpose is obvious?",
      a: "APP 5.1 only requires the steps that are reasonable in the circumstances, so little may be needed when everything is obvious. If you collect sensitive information, collect from someone else or share the data widely, give a proper notice.",
    },
    {
      q: "Can I use one notice for my whole business?",
      a: "Only if every collection point really works the same way. A booking form, a job application and a health questionnaire usually differ in purpose and recipients, so each needs its own wording.",
    },
    {
      q: "What if I am under the small business threshold?",
      a: "The principle does not bind you unless an exception applies, but a short notice still builds trust and is often expected by platforms and larger customers. It costs little to write.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1, APP 1 and APP 5 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 5, APP 5 notification of the collection of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-5-app-5-notification-of-the-collection-of-personal-information" },
    { label: "OAIC: APP guidelines, Chapter 1, APP 1 open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
  ],
  related: ["/products/privacy-policy-template-pack", "/guides/privacy-act-small-business-australia", "/privacy-act", "/glossary", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
