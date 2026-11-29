import type { Seo2Entry } from "@/lib/seo2/types";

const POLA = "https://www.legislation.gov.au/C2024A00128/latest/text";

const entry: Seo2Entry = {
  slug: "automated-decision-making-transparency",
  label: "Automated decisions and your privacy policy",
  title: "Automated Decisions and Your Privacy Policy by 2026",
  metaDescription: "From 10 December 2026 an APP entity's privacy policy must describe certain computer-made decisions. Who is caught, what the clause requires and how to prepare.",
  h1: "Automated decisions and your privacy policy: the 10 December 2026 rule",
  intro: [
    "From 10 December 2026, an organisation covered by the Privacy Act must put new information in its privacy policy if software makes, or does something substantially and directly related to making, a decision that could reasonably be expected to significantly affect a person, and it uses that person's personal information to do so. The rule is APP 1.7, inserted by the Privacy and Other Legislation Amendment Act 2024.",
    "It is a transparency rule, not a ban: you must say in the policy what kinds of information go in and what kinds of decisions come out. This page sets out who is caught, what the text requires, examples for a small business and a plan for the weeks before the start date.",
  ],
  sections: [
    {
      h2: "What the Act says",
      body: [
        "Clause 1.7 of Schedule 1 applies when three things are true. The entity has arranged for a computer program to make a decision, or to do a thing that is substantially and directly related to making a decision. The decision could reasonably be expected to significantly affect the rights or interests of an individual. And personal information about that individual is used in the operation of the program.",
        "When those conditions are met, clause 1.8 says the privacy policy must contain three things: the kinds of personal information used in the operation of those programs, the kinds of such decisions made solely by the operation of the programs, and the kinds of such decisions for which a thing substantially and directly related to the decision is done by the programs.",
        "Clause 1.9 adds definitions. Making a decision includes refusing or failing to make one. A decision can affect rights or interests whether the effect is good or bad. And it gives three examples of decisions that may affect rights or interests: a decision under an Act or legislative instrument to grant or refuse a benefit, a decision that affects rights under a contract, agreement or arrangement and a decision that affects access to a significant service or support.",
      ],
    },
    {
      h2: "Who it applies to, and from when",
      body: [
        "The new principle sits inside APP 1, so it binds APP entities. A business that is exempt as a small business operator, with turnover of AU$3 million or less and no exception, is not bound, unless it opts in. Our comparison of the [small business exemption and APP entity status](/compare/small-business-exemption-vs-app-entity) shows how to tell which you are.",
        "The commencement date is 10 December 2026, the day after the end of 24 months from Royal Assent on 10 December 2024. The Act says the amendment applies to decisions made after commencement, whether the arrangement to use the program, the use of the information or the acquisition of the information came before or after that date. Existing tools are therefore caught, not only new ones. Breach of APP 1.7 is also listed in section 13K, so it is a provision for which infringement notices can be issued.",
      ],
    },
    {
      h2: "What it might look like in a small business",
      body: [
        "The Act gives no list of tools, so the examples below are our reading, not the regulator's. They are illustrations of the questions to ask, and the answer in each case turns on the facts.",
      ],
      bullets: [
        "A tenancy application tool that scores or ranks applicants, where an agent then decides, may do a thing substantially and directly related to the decision about access to housing.",
        "Recruitment software that automatically screens out applicants may be making or substantially driving a decision about employment.",
        "A finance or buy-now-pay-later check that approves or refuses a customer automatically makes a decision affecting rights under a contract.",
        "A membership or booking system that automatically suspends an account for late payment makes a decision that could affect access to a service.",
        "A tool that only drafts a reply, tags a lead or schedules a call probably does not affect rights or interests in the required way.",
      ],
    },
    {
      h2: "Is human review a way out?",
      body: [
        "Not automatically. The text covers decisions made by a program and also a thing done by a program that is substantially and directly related to a decision. A person approving a program's recommendation may still leave its output in that category. Whether a workflow is in or out depends on how much the human changes the outcome, so ask a privacy lawyer about borderline cases and do not assume an added click removes the duty.",
      ],
    },
    {
      h2: "What to write in the policy",
      body: [
        "Keep it short, specific and true. For each automated process that is caught, name the kinds of personal information used, such as identity details, payment history or application answers, and describe the kind of decision and whether the program makes it alone or does something substantially and directly related to it. Avoid vague statements such as \"we may use technology to improve services\", which tell the reader nothing and will not satisfy the clause. Keep the wording consistent with your [collection notices](/templates/collection-notice-template) and the rest of the policy.",
      ],
    },
  ],
  checklistHeading: "Preparation checklist before 10 December 2026",
  checklist: [
    "Confirm whether you are an APP entity, using the section 6D test and the exceptions.",
    "List every tool that scores, ranks, approves, refuses, flags or routes people: hiring, credit, bookings, support, fraud and marketing.",
    "For each tool, record whether personal information about the individual goes in.",
    "Ask what each tool's output decides or drives, and whether it could significantly affect the person's rights or interests.",
    "Record whether the program decides alone or does a thing substantially and directly related to a human decision.",
    "Ask each vendor in writing what data its tool uses and how it reaches a result, and keep the answers.",
    "Draft the policy wording from the three clause 1.8 headings, with plain examples of each kind of decision.",
    "Publish the updated policy before the start date and keep the earlier version dated and archived.",
    "Set a trigger to re-check this list whenever you adopt a new tool or change how an existing one is used.",
    "Have a lawyer review any process that decides about credit, employment, housing or access to a service.",
  ],
  faqs: [
    {
      q: "Does this rule ban automated decisions?",
      a: "No. It requires disclosure in the privacy policy. It does not restrict what software you use, although other laws such as discrimination and consumer law continue to apply.",
    },
    {
      q: "Does it apply if I am exempt as a small business?",
      a: "Not unless you are an APP entity or have opted in under section 6EA. The rule is part of APP 1, which binds APP entities. If you are close to the AU$3 million turnover threshold, plan for it.",
    },
    {
      q: "Does a chatbot or an AI writing tool count?",
      a: "Only if it makes or substantially drives a decision that could significantly affect a person and uses their personal information. A tool that writes a draft email does not on those facts, but a tool that decides who gets a refund or an interview might.",
    },
    {
      q: "What is the penalty for getting it wrong?",
      a: "The Act lists APP 1.7 in section 13K, so the OAIC can issue an infringement notice or a compliance notice for a breach, and more serious interferences with privacy can attract civil penalties. The amounts are in sections 13G, 13H and the infringement notice provisions.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, section 2 and Schedule 1 Part 15 (legislation.gov.au)", url: POLA },
    { label: "Privacy Act 1988, Schedule 1 APP 1 and section 13K (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 1, APP 1 open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
    { label: "OAIC: guidance on privacy and the use of commercially available AI products", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products" },
  ],
  related: ["/products/privacy-adm-wording-guide", "/products/privacy-policy-template-pack", "/questions/do-i-need-a-privacy-policy", "/compare/small-business-exemption-vs-app-entity", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
