import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "privacy-policy-generator-vs-tailored-policy",
  label: "Policy generator or tailored policy",
  title: "Privacy Policy Generator or a Tailored Policy?",
  metaDescription: "An online privacy policy generator compared with a policy built from your own data map: what each produces, the APP 1.4 gaps to check, and who should use which.",
  h1: "Privacy policy generator or tailored policy: what is the difference?",
  intro: [
    "A generator asks a handful of questions and fills a library of standard clauses. A tailored policy starts from a map of the personal information your business really handles and is written to match it. For a business with one simple website the generator can be a reasonable draft. For a business with payment apps, marketing tags, health details or overseas suppliers, the standard clauses tend to say less than the law requires.",
    "The test is not which tool produced the words. It is whether each statement in the finished policy is true for your business and covers the items Australian Privacy Principle 1.4 lists. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What a generator can and cannot know",
      body: [
        "A generator knows only what you type. If the form asks whether you collect email addresses, it will add an email clause. It cannot see that your contact form passes details to a customer management tool, that a marketing pixel loads on your checkout page, or that your booking supplier stores records on servers outside Australia. Each of those facts changes what APP 1.4 requires you to say.",
        "Many generators are also written for several countries at once. That is a reason to read the output for clauses that belong to other laws and do not describe anything you do. A policy that promises a right your business has no process to honour is worse than a shorter one that is accurate, because APP 1.3 asks for a clearly expressed policy and APP 1.2 expects practices that back it up.",
      ],
    },
    {
      h2: "Three businesses, three different policies",
      body: ["The same standard clause set cannot cover all of these. The table shows what a tailored policy has to deal with for each."],
      table: {
        caption: "What a tailored privacy policy must cover for three kinds of Australian small business",
        head: ["Business", "Information and flows a generator may miss", "Principles that bite"],
        rows: [
          ["Online store", "Checkout details, delivery partners, email marketing lists, advertising tags, analytics, and reviews or chat apps added over time.", "APP 7 on direct marketing, APP 8 and 1.4(f) and (g) on overseas recipients, APP 11 on security."],
          ["Allied health or dental clinic", "Health information in notes and referrals, recorded calls, cloud practice software, text reminders and images.", "APP 3.3 consent for sensitive information, APP 11, and loss of small business exemption under section 6D(4)(b)."],
          ["Trades and home services", "Customer addresses, photos of homes and switchboards, quote and job apps, payment links and review requests.", "APP 5 collection notices, APP 6 use and disclosure, APP 11.2 on deleting old job files."],
        ],
      },
    },
    {
      h2: "The APP 1.4 items a generator often leaves thin",
      body: ["Run the generated text against the seven items in APP 1.4. These are the ones that most often come out generic."],
      bullets: [
        "Item (b), how you collect and hold information: a tailored policy names the channels and the systems, not just the word digital.",
        "Item (c), purposes: each purpose should match something you actually do, such as sending quotes or taking bookings.",
        "Item (d), access and correction: a real contact path and a realistic response process.",
        "Item (e), complaints: how a person complains to you, and what happens next.",
        "Items (f) and (g), overseas disclosure: a yes or no based on your supplier list, and countries named where practicable.",
        "Sensitive information: where you hold it, why it is needed and how consent is obtained.",
      ],
    },
    {
      h2: "A fair way to use a generator",
      body: [
        "Treat the output as a first draft. Delete every clause you cannot match to a real practice, add the facts the tool did not ask for, and read it against APP 1.4 line by line. Then keep a note of the date, the suppliers you checked and who approved it. That record is worth more than the policy text if a client or the OAIC ever asks how you arrived at it.",
        "If the business is an exempt small business operator under section 6D, there is no APP 1 duty, and a short accurate policy from a generator is a fair courtesy to customers. If you are covered, or about to be, a policy built from your own data map is the safer base. [Privacy Care](/privacy-care) does that for online stores with a shopper data map and a rewrite, then updates the policy when your apps change. A [free policy audit](/free-audit) shows how your current wording compares to what your site actually does.",
      ],
    },
  ],
  checklistHeading: "How to test a generated policy",
  checklist: [
    "Open the policy beside your website and list every form, tag, chat widget and payment page it should describe.",
    "Ask each supplier where it stores data and write the country next to its name.",
    "Delete any clause about a right, process or product you do not have.",
    "Add each purpose your business really has, using plain words a customer would recognise.",
    "State whether you disclose information overseas, and name the likely countries where practicable.",
    "Mark where sensitive information is collected and how consent is recorded.",
    "Put a monitored email address and a named person on the access and complaints section.",
    "Check that marketing emails and texts have a working opt-out that matches APP 7.",
    "Record the date, the checker and the suppliers reviewed, and file the record.",
    "Re-check the policy whenever a tool is added or removed, and before 10 December 2026.",
  ],
  faqs: [
    {
      q: "Is a policy from a generator legally valid?",
      a: "There is no approval step for policies. The question is whether the policy meets APP 1.3 and 1.4 and matches your practices. A generated policy can meet that standard if you correct it to fit your business, and fail it if you publish it as it came.",
    },
    {
      q: "Does a tailored policy cost much more?",
      a: "It costs more than a free tool because someone maps your data first. The value is in the mapping, which also shows security and retention problems a policy alone cannot fix.",
    },
    {
      q: "Do I need to name the countries where my data goes?",
      a: "APP 1.4(g) says to name the countries in which overseas recipients are likely to be located if it is practicable to do so. If you cannot say, record why in your own notes.",
    },
    {
      q: "What changes on 10 December 2026?",
      a: "Policies of APP entities must describe certain decisions made by computer programs that could significantly affect people. Our page on [automated decisions and your policy](/privacy-reform/automated-decision-making-transparency) covers who is caught.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988: Australian Privacy Principles 1, 3, 5, 6, 7, 8 and 11, and section 6D (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 1, open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/compare/diy-privacy-policy-vs-professional-review", "/questions/do-i-need-a-privacy-policy", "/templates/collection-notice-template", "/products/privacy-policy-template-pack", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
