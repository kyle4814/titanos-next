import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "maturity-level-three-overview",
  label: "Maturity Level Three overview",
  title: "Essential Eight Maturity Level Three: What It Adds",
  metaDescription: "What Essential Eight Maturity Level Three adds over level two, which organisations are likely to need it and how a small business should think about it.",
  h1: "Essential Eight Maturity Level Three: what it adds and who needs it",
  intro: [
    "Maturity Level Three is the highest level in the Essential Eight maturity model published by the Australian Signals Directorate. It is written against adaptive attackers who work around the controls they meet, steal session tokens, and take their time. It builds on level two rather than replacing it, so it assumes everything at levels one and two is already in place.",
    "Most small businesses do not need level three, and reaching it without a clear reason is rarely the best use of a limited budget. This page explains what the level adds, who tends to be asked for it, and how to decide. The model is revised from time to time, so check the version date on ASD's page. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "How level three differs from level two",
      body: [
        "Level two raises the effort an attacker must spend. Level three assumes that attacker is skilled, patient and aware of how your defences work. The model reflects that by moving from good practice to tight, checked practice. Settings that were recommended become enforced, exceptions become rare and documented, and logging is expected to let you spot the attacker rather than only repair the damage afterwards.",
        "Three themes run through the changes. Controls cover more of the environment, including data repositories and more types of system. Controls use stronger technical means, such as signed code and phishing-resistant sign-in everywhere. And the model expects monitoring, so that a control which quietly stops working is noticed.",
      ],
    },
    {
      h2: "What changes across the eight controls",
      body: [
        "The direction of travel is consistent, though the specific requirements are in ASD's current model and should be read there. In summary:",
      ],
      bullets: [
        "Application control: wider coverage of what can run, including drivers, and recommended blocklists from Australian Government guidance.",
        "Patching: shorter timeframes again, with unsupported software removed and systems scanned more often.",
        "Office macros: only macros that are digitally signed by a trusted publisher run, if macros are allowed at all.",
        "User application hardening: more settings locked down, and logging of the activity of scripting tools.",
        "Administrative privileges: administrative access that is granted for a task and then removed, with tighter separation and logging.",
        "Multi-factor authentication: phishing-resistant methods across online services, customer services and systems, and data repositories.",
        "Backups: copies that unprivileged and privileged accounts alike cannot modify or delete during retention.",
      ],
    },
    {
      h2: "Who is likely to need it",
      body: [
        "Level three is aimed at organisations that are targets of capable, persistent attackers or that hold data whose loss would have severe consequences. In practice that means some government suppliers, operators of critical services and organisations that handle large volumes of sensitive records.",
        "A small accounting, legal, clinical or trades business is more likely to be asked for level two by a client or insurer, if it is asked for any level at all. If a contract names level three, ask for the clause in writing and ask which systems are in scope. Scope is often narrower than the whole business, and that narrows the work. See [scoping your environment](/essential-eight/controls/essential-eight-scoping-your-environment).",
      ],
    },
    {
      h2: "Deciding whether to aim for it",
      body: [
        "Ask three questions. Does a contract, regulator or insurer require it? Would a breach of the systems in question cause harm that the lower levels do not adequately address? And is level two already fully met and kept up? If the third answer is no, finishing level two delivers more protection per hour than starting level three.",
        "Many of the level three requirements need tools and monitoring that a five person firm does not own. If you do need them, the sensible route is usually a managed provider with the tooling already in place, together with a written scope that says which systems the level applies to.",
      ],
    },
    {
      h2: "Evidence at level three",
      body: [
        "Assessors will expect more than settings screenshots. Expect to show logs over a period, change records for exceptions, records of who approved privileged access and when it was removed, and results of recovery tests. Build the habit of dating and filing evidence from the start, because reconstructing it later is slow.",
      ],
    },
  ],
  checklistHeading: "Before you commit to level three",
  checklist: [
    "Write down who asked for level three and quote the exact requirement.",
    "Confirm in writing which systems and data the requirement covers.",
    "Check that all eight controls fully meet level two today.",
    "Read the level three rows of the current ASD model, noting the version date.",
    "List the tools and logs you would need that you do not yet have.",
    "Decide who will review logs and how often, and record that decision.",
    "Plan privileged access so that it is granted for a task and removed afterwards.",
    "Test that backups cannot be changed or deleted by any account within retention.",
    "Ask your IT provider for a costed gap list rather than a general quote.",
    "Set a review date and keep the evidence folder current.",
  ],
  faqs: [
    { q: "Is level three the same as being secure?", a: "No. The model is a baseline of mitigation strategies, and ASD states that it does not cover every threat. Level three reduces exposure to a defined class of attacker, and other practices, such as staff training and incident planning, still matter." },
    { q: "Can a small business reach level three?", a: "It can for a defined scope, particularly with a managed provider supplying the tooling. It is usually more efficient to scope the systems that need it than to apply it to everything." },
    { q: "Do I need to pass level two first?", a: "Level three includes level two, so every level two requirement must be met. Skipping ahead leaves gaps that an assessment would find." },
    { q: "Does the Privacy Act require level three?", a: "No. The Privacy Act asks entities to take reasonable steps to secure personal information. The OAIC guidance on that obligation does not set a maturity level, so what is reasonable depends on what you hold and the harm if it were lost." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: MODEL },
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "OAIC, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/maturity-level-two-checklist", "/essential-eight/controls/moving-from-maturity-level-one-to-two", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
