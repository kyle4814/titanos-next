import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-scoping-your-environment",
  label: "Scoping your environment",
  title: "Essential Eight Scoping: What Is In Your Environment",
  metaDescription: "How to decide what is in scope for an Essential Eight assessment, what to list, how to write a scope statement and what evidence supports your boundary.",
  h1: "Scoping your environment for the Essential Eight",
  intro: [
    "Scope is the list of systems an Essential Eight assessment covers. Everything in scope has to meet the target maturity level, and anything left out has to be left out for a stated reason. Getting this list right comes before any technical work, because a vague scope produces either wasted effort or an assessment that does not hold up.",
    "ASD's assessment guidance asks the assessed organisation to define the scope and the assessor to test within it. This page explains what to include, how to record the boundary and how to keep it honest. Read ASD's current documents for the formal wording. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What belongs in scope",
      body: [
        "Start from the data and the people, not the equipment. List what matters to the business: client records, financial systems, email, the website, payment processing. Then list every system that stores, processes or reaches that data. That includes laptops and desktops, servers, network equipment, phones used for sign-in, and online services you rent.",
        "Cloud services are in scope because your accounts and your data sit there, even though the provider runs the infrastructure. You are responsible for how your accounts are secured, who has access and which settings are on.",
      ],
      bullets: [
        "Workstations and laptops used for work.",
        "Servers, on site or hosted.",
        "Network devices such as routers and firewalls you manage.",
        "Mobile devices that hold business email or approve sign-ins.",
        "Online services that hold your data or let staff sign in.",
      ],
    },
    {
      h2: "What can be left out, and how",
      body: [
        "Scope can be narrower than the whole business, but the exclusion has to make sense. A separate network that holds no business data and has no path to your main systems can reasonably be left out. A device that is on the main network cannot be excluded because it is inconvenient.",
        "For every exclusion, write down what it is, why it is excluded and what keeps it separate. An assessor will test the separation, so be sure it is real. A drawing of segmentation that the network does not match is worse than no exclusion at all.",
      ],
    },
    {
      h2: "Writing the scope statement",
      body: [
        "A good scope statement fits on one or two pages. It names the business and the people who own it, the date, the target maturity level and the version of the model used. It then lists the systems in scope by category, with counts, and lists exclusions with reasons. It names who owns each control.",
        "Date it and keep every version. When the business adds a system, the scope statement changes, and an out-of-date scope is the usual reason evidence fails to line up with what an assessor finds.",
      ],
    },
    {
      h2: "Building the inventory",
      body: [
        "An inventory is the evidence behind the scope. For devices, export the list from your management tool or identity provider rather than typing it. For services, list each one with an owner and the sign-in method. For software, list what is installed and who approved it. Compare the lists with reality by walking through the office and asking staff what they use, because unapproved tools are the most common gap.",
        "Link each item to the controls that apply to it. A laptop is relevant to patching, application control and administrator rights, while a cloud account is relevant to multi-factor authentication and backups. See [how ASD assesses evidence](/essential-eight/controls/how-asd-assesses-essential-eight-evidence) for what makes an inventory convincing.",
      ],
    },
    {
      h2: "Keeping scope current",
      body: [
        "Review the scope when something changes: a new office, a new cloud service, a merger, a new supplier with access to your systems. A quarterly check is enough for most small businesses. Treat each review as a chance to remove tools you no longer use, since a smaller environment is cheaper to defend.",
      ],
    },
  ],
  checklistHeading: "Scoping checklist",
  checklist: [
    "List the data that matters most, such as client records, financial data and email.",
    "List every system that stores, processes or reaches that data.",
    "Include rented cloud services and the accounts staff use to sign in.",
    "Export device lists from your management tool instead of typing them.",
    "Ask staff what tools they use that are not on the list.",
    "Decide which systems, if any, can be excluded and write the reason for each.",
    "Check that each exclusion is separated in practice and not only on paper.",
    "Write a one or two page scope statement with the target level and model version.",
    "Assign an owner to each control.",
    "Review the scope every quarter and whenever something major changes.",
  ],
  faqs: [
    { q: "Can I scope only part of my business?", a: "Yes, if the boundary is real and documented. Many organisations scope the systems that handle sensitive data first and extend later. State clearly that the assessment covers only that scope." },
    { q: "Are my suppliers in scope?", a: "Services you rely on that hold your data or accept your sign-ins are in scope as part of your environment. The supplier's own internal systems are not yours to assess, but you can ask for their security assurances." },
    { q: "Who decides the scope?", a: "The business being assessed defines it, and an assessor tests within it and may question exclusions that look unreasonable. See ASD's assessment process guide for the formal process." },
    { q: "Does a bigger scope cost more?", a: "Generally yes, since more devices and services mean more to patch, manage and evidence. A well-reasoned smaller scope is a valid way to start. See [cost drivers](/essential-eight/controls/essential-eight-cost-for-small-business)." },
  ],
  sources: [
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/how-asd-assesses-essential-eight-evidence", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
