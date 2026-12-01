import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-is-essential-eight-maturity-level-one",
  label: "Essential Eight maturity level one",
  title: "What Is Essential Eight Maturity Level One?",
  metaDescription: "Maturity level one is the entry level of the ASD Essential Eight: all eight strategies in place at a basic standard. Plain definition and what it involves.",
  h1: "What is Essential Eight maturity level one?",
  intro: [
    "Maturity level one is the first of the three levels the Australian Signals Directorate (ASD) uses to describe how well an organisation has implemented the Essential Eight. It means all eight mitigation strategies are in place to a basic standard, aimed at stopping attackers who use widely available tools and common techniques against many targets, rather than a determined attack aimed at you.",
    "Below level one sits maturity level zero, which ASD uses for any weakness in the overall cyber security posture that could be exploited. This page explains the levels, what level one asks for in plain terms and how a small business can show it.",
  ],
  sections: [
    {
      h2: "The four-step scale in plain words",
      body: [
        "ASD's maturity model has levels from zero to three. The levels are defined by the sophistication of the attacker they are meant to resist, and each is cumulative. Level one is the start of real protection, not a mark of full security.",
      ],
      bullets: [
        "Level zero: there are weaknesses in the overall posture that an attacker could use.",
        "Level one: protection against attackers using common, opportunistic methods.",
        "Level two: protection against attackers who invest more time and tailor their tools.",
        "Level three: protection against attackers who are more adaptive and who work to avoid the controls.",
      ],
    },
    {
      h2: "The eight strategies it covers",
      body: [
        "Level one applies to each of the eight strategies, and you reach a given level only when all eight meet it. The strategies are application control, patching applications, configuring Microsoft Office macro settings, user application hardening, restricting administrative privileges, patching operating systems, multi-factor authentication and regular backups.",
        "That all-eight rule is the part people miss. Excellent backups do not offset having no multi-factor authentication. The assessed level is the lowest across the eight.",
      ],
    },
    {
      h2: "What level one asks for in practice",
      body: [
        "The detail is in ASD's published maturity model, which is updated from time to time, so use the current version as your reference. In broad terms, level one expects that you know what software and devices you run, that updates for internet-facing services and common applications are applied within a set time and that unsupported software is not left in use.",
        "It expects multi-factor authentication for remote access and for important accounts, rather than passwords alone. It expects administrator rights to be limited to people who need them and kept separate from everyday accounts. It expects macros from the internet to be blocked, and web browsers and common applications to be hardened. And it expects backups of important data, software and settings to be taken, protected from tampering and tested by actually restoring from them.",
        "Application control, which allows only approved programs to run, is at level one on workstations, and it tends to be the most work for a small business to add.",
      ],
    },
    {
      h2: "How you show you have reached it",
      body: [
        "ASD's guidance on assessing the model describes testing each control against evidence, such as settings, configurations and records, rather than accepting a statement. A self-assessment is a reasonable start for a small business. An independent assessor adds credibility when a customer, insurer or government buyer wants to rely on the result. We compare the two in our page on [self-assessment and independent assessment](/compare/essential-eight-self-assessment-vs-independent-assessment).",
      ],
    },
    {
      h2: "Is level one enough",
      body: [
        "It depends on who needs to be satisfied. For many small businesses level one is a sensible and affordable first target, and some contracts accept it. Others ask for level two, particularly where the work involves government data or the business is itself a likely target. Check what the other party expects, and read [whether the Essential Eight is mandatory](/questions/is-essential-eight-mandatory-for-private-business) for how to find out.",
      ],
    },
  ],
  checklistHeading: "Steps toward maturity level one",
  checklist: [
    "Download the current ASD maturity model and use that version as your reference.",
    "Write an inventory of devices, operating systems and applications in use.",
    "Turn on automatic updates and set a deadline for applying patches to common applications and internet-facing services.",
    "Remove or replace software that no longer receives security updates.",
    "Enable multi-factor authentication on email, remote access and administrator accounts.",
    "Remove administrator rights from everyday accounts and give admins a separate account.",
    "Block macros from the internet and apply browser and application hardening settings.",
    "Set up backups of important data, protect them from deletion and test a restore.",
    "Plan and trial application control, starting with a small group of machines.",
    "Record the evidence for each strategy and decide whether to self-assess or engage an assessor.",
  ],
  faqs: [
    {
      q: "Is maturity level one the lowest level?",
      a: "Level zero is lower, and means there are exploitable weaknesses in the overall posture. Level one is the lowest level that ASD treats as meeting the baseline.",
    },
    {
      q: "Can I be at level one for some strategies only?",
      a: "You can be at different levels for different strategies, but your overall level is the lowest of the eight.",
    },
    {
      q: "Does level one mean I cannot be hacked?",
      a: "No. It reduces exposure to common, opportunistic attacks. A determined attacker may still succeed, which is why higher levels exist.",
    },
    {
      q: "Who sets the maturity levels?",
      a: "ASD publishes the Essential Eight and its maturity model through cyber.gov.au.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD: small business cyber security guidance (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
