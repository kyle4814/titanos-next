import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "do-i-need-a-privacy-policy",
  label: "Do I need a privacy policy?",
  title: "Do I Need a Privacy Policy for My Small Business?",
  metaDescription: "Yes if the Privacy Act covers you, and often even if it does not. How to tell, what the policy must contain under APP 1.4, and where to publish it.",
  h1: "Do I need a privacy policy for my small business?",
  intro: [
    "You must have a privacy policy if the Privacy Act 1988 covers your business, because Australian Privacy Principle 1.3 requires every APP entity to have a clearly expressed and up-to-date policy about how it manages personal information. If you are genuinely exempt, the Act does not require one, but you will probably want one anyway, because platforms, clients and payment providers commonly ask for it.",
    "The practical question is therefore whether you are covered, and the answer surprises more people than it should. This page gives the three-question test, the contents the law requires, where to publish the policy and what to do if you are exempt.",
  ],
  sections: [
    {
      h2: "The three-question test",
      body: [
        "Start with turnover. A business with annual turnover of more than AU$3 million is outside the small business exemption in section 6D, and once a business has a completed financial year above that figure it does not regain the exemption by shrinking. If you are under the threshold, the exemption can still be lost, so ask two more questions.",
      ],
      bullets: [
        "Do you provide a health service and hold health information? That includes physiotherapy, counselling, naturopathy, personal training with injury assessments and many allied health roles. If yes, you are covered whatever your size.",
        "Do you disclose personal information to anyone for a benefit, service or advantage, or are you paid or rewarded to collect it from someone else? Selling a customer list, trading leads or running a data matching arrangement can all put you in this category.",
        "Are you a contracted service provider for a Commonwealth contract, a credit reporting body, or related to a larger body corporate? Each of those removes the exemption too.",
      ],
    },
    {
      h2: "What the policy must say",
      body: [
        "APP 1.4 sets the minimum contents. The policy must say what kinds of personal information you collect and hold, how you collect and hold it, and why you collect, hold, use and disclose it. It must explain how a person can access and correct their information, how they can complain about a breach of the principles and how you will deal with the complaint. And it must say whether you are likely to disclose information to overseas recipients and, if so and if practicable, in which countries.",
        "APP 1.5 requires you to take reasonable steps to make the policy available free of charge and in an appropriate form, which for most businesses means a link in the website footer. If someone asks for a copy in another form, such as a printout, APP 1.6 requires reasonable steps to give it to them in that form.",
        "From 10 December 2026 the policy of an APP entity must also describe certain decisions made by computer programs, where the decision could reasonably be expected to significantly affect an individual and their personal information is used. Our page on [automated decisions and your privacy policy](/privacy-reform/automated-decision-making-transparency) explains the rule.",
      ],
    },
    {
      h2: "What happens if you do not have one",
      body: [
        "For a covered business, a missing or deficient policy is a breach of APP 1.3 or 1.4. Section 13K lists those two principles among the provisions for which the OAIC can issue an infringement notice or a compliance notice, so this is one of the more direct and visible ways to run into the regulator. A policy is also the first document the OAIC, a complainant or a larger client will ask for after an incident.",
        "A policy that describes practices you do not follow gives you no protection and can be used against you if a complaint is made. Accuracy matters more than length.",
      ],
    },
    {
      h2: "If you are exempt, should you still publish one?",
      body: [
        "Usually yes. Payment providers, advertising platforms, analytics tools, app stores and marketplaces often make a privacy policy link a condition of using their service, so check the terms of each platform you rely on. Larger customers and government buyers ask for one during procurement, and an exempt business can choose to be treated as an organisation under section 6EA of the Act if it wants to show a recognised standard.",
        "A short, true policy takes an afternoon. It should list what you actually collect, who you share it with, how long you keep it and how to contact you. Pair it with a collection notice at each form, and your [collection notice template](/templates/collection-notice-template) shows how.",
      ],
    },
    {
      h2: "Common mistakes",
      body: [
        "The most common is copying a generator's output without checking it against what the business does, so the policy promises a data retention period nobody follows or lists a mailing platform you never use. Others are leaving the policy undated, forgetting to update it when you add a tool, hiding it where customers cannot find it and writing in a way that a reader cannot understand. The Act asks for a clearly expressed policy, which is a plain-English standard.",
      ],
    },
  ],
  checklistHeading: "Privacy policy checklist",
  checklist: [
    "Test your business against turnover, health information, benefit-for-disclosure and the other section 6D exceptions, and note the answer.",
    "List what personal information you collect, where it is stored and who can see it.",
    "Write the policy in plain English covering each APP 1.4 matter, in the order of the list.",
    "Name an actual person or mailbox for access, correction and complaints, and say how quickly you respond.",
    "State whether you disclose information overseas, including through cloud tools, and name the countries if practicable.",
    "Publish the policy in the footer of every page and at every form, free of charge.",
    "Date the policy and keep each earlier version.",
    "Check that the policy matches what you do, and fix the practice or the wording, not just the page.",
    "Review it every year and whenever you add a supplier, a tool or a new use of the data.",
    "If you use computer programs to make decisions about people, add the required description before 10 December 2026.",
  ],
  faqs: [
    {
      q: "Is a privacy policy a legal requirement for every Australian business?",
      a: "No. The Privacy Act requires one of APP entities, which excludes most businesses with turnover of AU$3 million or less unless an exception applies. Other contracts and platform terms may still require one.",
    },
    {
      q: "Can I use a free online generator?",
      a: "You can start with one, but a generator cannot know what you collect or who you share it with. Edit it until every statement is true, and check it covers the APP 1.4 matters.",
    },
    {
      q: "Do I need a policy if I only collect names and emails?",
      a: "If you are an APP entity, yes. Names and email addresses are personal information, and the policy requirement does not depend on how much you collect. If you are exempt, it is not required by the Act but is still sensible.",
    },
    {
      q: "Where should the policy go on my website?",
      a: "A link in the footer of every page, plus a link beside each form that collects personal information. APP 1.5 asks for reasonable steps to make it available free of charge and in an appropriate form.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 6D, section 13K and Schedule 1 APP 1 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 1, APP 1 open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/guides/privacy-act-small-business-australia", "/products/privacy-policy-template-pack", "/templates/collection-notice-template", "/compare/small-business-exemption-vs-app-entity", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
