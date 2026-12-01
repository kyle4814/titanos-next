import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "essential-eight-with-no-it-staff",
  label: "Essential Eight with no IT staff",
  title: "Essential Eight for Owner-Run Firms With No IT Staff",
  metaDescription: "How an owner-run Australian business with no IT staff can work through the Essential Eight, what an IT provider should do, and what stays with the owner.",
  h1: "Essential Eight with no IT staff: what the provider does and what the owner keeps",
  intro: [
    "An owner-run business can work toward the Essential Eight without an in-house IT person, but it needs a clear split of tasks. A provider can do the technical work such as patching, backups and device settings. The owner keeps decisions, approvals and the evidence, because ASD's maturity model asks that controls are implemented and shown to work, and a provider's invoice does not show that.",
    "This page sets out that split control by control, using the November 2023 edition of the model, and gives questions to ask a provider. For a starting target read the [maturity level one checklist](/essential-eight/controls/maturity-level-one-checklist). The question of whether to buy help is looked at in [managed service provider vs compliance specialist](/compare/managed-service-provider-vs-compliance-specialist).",
  ],
  sections: [
    {
      h2: "Accountable is not the same as doing the work",
      body: [
        "The owner remains answerable for the business's security, whoever does the work. If a provider forgets a patch, the customers affected deal with the business, not the provider. That is why the owner needs to know which controls are in place and what proof exists.",
        "It also means the owner does not have to learn to configure a firewall. The owner has to ask the right questions, approve spending and keep the records. That is a smaller job than most owners expect.",
      ],
    },
    {
      h2: "Who does what, control by control",
      body: [
        "Most technical tasks suit a provider, and some decisions only an owner can make, such as who may approve payments or what the business can afford to lose.",
      ],
      table: {
        caption: "A suggested split of Essential Eight tasks for a firm with no IT staff",
        head: ["Control", "Provider typically does", "Owner keeps"],
        rows: [
          ["Patching", "Applies updates, runs scans, reports misses", "Approves downtime, reads the monthly report"],
          ["Multi-factor authentication", "Turns it on, sets the required method", "Uses it, approves exceptions, chases laggards"],
          ["Administrative privileges", "Creates separate admin accounts, removes extra rights", "Decides who needs admin rights and why"],
          ["Application control and hardening", "Builds and tests the rules", "Approves the software list"],
          ["Backups", "Runs them, tests restores", "Sets how long the business can be down, watches the test result"],
          ["Evidence", "Provides exports and reports", "Stores them and checks they match reality"],
        ],
      },
    },
    {
      h2: "What to ask a provider",
      body: [
        "Ask for a list of the systems they manage and the ones they do not. Ask for the date of the last restore test, the patch report for the last month and the names of everyone with administrator access. If a provider cannot produce these, you have found a gap before an attacker has.",
        "Ask also what happens when they leave. You should hold the administrator credentials for your own accounts, such as your domain name, your Microsoft or Google tenant and your backup account, so that you are not locked out. ASD's guidance on managed service providers describes how to manage risk when a provider can reach your network.",
      ],
    },
    {
      h2: "What the owner can do in an hour a week",
      body: [
        "A weekly check does not need technical skill. Read the provider's summary, confirm backups ran, glance at the list of people with administrator rights and sign off one item. Once a quarter, ask for a test sign-in on a spare device to confirm the controls are on.",
        "The owner's own accounts matter most. Use phishing-resistant sign-in for your email and banking, keep your daily account separate from any admin account, and do not approve a payment change request without calling the supplier on a number you already hold.",
      ],
    },
    {
      h2: "When to change course",
      body: [
        "If the provider treats the Essential Eight as an extra, or cannot map their work to ASD's requirements, consider an independent review. The [self-assessment vs independent assessment](/compare/essential-eight-self-assessment-vs-independent-assessment) page explains the difference. Also review the arrangement when the business grows, since one person's laptop setup does not scale to twenty staff.",
      ],
    },
  ],
  checklistHeading: "Run the Essential Eight without IT staff",
  checklist: [
    "Write down which maturity level you are aiming for and why.",
    "Ask your provider for the list of systems they manage and those they do not.",
    "Confirm you hold the administrator credentials for your domain, tenant and backup account.",
    "Ask for the last patch report and the date of the last restore test.",
    "Get a list of every person with administrator access, with a reason for each.",
    "Turn on phishing-resistant sign-in for your own email, banking and admin accounts.",
    "Agree a monthly report covering patches, backups and access changes.",
    "Set a quarterly day to check one control with your own eyes.",
    "Keep every report in one folder with the date.",
    "Review the arrangement at least annually and when staff numbers change.",
  ],
  faqs: [
    { q: "Can a provider take over all of the Essential Eight?", a: "A provider can do most of the technical work, but the owner still decides who has access, approves the software list and stores the evidence. Treat the provider as a pair of hands that reports to you." },
    { q: "How much should I expect an IT provider to cost?", a: "Prices vary with the number of devices and the scope of work, so ask for a written quote that lists what is and is not included. Do not assume that security tasks are part of a standard support contract." },
    { q: "What if I cannot afford to reach maturity level two?", a: "Start at level one, where the model sets the foundation, and move up as the business can afford it. The maturity level one checklist covers the basics, and each step reduces the risk." },
    { q: "Do I need a written policy?", a: "A short written record of what you decided and who is responsible is useful for staff, insurers and assessors. It does not need to be long, but it should be accurate and dated." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, requirements for each level", url: MODEL },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD, Managed service providers: how to manage risk to customer networks", url: "https://www.cyber.gov.au/publication/managed-service-providers-how-to-manage-risk-to-customer-networks" },
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/maturity-level-one-checklist", "/compare/managed-service-provider-vs-compliance-specialist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/book"],
  updated: "2026-12-01",
};

export default entry;
