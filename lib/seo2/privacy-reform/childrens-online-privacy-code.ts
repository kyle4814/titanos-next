import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "childrens-online-privacy-code",
  label: "The Children's Online Privacy Code",
  title: "Children's Online Privacy Code: Who Is Bound in Australia",
  metaDescription: "The Privacy Act requires an OAIC code on children's online privacy by 10 December 2026. See who it binds, the timeline and how an online business can prepare.",
  h1: "The Children's Online Privacy Code: who it binds and how to prepare",
  intro: [
    "The Privacy and Other Legislation Amendment Act 2024 requires the Information Commissioner to develop and register a Children's Online Privacy Code within 24 months of Royal Assent, which means by 10 December 2026. It is an APP code, so once registered it binds the entities it covers as a legal instrument, with breach treated as a breach of the Privacy Act.",
    "The Act fixes who is bound and how the code is built. The detail of what the code requires is for the Commissioner to settle through consultation, so this page separates what the statute says from what you must still check on the OAIC site.",
  ],
  sections: [
    {
      h2: "What the statute fixes",
      body: [
        "Section 26GC defines a child as an individual under 18. The code must set out how one or more of the Australian Privacy Principles are to be applied or complied with in relation to the privacy of children. It is limited to online privacy for children.",
        "The Commissioner must publish a draft, invite submissions for at least 60 days, consider them, and consult the eSafety Commissioner and the National Children's Commissioner before registering. The Commissioner may also consult children and bodies that represent them.",
      ],
    },
    {
      h2: "Who is bound",
      body: [
        "Under subsection 26GC(5), an APP entity is bound if it provides a social media service, a relevant electronic service or a designated internet service, all within the meaning of the Online Safety Act 2021, the service is likely to be accessed by children, and the entity is not providing a health service. An APP entity is also bound if the code itself names it or its class, and the code can name entities that are not bound.",
        "That means the code is about services, not about every business with a child as a customer. A swimming school that takes bookings from parents is not, on those facts, a social media service. A gaming app, a homework platform or a messaging tool aimed at teenagers is the type of service to examine. The Commissioner may issue written guidelines on when a service is likely to be accessed by children.",
        "Because the code binds APP entities, a business under the small business threshold that is not otherwise an APP entity is not bound by the statutory test. Check your status in our [comparison page](/compare/small-business-exemption-vs-app-entity).",
      ],
    },
    {
      h2: "Where the process stands",
      body: [
        "The OAIC consulted on an exposure draft of the code from 31 March to 5 June 2026 and says it will register the code by 10 December 2026. We could not retrieve the exposure draft text for this page, so the contents of the draft are not summarised here. Read the draft and final code on the OAIC site before you change a product.",
        "Registration is not the end of preparation. Penalties for breach flow through the tiers described on our page about [penalties and infringement notices](/privacy-reform/oaic-penalty-tiers-and-infringement-notices), and section 13G(1B) already says a court may consider whether the affected person is a child when judging seriousness.",
      ],
    },
    {
      h2: "Why a small online business should care now",
      body: [
        "Even if the code does not bind you, children's data raises sensitivity. Under the existing APPs you must collect only what is reasonably necessary, give a clear collection notice and take reasonable steps to secure the information. A parent or guardian often acts for a young child, and the OAIC's guidance on capacity to consent applies. Sorting this out early is cheaper than rebuilding a sign-up flow after registration.",
      ],
    },
  ],
  checklistHeading: "Preparation checklist",
  checklist: [
    "Confirm whether you are an APP entity, and record the basis for that answer.",
    "Decide whether your service is a social media service, relevant electronic service or designated internet service under the Online Safety Act 2021.",
    "Note whether children are likely to access it, using the OAIC's guidelines once published.",
    "List every item of personal information you collect from users under 18, and why.",
    "Remove any field you do not need to run the service for a child.",
    "Rewrite your collection notice in language a young person can follow.",
    "Check who can see children's data in your team and your vendors.",
    "Read the final code on the OAIC site as soon as it is registered.",
    "Set a date to review sign-up, settings and default privacy choices against the final code.",
  ],
  faqs: [
    {
      q: "When must the code be registered?",
      a: "Subsection 26GC(10) says within 24 months beginning on the day the Act received Royal Assent, which is 10 December 2024, so by 10 December 2026.",
    },
    {
      q: "Does it apply to a school or a clinic?",
      a: "The statutory test covers specific online services, and excludes entities providing a health service. A school is not automatically bound, but the code can name classes of entities, so read the final text.",
    },
    {
      q: "What is a child for the purpose of the Act?",
      a: "Under section 6(1) of the Privacy Act, as amended, a child is an individual who has not reached 18 years of age.",
    },
    {
      q: "Is the exposure draft the law?",
      a: "No. A draft has no legal force. The code takes effect only once registered by the Commissioner.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 4 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy Act 1988, section 26GC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Children's Online Privacy Code", url: "https://www.oaic.gov.au/privacy/privacy-registers/privacy-codes/childrens-online-privacy-code" },
    { label: "eSafety Commissioner (esafety.gov.au)", url: "https://www.esafety.gov.au/" },
  ],
  related: ["/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/templates/collection-notice-template", "/compare/small-business-exemption-vs-app-entity", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
