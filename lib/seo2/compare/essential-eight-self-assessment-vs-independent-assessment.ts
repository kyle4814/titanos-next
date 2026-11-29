import type { Seo2Entry } from "@/lib/seo2/types";

const E8 = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "essential-eight-self-assessment-vs-independent-assessment",
  label: "Essential Eight self or independent assessment",
  title: "Essential Eight: Self-Assessment or Independent?",
  metaDescription: "ASD does not require independent certification of the Essential Eight, but contracts and regulators may. Compare self-assessment with an independent assessor.",
  h1: "Essential Eight self-assessment or independent assessment: which do you need?",
  intro: [
    "ASD says there is no requirement for an organisation to have its Essential Eight implementation certified by an independent party. It also says an implementation may need to be assessed by an independent party if a government directive or policy, a regulatory authority or a contract requires it. So the right choice usually comes from who is asking, not from the framework itself.",
    "A self-assessment is a sound way to find your starting point and plan. An independent assessment is a stronger statement because someone else tested the controls. This page compares them against ASD's own assessment guidance and explains how to prepare for either. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What ASD's guidance says an assessment is",
      body: [
        "ASD's assessment process guide describes four stages: planning and preparation, determining scope and approach, assessing the controls, and writing a security assessment report. It tells assessors to confirm the target maturity level first and notes that the Essential Eight is required to be implemented and assessed as a package. A business that has not yet shown Maturity Level One should not start with Maturity Level Two. Maturity Level Zero is where the requirements of Level One are not met.",
        "The guide ranks evidence. Excellent evidence is testing a control with a simulated activity, good evidence is reviewing a live configuration, fair evidence is a report or screenshot, and poor evidence is a policy or a verbal statement. It says interviews, reports and screenshots will always be inferior to scripts and tools, and that sample sizes should be a reasonable representative selection of workstations, servers and network devices.",
      ],
    },
    {
      h2: "The two options side by side",
      body: ["Both options can use ASD's published test plans and report template. The difference is who does the testing and how the result is received."],
      table: {
        caption: "Self-assessment compared with independent assessment of the Essential Eight",
        head: ["Question", "Self-assessment", "Independent assessment"],
        rows: [
          ["Who tests", "Someone inside the business or its IT provider.", "A party with no part in building or running the controls."],
          ["Evidence quality", "Often fair or poor, such as screenshots and the administrator's word.", "Aims for the highest quality evidence practicable, including tests and scripts."],
          ["Best use", "Finding your starting level, planning fixes and tracking progress.", "Meeting a contract, regulator or directive that asks for independent assessment."],
          ["Risk", "Marking your own work too kindly, or testing too few devices.", "Cost, and a scope that may not match your real environment."],
          ["Result", "A working plan and baseline.", "A security assessment report with outcomes per control."],
          ["Who accepts it", "You, and sometimes a client who accepts self-declared status.", "A client, regulator or agency that asked for third-party assurance."],
        ],
      },
    },
    {
      h2: "The outcomes you should expect to see",
      body: ["ASD's standard outcomes for each control are worth using even in a self-assessment, because they stop vague answers."],
      bullets: [
        "Effective: the control meets its objective.",
        "Alternate control: the objective is met in a different way, and the compensating control gives equivalent protection.",
        "Ineffective: the control does not adequately meet its objective.",
        "No visibility: the assessor could not obtain enough visibility to judge it.",
        "Not implemented: the organisation has decided not to implement the control.",
        "Not applicable, or not assessed, with the reason recorded.",
      ],
    },
    {
      h2: "A sensible path for a small business",
      body: [
        "ASD's FAQ says Maturity Level One may suit small to medium enterprises. Start with a self-assessment against Level One using ASD's example test plan, record evidence beside each outcome, and fix what is ineffective. Use the strongest evidence you can get, such as checking a setting on the device rather than accepting a statement that it is on.",
        "Move to an independent assessment when someone with authority asks for it, or when you want a result that carries more weight with clients. Read the contract wording about who may assess, because requirements differ. Our [Privacy Act and Essential Eight pack](/offers/privacy-essential-eight-pack) helps you hold the evidence trail before an assessor arrives, and our [free audit](/free-audit) gives a first look at your public posture. You can also [book a call](/book).",
      ],
    },
  ],
  checklistHeading: "How to prepare for either route",
  checklist: [
    "Find out whether any contract, regulator, funder or insurer requires an independent Essential Eight assessment, and quote the exact wording.",
    "Pick a target maturity level and, if you have not shown Level One, start there.",
    "Define the scope: which devices, servers, cloud services and staff are in or out, with reasons.",
    "List the eight strategies and assign an owner to each.",
    "Download ASD's example test plan and the report template and use them from the start.",
    "Gather evidence for each control and label its quality: tested, live configuration, screenshot or statement.",
    "Test a representative sample of workstations and servers, not one or two machines.",
    "Record each control with ASD's outcome words and fix the ineffective ones first.",
    "Write down any exception, its justification, its compensating control and who accepted the risk.",
    "Repeat the self-assessment on a schedule, and keep every report for an assessor.",
  ],
  faqs: [
    {
      q: "Is there an official Essential Eight certificate?",
      a: "ASD says there is no requirement to have an implementation certified by an independent party. An independent assessment may still be required by a directive, regulator or contract, so check the paperwork you have signed.",
    },
    {
      q: "Can my IT provider assess its own work?",
      a: "It can test it, but the result is a self-assessment. If a requirement asks for an independent assessor, the provider that built the controls is unlikely to meet the wording, so confirm with the requirement's owner.",
    },
    {
      q: "Which maturity level should a small business aim for?",
      a: "ASD's FAQ says Maturity Level One may be suitable for small to medium enterprises, and higher levels for larger enterprises and critical infrastructure. Set the target to your risk and any contract. Our guide on [Essential Eight for small business](/guides/essential-eight-small-business) explains Level One.",
    },
    {
      q: "Does the Essential Eight satisfy the Privacy Act?",
      a: "No. It supports the security duty in APP 11 but does not cover policies, collection notices, access requests or breach notification. See our [Essential Eight for accounting practices](/essential-eight/for/accounting-practices) page for a sector example.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: E8 },
    { label: "ASD: Essential Eight maturity model", url: `${E8}/essential-eight-maturity-model` },
    { label: "ASD: Essential Eight assessment process guide", url: `${E8}/essential-eight-assessment-process-guide` },
    { label: "ASD: Essential Eight maturity model FAQ", url: `${E8}/essential-eight-maturity-model-faq` },
  ],
  related: ["/guides/essential-eight-small-business", "/essential-eight/for/accounting-practices", "/compare/managed-service-provider-vs-compliance-specialist", "/offers/privacy-essential-eight-pack", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
