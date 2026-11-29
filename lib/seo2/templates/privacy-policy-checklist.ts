import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "privacy-policy-checklist",
  label: "Privacy policy checklist",
  title: "Privacy Policy Checklist for Australian Businesses",
  metaDescription: "A line-by-line privacy policy checklist built on APP 1.3 to 1.6 and the new automated decision rules, with a pre-publish review you can run in an afternoon.",
  h1: "A privacy policy checklist for Australian businesses, built on APP 1",
  intro: [
    "An Australian Privacy Principle 1 policy must be clearly expressed and up to date, must cover seven listed topics, and must be available free of charge in a form that suits the reader. This page turns those requirements into a checklist you can tick through against a draft, whether it was written by you, a lawyer or a template.",
    "The checklist is about the policy document itself. The short notice beside a form is a separate job, covered in our [collection notice template](/templates/collection-notice-template). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Who must have one, and what the law actually says",
      body: [
        "APP 1.3 requires an APP entity to have a clearly expressed and up-to-date policy about how it manages personal information. APP entities are private businesses with annual turnover above AU$3 million, plus smaller businesses caught by an exception, such as health service providers and businesses that trade in personal information. Our guide to [who the Privacy Act covers](/guides/privacy-act-small-business-australia) sets out the test. A business outside the Act has no APP 1 duty, but many publish a policy because platforms, insurers and larger clients ask for one.",
        "APP 1.2 sits behind the policy. It requires reasonable steps to put practices, procedures and systems in place so the business can comply with the principles and handle complaints. A policy that describes practices you do not follow is worse than a plain one that is true, because the policy is the first document a regulator or complainant reads.",
      ],
    },
    {
      h2: "The seven required topics",
      body: [
        "APP 1.4 lists the minimum content. Treat each row as a heading you must be able to point to in your document.",
      ],
      table: {
        caption: "What APP 1.4 requires a privacy policy to contain",
        head: ["APP 1.4 item", "What a good answer includes", "Common gap"],
        rows: [
          ["(a) Kinds of information collected and held", "Named categories: contact details, payment details, health or identity documents, photographs, CCTV, device data.", "Saying only \"personal information\" without naming categories."],
          ["(b) How it is collected and held", "Forms, calls, email, referrals, cameras, and where it is stored, such as cloud systems and paper files.", "Leaving out collection from third parties."],
          ["(c) Purposes", "Why each category is collected, used and disclosed.", "Purposes copied from another business."],
          ["(d) Access and correction", "A named contact, how to ask and how long you take to respond.", "A generic \"contact us\" with no address."],
          ["(e) Complaints", "Who handles them, the steps, and the next place to go if unresolved.", "No mention of the OAIC."],
          ["(f) Overseas disclosure", "A clear yes or no on whether you are likely to disclose overseas.", "Silence, because cloud tools were never counted."],
          ["(g) Countries", "The countries, if practicable to list them.", "Listing none when the software vendor is offshore."],
        ],
      },
    },
    {
      h2: "The automated decision rule from 10 December 2026",
      body: [
        "The Privacy and Other Legislation Amendment Act 2024 adds APP 1.7 to 1.9, commencing 10 December 2026. If a computer program makes a decision, or does something substantially and directly related to making one, the decision could reasonably be expected to significantly affect an individual's rights or interests, and personal information is used, the policy must say three things: the kinds of personal information used, the kinds of decisions made solely by the program, and the kinds where the program does a substantial part of the work.",
        "Examples in the Act include decisions that affect a person's rights under a contract and decisions about access to a significant service or support. A business that uses software to approve credit terms, screen job applicants or allocate appointments should inventory those tools before the date. Our page on [automated decision-making transparency](/privacy-reform/automated-decision-making-transparency) goes through the test in detail.",
      ],
    },
    {
      h2: "Availability, readability and keeping it current",
      body: [
        "APP 1.5 requires reasonable steps to make the policy available free of charge and in an appropriate form, and the Act's note says a website is the usual place. APP 1.6 adds that if someone asks for a copy in a particular form, such as a printout or accessible text, you take reasonable steps to supply it. Link the policy from the footer of every page and from every form.",
        "\"Up to date\" is where most policies fail. Add a review date, and re-read the policy each time you adopt a new software tool, open a new location, start a new marketing activity or change who stores your data. Keep earlier versions with their dates.",
      ],
    },
  ],
  checklistHeading: "Pre-publish review checklist",
  checklist: [
    "Confirm whether you are an APP entity, and write the reason in your records, even if the answer is a small business exception.",
    "Map the personal information you hold, by category, where it is stored and who can reach it.",
    "Check each of the seven APP 1.4 topics has its own heading and a specific, true answer.",
    "Name a real contact for access, correction and complaints, with an address someone reads daily.",
    "List every software supplier that stores or processes personal data, and decide whether any is offshore.",
    "Record any decisions made or driven by software, and add the APP 1.7 wording before 10 December 2026 if they affect people significantly.",
    "Read the policy aloud for plain language: a customer should follow it without a lawyer.",
    "Publish it on the website, link it from every form, and keep a printable version.",
    "Set a review date, and a trigger list: new tool, new service, new location, new supplier.",
  ],
  faqs: [
    {
      q: "How long should a privacy policy be?",
      a: "Long enough to cover the seven APP 1.4 topics accurately and no longer. For a small business with simple handling, two to four pages in plain language is typical. Length is not compliance, accuracy is.",
    },
    {
      q: "Can I copy a competitor's policy?",
      a: "Copying is risky. The policy must describe your own collection, storage, recipients and overseas use. A copied policy that names practices you do not follow, or omits ones you do, fails the test of being clearly expressed and accurate for your business.",
    },
    {
      q: "Does the policy need to mention cookies and website analytics?",
      a: "The Act does not name cookies, but if analytics or advertising tools collect personal information, that is a kind of information collected and a purpose, so it belongs under APP 1.4 (a) to (c). Many sites also disclose the overseas location of those tools.",
    },
    {
      q: "What happens if my policy is out of date?",
      a: "An inaccurate policy can breach APP 1.3 and can undermine your position in a complaint or OAIC inquiry. It is usually cheaper to review the policy on a schedule than to correct it after a complaint.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1, APP 1 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 1, open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/templates/collection-notice-template", "/questions/do-i-need-a-privacy-policy", "/privacy-reform/automated-decision-making-transparency", "/products/privacy-policy-template-pack", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
