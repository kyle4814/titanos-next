import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "diy-privacy-policy-vs-professional-review",
  label: "DIY privacy policy or professional review",
  title: "DIY Privacy Policy or Professional Review?",
  metaDescription: "A privacy policy you write yourself compared with one a specialist reviews: what APP 1 requires, where DIY drafts go wrong, and when a review pays off.",
  h1: "DIY privacy policy or professional review: which fits your business?",
  intro: [
    "If the Privacy Act covers your business, the policy has to be accurate, current and complete against a fixed list of contents. Writing it yourself is allowed and often sensible for a very small, simple business. A professional review earns its fee when the policy has to describe things you cannot easily see yourself, such as which software sends data overseas or whether you hold sensitive information.",
    "This page compares the two routes against Australian Privacy Principle 1 and gives a short test for choosing. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the law asks of the policy itself",
      body: [
        "Australian Privacy Principle 1.3 says an APP entity must have a clearly expressed and up-to-date policy about how it manages personal information. APP 1.4 then lists what it must contain: the kinds of information you collect and hold, how you collect and hold it, why, how people can access and correct it, how they can complain, whether you are likely to disclose it overseas, and if so the countries where it is practicable to name them.",
        "The policy is also tied to your practice. APP 1.2 requires reasonable steps to put practices, procedures and systems in place so the business complies with the principles and can handle complaints. A policy that reads well but describes a business you do not run fails that test. Section 13K makes a breach of APP 1.3 or 1.4 a civil penalty provision for which infringement notices can be issued, with a maximum of 200 penalty units. A business that is a small business operator under section 6D, and is not caught by one of the exceptions, is outside these rules.",
      ],
    },
    {
      h2: "The two routes side by side",
      body: ["The comparison below assumes the Act applies to you. The right-hand column describes what a review of your own draft should deliver, not a rewrite from nothing."],
      table: {
        caption: "Self-written privacy policy compared with a professional review of the policy",
        head: ["Question", "Writing it yourself", "Professional review"],
        rows: [
          ["Where the content comes from", "Your memory of what the business does, plus a template or another firm's policy.", "A structured look at your forms, software, suppliers and website tags, then a policy written from what is found."],
          ["Accuracy against APP 1.4", "Depends on knowing every collection point and tool in the business.", "Each of items (a) to (g) is checked against evidence."],
          ["Overseas disclosure", "Often the gap, because the owner may not know where a supplier stores or processes data.", "Suppliers are listed and the likely countries are checked against their terms."],
          ["Sensitive information", "Easy to miss, for example health details in booking notes or photos in a job file.", "Flagged, with the consent and handling points that APP 3.3 expects."],
          ["Keeping it current", "Relies on you remembering to revise it when a tool changes.", "A review gives a dated baseline, and a change-triggered update is a separate service."],
                 ],
      },
    },
    {
      h2: "Where a self-written policy usually drifts",
      body: ["These are patterns to check in your own draft. None of them needs legal training to spot once you look for it."],
      bullets: [
        "It copies another firm's wording, so it names software, retention periods or complaint paths that are not yours.",
        "It lists the data collected on day one and misses the booking system, analytics tag, chat widget or reminder app added later.",
        "It says nothing about overseas recipients, or says none, while a cloud supplier stores records offshore.",
        "It promises that information is deleted after a set time, with no process behind the promise. APP 11.2 does require reasonable steps to destroy or de-identify information you no longer need, so the promise must match what happens.",
        "It will need an extra section from 10 December 2026 if the business uses automated decision-making that significantly affects people, and nobody has asked the question yet.",
      ],
    },
    {
      h2: "What a good review adds",
      body: [
        "A useful review starts with a map of the data, not with the policy. The reviewer follows personal information from the first form to the last supplier and then reads your policy against that map and APP 1.4. Direct marketing is checked against APP 7, and any health or other sensitive information against APP 3.3 and APP 11.",
        "A review cannot fix a practice by editing words. If the map shows information held for years with no reason, the answer is a retention rule, not a clever sentence. Good reviews end with a short list of practice changes.",
      ],
    },
    {
      h2: "When DIY is a fair choice",
      body: [
        "A sole trader who collects a name, phone number and address for each job, holds nothing sensitive, uses no tracking tags and sends nothing overseas can reasonably write a short policy from the APP 1.4 list and keep it honest.",
        "A review is the better route when you hold health information, take payments online, use several cloud tools, sell to government, or are nearing AU$3 million in turnover. Those are the cases where the APPs apply, the data is spread across suppliers and a mistake is hardest to see from the inside. Our [free privacy policy audit](/free-audit) is a no-cost first look, and [Privacy Care](/privacy-care) covers online stores that want the policy kept in step with their apps.",
      ],
    },
  ],
  checklistHeading: "How to choose and what to do next",
  checklist: [
    "Confirm whether the Act applies to you using the section 6D turnover test and the exceptions, and write the answer down.",
    "List every place personal information enters the business: forms, calls, email, booking, payment and job apps.",
    "List every supplier that stores or processes that information, and where each says it holds data.",
    "Mark anything sensitive, such as health details, and note who can see it.",
    "Read your draft against APP 1.4 items (a) to (g) and tick each one only if you can point to evidence, including a monitored complaints address.",
    "Compare retention statements with what really happens to old records, and fix the practice or the wording.",
    "Decide using the test above: DIY with a second reader, or a professional review.",
    "Publish the policy, link it from your site footer and your forms, and note the publication date.",
    "Diarise a review for the next software change and for 10 December 2026.",
  ],
  faqs: [
    {
      q: "Can I be penalised for a policy that is simply out of date?",
      a: "APP 1.3 requires an up-to-date policy, and section 13K makes a breach of APP 1.3 or 1.4 a civil penalty provision for which infringement notices can be issued. That applies to an APP entity, not to a business that is exempt as a small business operator.",
    },
    {
      q: "Does a professional review make my business compliant?",
      a: "No. It checks your policy against the law and your real practices and tells you where they differ. Compliance also depends on what you do afterwards, including security, access requests and breach handling.",
    },
    {
      q: "Is a policy template the same as a DIY policy?",
      a: "A template is a starting structure for a DIY draft. It only works if you replace every general statement with a fact about your business. Our [privacy policy template pack](/products/privacy-policy-template-pack) is built for that fill-in approach.",
    },
    {
      q: "Do exempt small businesses need a policy at all?",
      a: "The Act does not require one, but clients, platforms and insurers often ask for one, and a short honest policy is a sensible habit. Our page on [whether you need a privacy policy](/questions/do-i-need-a-privacy-policy) sets out the tests.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988: Australian Privacy Principles 1, 3, 7 and 11, and sections 6D and 13K (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 1, open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/questions/do-i-need-a-privacy-policy", "/compare/privacy-policy-generator-vs-tailored-policy", "/privacy-reform/automated-decision-making-transparency", "/templates/collection-notice-template", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
