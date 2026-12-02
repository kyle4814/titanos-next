import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-evidence-register-template",
  label: "Essential Eight evidence register",
  title: "Essential Eight Evidence Register Template",
  metaDescription: "A register template for recording evidence against each Essential Eight control, so an assessor sees what is in place, where it is shown and when it was checked",
  h1: "An Essential Eight evidence register template for Australian organisations",
  intro: [
    "An Essential Eight evidence register is one table that lists each of the eight mitigation strategies, the maturity level you claim for it, the evidence that supports the claim and the date someone last checked. It turns a long conversation with an assessor into a short one.",
    "ASD publishes the Essential Eight and the maturity model, and its assessment process guide sets out how an assessor works through each control. This template is a starting structure that follows that approach. It is general information and does not replace the ASD documents.",
  ],
  sections: [
    {
      h2: "What an assessor looks for",
      body: [
        "The Essential Eight Maturity Model describes requirements at each maturity level for each of the eight strategies: application control, patching applications, configuring Microsoft Office macro settings, user application hardening, restricting administrative privileges, patching operating systems, multi-factor authentication and regular backups. ASD's assessment guidance asks the assessor to test whether a control is implemented and effective across the systems in scope, using observed evidence and not only a statement from the owner.",
        "That is why the register records where the evidence sits and who produced it. A claim with no evidence is treated as not implemented.",
      ],
    },
    {
      h2: "Columns for the register",
      body: [
        "Keep one row per control and per scope, such as workstations, servers or the Microsoft 365 tenant. Use the columns below.",
      ],
      table: {
        caption: "Essential Eight evidence register columns",
        head: ["Column", "What to record", "Why"],
        rows: [
          ["Control and scope", "Strategy name and the systems it covers", "Controls apply per system set"],
          ["Target maturity level", "The level you aim for", "Sets the bar for the test"],
          ["Requirement", "The model requirement you are claiming", "Ties evidence to the text"],
          ["Evidence", "Screenshot, export or report, with file name", "Lets the assessor re-check"],
          ["Source system", "Where the evidence came from", "Shows it is not hand typed"],
          ["Produced by and date", "Person and date", "Shows currency"],
          ["Gaps and exceptions", "Devices or users not covered, with approval", "Honest coverage"],
          ["Next review", "Date to check again", "Stops decay"],
        ],
      },
    },
    {
      h2: "Evidence that holds up",
      body: [
        "Prefer evidence exported from the system itself, such as a policy export, a device compliance report or a log extract, over a hand written summary. Capture the date and the scope in the file, so the assessor can see which devices were counted.",
        "Record exceptions openly. An approved exception with a reason and an end date is far better than a gap the assessor finds on their own. Where you rely on a compensating control, describe it and say which requirement it answers.",
      ],
    },
    {
      h2: "Mistakes that make a copied register fail",
      body: [
        "A register copied from a vendor often claims the highest maturity level for every row and lists no exceptions. It also tends to point to policy documents rather than to settings in live systems, and it is rarely refreshed after the first review.",
      ],
      bullets: [
        "Claiming a level for the whole business when only part of it was tested.",
        "Using screenshots with no date or no system name visible.",
        "Counting a control as done when it applies to staff devices but not to servers.",
        "Letting the register drift while systems change.",
      ],
    },
  ],
  checklistHeading: "Register set up checklist",
  checklist: [
    "Read the current ASD Essential Eight maturity model and note the requirements at your target level.",
    "Define the scope: which systems, users and locations the register covers.",
    "Create one row per strategy per scope.",
    "Record the target maturity level for each row.",
    "Attach exported evidence from the live system and note the file name.",
    "Record who produced the evidence and the date.",
    "List every gap or exception with an owner and an end date.",
    "Set a review date for each row and diarise it.",
    "Have someone other than the control owner spot check three rows.",
    "Store the register where the assessor and your insurer can be given access.",
  ],
  faqs: [
    {
      q: "Is an evidence register required by law?",
      a: "No, but some customers, government contracts and insurers ask for Essential Eight evidence, and a register is the simplest way to organise it.",
    },
    {
      q: "Do I need to reach maturity level three?",
      a: "Not necessarily. ASD recommends organisations aim for the level that fits their risk. Most small businesses start with level one and record their gaps honestly.",
    },
    {
      q: "Who should keep the register?",
      a: "The person who owns IT security keeps it, and the owners of each control supply the evidence. A second person should check it.",
    },
    {
      q: "Can I use screenshots?",
      a: "Yes, if they show the setting, the system name and the date. Exports are stronger because they list scope as well.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Essential Eight assessment process guide (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD: Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/templates/essential-eight-self-assessment-checklist", "/essential-eight/controls/how-asd-assesses-essential-eight-evidence", "/essential-eight/controls/maturity-level-one-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
