import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-cost-for-small-business",
  label: "Cost for small business",
  title: "Essential Eight Cost for Small Business: What Drives It",
  metaDescription: "What drives the cost and effort of implementing the Essential Eight in a small business, where money and time usually go and how to plan without guessing.",
  h1: "What drives the cost of the Essential Eight for a small business",
  intro: [
    "There is no standard price for the Essential Eight, and ASD does not publish one. The cost for your business depends on how many devices and services you run, what you already have in place, the target maturity level and who does the work. This page does not quote dollar figures, because any single figure would be a guess. It sets out the factors that move the cost so you can ask for a quote that makes sense.",
    "Several controls cost little beyond time, and some of the most useful ones, such as turning on multi-factor authentication, are often included in subscriptions you already pay for. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The main cost drivers",
      body: [
        "Five things set the size of the job. The first is the number of devices and accounts, since most controls apply to each one. The second is the starting position: a business already on current software with managed devices has less to do than one running old machines. The third is the target level, because level two needs more than level one. The fourth is how many platforms you run. The fifth is who delivers the work, whether staff, an IT provider or a specialist.",
      ],
      bullets: [
        "Number of devices, users and online services.",
        "Age and support status of existing hardware and software.",
        "Target maturity level and scope.",
        "Number of platforms: Windows, macOS, mobile, Linux.",
        "Who does the work, and how often it must be repeated.",
      ],
    },
    {
      h2: "Where the money usually goes",
      body: [
        "Replacing unsupported equipment or software is often the largest single item, because patching a system that no longer receives updates is not possible. Licences are the second: some controls need a higher subscription tier, a device management service or backup storage with protection against deletion. Third is professional time for setup, testing and documentation.",
        "Hardware security keys, if you choose them for administrators, are a small purchase per person. Backup storage grows with the data you keep, so ask your provider how it is priced.",
      ],
    },
    {
      h2: "Where it costs mostly time",
      body: [
        "Many controls are settings. Blocking macros from the internet, removing administrator rights from everyday accounts, turning on automatic updates and enabling MFA are configuration jobs. The cost is an hour or two per task for someone who knows the platform, plus a short conversation with staff about the change.",
        "The recurring cost is the habit: checking the update report, reviewing administrator accounts, running a restore test and keeping the evidence file tidy. Budget regular time for it, because a control that is set once and never checked drifts out of compliance.",
      ],
    },
    {
      h2: "How to get a quote you can compare",
      body: [
        "Give each provider the same material: your scope statement, device and service counts, your target level and the current model version. Ask for a gap list by control, an estimate of effort for each gap and what is one-off and what recurs. A quote that says only \"Essential Eight uplift\" is hard to compare with another.",
        "Ask what is excluded, such as hardware, licences and your staff's time, and what evidence you will receive at the end. A [self-assessment](/templates/essential-eight-self-assessment-checklist) before you ask for quotes will tell you how large the gaps are. For how pricing is set at TITANOS, see the [costs page](/costs).",
      ],
    },
    {
      h2: "Ways to spread the effort",
      body: [
        "You do not have to do it all at once. Start with controls that cost little and reduce the most exposure, such as MFA and backups, then work through patching and administrator rights. See the [first 90 days roadmap](/essential-eight/controls/essential-eight-first-90-days-roadmap). A sound scope that starts with the systems holding sensitive data also spreads the cost sensibly.",
      ],
    },
  ],
  checklistHeading: "Planning the cost",
  checklist: [
    "Count devices, users and online services.",
    "Note which devices and software no longer receive vendor updates.",
    "Choose a target maturity level and a scope.",
    "Run a self-assessment to see the gap by control.",
    "Check which fixes are included in subscriptions you already pay for.",
    "Ask providers for a gap list with one-off and recurring effort shown separately.",
    "Ask what hardware, licences and staff time are not in the quote.",
    "Budget regular time for checking updates, admin accounts and restore tests.",
    "Sequence the work so low-cost, high-effect controls come first.",
    "Review the plan after each stage and adjust.",
  ],
  faqs: [
    { q: "How much does the Essential Eight cost?", a: "It varies too widely for a single figure. The size of your fleet, the starting position, the target level and who delivers the work all change the answer. Ask for a gap-based quote." },
    { q: "Can I do it myself?", a: "Many controls are settings an owner can apply with care, particularly on a small fleet. The risk is leaving gaps you do not see, so consider an independent check on the result." },
    { q: "Are there government grants for it?", a: "Programs change, so check current state and Commonwealth business information sites for support that applies to you. We have not assumed any grant in this page." },
    { q: "Is the cost ongoing?", a: "Part of it. Setup is largely one-off, while updates, access reviews, backup storage and evidence upkeep recur." },
  ],
  sources: [
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD small business cyber security guidance", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/essential-eight/controls", "/costs", "/templates/essential-eight-self-assessment-checklist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
