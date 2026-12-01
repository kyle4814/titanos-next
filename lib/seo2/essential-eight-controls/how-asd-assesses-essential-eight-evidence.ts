import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";
const GUIDE = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide";
const FAQ = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-faq";

const entry: Seo2Entry = {
  slug: "how-asd-assesses-essential-eight-evidence",
  label: "How assessors judge evidence",
  title: "How Essential Eight Evidence Is Assessed (ASD Guide)",
  metaDescription: "How ASD's assessment guide expects Essential Eight evidence to be rated: four quality grades, sampling, outcomes, exceptions and an evidence register.",
  h1: "How ASD says Essential Eight evidence is assessed",
  intro: [
    "ASD publishes an Essential Eight assessment process guide, along with a report template and a toolkit, that tells assessors how to test each control. Its central idea is that evidence has a quality, and an assessor should use the highest quality that is reasonably practicable. A policy that says you have application control is poor evidence; an assessor trying to run an unapproved program and being blocked is excellent evidence.",
    "This page walks through what the guide says, so a business can prepare for an assessment by an insurer, a client or an independent assessor. It is guidance on reading ASD's published document, not a substitute for the document, and it pairs with the [self-assessment checklist](/templates/essential-eight-self-assessment-checklist) and the [comparison of self-assessment and independent assessment](/compare/essential-eight-self-assessment-vs-independent-assessment).",
  ],
  sections: [
    {
      h2: "The four grades of evidence",
      body: [
        "The guide defines four levels and gives its own examples. Understanding them tells you what to collect before anyone asks.",
      ],
      table: {
        caption: "Evidence quality levels in ASD's Essential Eight assessment process guide",
        head: ["Grade", "What it is", "Example from the guide"],
        rows: [
          ["Excellent", "Testing the control with a simulated activity", "Trying to run a test application to check application control rulesets"],
          ["Good", "Reviewing configuration through the system's own interface", "Opening the policy screen of a management console"],
          ["Fair", "Reviewing a copy of the configuration", "Reports or screenshots of settings"],
          ["Poor", "A policy or verbal statement of intent", "A document that mentions the control, or an interview"],
        ],
      },
    },
    {
      h2: "Tools beat interviews, and samples have to represent the fleet",
      body: [
        "The guide states that assessing by interviews, reports and screenshots will always be inferior to assessing with scripts and tools, because tools can check many machines at once and find problems a person would miss. If the system has no adequate tools, an assessor may bring their own, with the system owner's approval.",
        "Sample sizes are agreed with the system owner, with the aim of testing a reasonable representative sample of workstations including laptops, servers and network devices. A sample made only of the machines you tidied last week is the quickest way to lose an assessor's trust. Any limits on sampling or technical testing have to be written into the report.",
      ],
    },
    {
      h2: "The stages and the outcomes",
      body: [
        "An assessment has four stages: planning and preparation, scoping and choosing an approach, assessing the controls, and writing the security assessment report. The target level is agreed first, and the guide says that an owner who has not previously shown level one should not begin at level two.",
        "Each control receives one of seven outcomes: not assessed, effective, alternate control, ineffective, no visibility, not implemented or not applicable. The outcome called no visibility records that the assessor could not see how a control is implemented, so missing evidence is treated as a finding, not as a pass.",
        "To claim a mitigation strategy, every control within it must be effective or an alternate control. If one is ineffective, the owner cannot claim that maturity level. The guide also says risk acceptance cannot justify skipping a whole strategy such as application control or multi-factor authentication.",
      ],
    },
    {
      h2: "Exceptions and compensating controls",
      body: [
        "Exceptions are allowed only through a formal process that an appropriate authority accepts. The guide gives two worked examples: one organisation kept a well-managed exception with strong compensating controls and was still able to reach its target, and another did not manage its exception or add compensating controls and was precluded.",
        "Compensating controls must give protection equivalent to what the Essential Eight recommends against the same level of attacker. Write down the exception, the reason, the compensating control, who accepted it and when it will be reviewed, so the assessor reads a managed decision rather than a surprise.",
      ],
    },
    {
      h2: "Building an evidence register",
      body: [
        "A register is a single table with one row per control requirement: the requirement text, the system it applies to, the evidence you hold, its grade, the date it was captured and the owner. Prefer evidence from the top two grades, and keep the output of the scan or script, not just a screenshot of its summary.",
        "Where a control depends on time, such as patching within 48 hours or a restore test within a year, the register needs dated records over several months. The guide advises looking at the date and time stamps and the scope of earlier scans, so a single clean scan the week before the assessment shows less than a history.",
      ],
    },
  ],
  checklistHeading: "Prepare your evidence",
  checklist: [
    "Agree the target maturity level and the systems in scope in writing before any testing.",
    "Create a register with one row per requirement in the maturity model for that level.",
    "For each row, find the best evidence you can: a live test first, then a console review, then exports.",
    "Keep scan and script output with date stamps, not only summary screenshots.",
    "Choose a sample of laptops, servers and network devices that reflects how the fleet really looks, including the awkward ones.",
    "Run an application control or macro test yourself and note the result.",
    "List every exception with its reason, compensating control, approver and review date.",
    "Collect the dated history for time-based controls such as patching and restore exercises.",
    "Mark anything you cannot see as no visibility and fix it before the assessor finds it.",
    "Store the register and exports somewhere access-controlled, and update it after each change.",
  ],
  faqs: [
    { q: "Does ASD certify businesses against the Essential Eight?", a: "The guide describes assessors, system owners and a report template, but it does not describe ASD issuing a certificate to businesses. Treat an assessment as a documented opinion by an assessor at a point in time, and ask who is doing it and what credentials they hold." },
    { q: "Is a screenshot acceptable evidence?", a: "It is fair evidence in ASD's grading, the third of four levels. It can support a claim, but an assessor will prefer reviewing the live console or testing the control, and a screenshot with no date or scope proves little." },
    { q: "How many machines will be sampled?", a: "The guide does not give a number. Sample sizes are agreed between assessor and system owner so that the sample is a reasonable representation of workstations, servers and network devices, and the limits are written into the report." },
    { q: "Can we accept the risk instead of fixing a control?", a: "For one requirement with strong compensating controls under a formal exception process, possibly. The guide says risk acceptance cannot be used to skip an entire strategy, and without adequate compensating controls that strategy counts as not implemented." },
  ],
  sources: [
    { label: "ASD Essential Eight assessment process guide", url: GUIDE },
    { label: "ASD Essential Eight maturity model", url: MODEL },
    { label: "ASD Essential Eight maturity model FAQ", url: FAQ },
  ],
  related: ["/essential-eight/controls", "/templates/essential-eight-self-assessment-checklist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
