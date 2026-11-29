import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "automated-decision-tool-register",
  label: "Building an automated decision tool register",
  title: "Automated Decision Tool Register for a Small Business",
  metaDescription: "Find and record the software that makes or drives decisions about people, ready for the 10 December 2026 privacy policy rule. Includes vendor questions.",
  h1: "Building a register of automated decision tools before 10 December 2026",
  intro: [
    "The new privacy policy rule only helps you if you know which of your tools it touches. A register is a single table, kept by one person, that lists each system using personal information to make or drive a decision about a customer, applicant or employee. This page shows how to build one in an afternoon.",
    "It is the practical companion to our explainer on [automated decisions and your privacy policy](/privacy-reform/automated-decision-making-transparency), which covers what APP 1.7 to 1.9 say. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Where decisions hide",
      body: [
        "Owners usually name the obvious tools and miss the quiet ones. Walk through each function and ask what software touches a person's outcome.",
      ],
      bullets: [
        "Hiring: applicant tracking systems that rank or filter résumés, and online skills tests that score candidates.",
        "Credit and payments: buy now pay later checks, account approval, and fraud tools that block a card or account.",
        "Tenancy and property: screening platforms that score rental applicants.",
        "Customer service: systems that decide who is refunded, who gets priority or whose account is suspended.",
        "Marketing and pricing: tools that decide eligibility for an offer, a discount or a membership tier.",
        "Insurance and health admin: eligibility, triage or claim sorting tools, noting health service providers carry extra obligations.",
      ],
    },
    {
      h2: "The columns that matter",
      body: [
        "Each row should answer the questions in the text of APP 1.7 and 1.8, in the same order. Name the tool and its supplier. State the decision it makes or supports. Record the kinds of personal information used. Say whether the program decides alone or does a thing substantially and directly related to a decision a person makes. Record who in your business reviews the output and how often. Add the date you last checked the vendor's description.",
        "Keep the language at the level of kinds, because that is what the privacy policy must state. You do not need to publish the vendor's model or code.",
      ],
    },
    {
      h2: "Questions to put to a vendor",
      body: [
        "Ask in writing and keep the replies. What personal information does the tool take in, and does it add inferred information? Does it produce a score, a ranking, a yes or no, or a suggestion? Can a human override it, and does the supplier log when they do? Where is data stored, including any overseas disclosure that engages APP 8? Does the supplier train its own models on your customers' data? Vendors often answer in marketing terms, so ask for the one paragraph you can adapt for your policy.",
        "If a supplier will not describe what its tool does with personal information, treat that as a risk in itself and consider whether the tool is worth keeping.",
      ],
    },
    {
      h2: "Deciding what is in scope",
      body: [
        "Use the three limbs of APP 1.7. Is a computer program making a decision, or doing something substantially and directly related to it? Could the decision reasonably be expected to significantly affect the person's rights or interests, including by affecting their rights under a contract or their access to a significant service? Is personal information about that person used? Where all three are yes, the tool goes in the policy. Where it is unclear, write the reasoning in the register so a lawyer can review it quickly.",
        "Re-run this exercise whenever you add a tool. The rule applies to decisions made after commencement even when the tool was bought earlier.",
      ],
    },
  ],
  checklistHeading: "Build the register in order",
  checklist: [
    "Pick one owner for the register and set a review date every six months.",
    "Export the list of software subscriptions from your accounts system.",
    "Mark every tool that touches customers, applicants or staff.",
    "For each marked tool, write the decision it makes or supports in one plain sentence.",
    "Record the kinds of personal information it uses, not the field names.",
    "Note whether the tool decides alone or supports a human decision.",
    "Send the vendor questions and file the replies against the row.",
    "Apply the three limbs of APP 1.7 and mark each row in scope, out of scope or to be reviewed.",
    "Turn the in-scope rows into short policy wording and publish it before 10 December 2026.",
    "Add a step to your tool purchase process that creates a register row before sign-up.",
  ],
  faqs: [
    {
      q: "Is a register required by law?",
      a: "No. The law requires policy content, not a register. A register is simply the easiest way to produce accurate content and show you took reasonable care.",
    },
    {
      q: "How detailed should the policy wording be?",
      a: "Detailed enough to name the kinds of information, the kinds of decisions and whether the program decides alone or supports a decision. It need not reveal the logic of the tool.",
    },
    {
      q: "Do spreadsheets and basic rules count as a computer program?",
      a: "The Act says computer program without defining it further. If an automated rule refuses or approves people using their personal information, ask a lawyer rather than assuming it is out of scope.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy Act 1988, Schedule 1, APP 1 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: guidance on privacy and the use of commercially available AI products", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products" },
  ],
  related: ["/privacy-reform/automated-decision-making-transparency", "/privacy-reform/privacy-amendment-act-2024-overview", "/templates/collection-notice-template", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
