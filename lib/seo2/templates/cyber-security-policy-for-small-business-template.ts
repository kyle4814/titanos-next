import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-security-policy-for-small-business-template",
  label: "One page cyber security policy",
  title: "One Page Cyber Security Policy Template for Small Business",
  metaDescription: "A one page cyber security policy structure for Australian small business: what to cover, who owns it, how staff acknowledge it and mistakes that make it fail.",
  h1: "A one page cyber security policy template for Australian small business",
  intro: [
    "A small business cyber security policy should fit on one page and be readable by every person who works for you. Its job is to say who is responsible, what the rules are and what to do when something goes wrong. Longer detail belongs in the supporting policies for passwords, devices, remote work and incidents.",
    "This page gives the structure. It is a starting template, not legal or insurance advice, and the words in it must describe what your business really does.",
  ],
  sections: [
    {
      h2: "Why one page works",
      body: [
        "ASD's guidance for small business focuses on a short list of practical actions, such as updating software, turning on multi-factor authentication, backing up data and knowing how to report an incident. A policy that is short enough to be read is more likely to be followed than a thirty page document nobody opens.",
        "The Privacy Act adds a reason. APP 11.1 requires reasonable steps to protect personal information, and a written policy that staff have acknowledged is part of showing those steps exist.",
      ],
    },
    {
      h2: "The structure, in order",
      body: [
        "Use these headings and keep each to a few lines. Replace every example with your own facts.",
      ],
      table: {
        caption: "Sections of a one page cyber security policy",
        head: ["Heading", "What it says", "Example prompt"],
        rows: [
          ["Purpose and scope", "Who the policy covers and which systems", "All staff, contractors and business owned or approved devices"],
          ["Responsibility", "Named role that owns security", "The owner or the IT lead by title"],
          ["Accounts and access", "Unique accounts, multi-factor authentication, least access", "Link to the password policy"],
          ["Devices and updates", "Approved devices and automatic updates", "Link to the device policy"],
          ["Data and backups", "Where business data lives and how it is backed up", "State the backup schedule and the last test"],
          ["Email and scams", "How to spot and report suspicious messages", "Who to tell and how fast"],
          ["Suppliers", "Check suppliers that hold your data", "Link to the supplier questionnaire"],
          ["Incidents", "Report straight away to a named contact", "Phone number and inbox that are monitored"],
          ["Acknowledgement", "Staff confirm they have read it", "Name, date and review date"],
        ],
      },
    },
    {
      h2: "Making it stick",
      body: [
        "Have each person read and sign it when they start and again at each review. Walk through it in a short session so people can ask what the rules mean in their own job. Keep a list of who signed and when, because that list is useful evidence for an insurer, a client questionnaire or an OAIC enquiry.",
        "Review it at least once a year and after any incident. A policy that still describes last year's tools tells staff it is not worth reading.",
      ],
    },
    {
      h2: "Mistakes that make a copied template fail",
      body: [
        "The usual faults are rules nobody can follow, such as banning all personal devices when staff already use them, and a policy that names tools you do not own. Another is a policy with no owner, no date and no record that anyone has read it.",
      ],
      bullets: [
        "Promising controls the business does not yet have.",
        "Leaving out the incident contact or listing one nobody answers.",
        "Writing for IT specialists instead of for all staff.",
        "Never reviewing it after the first draft.",
      ],
    },
  ],
  checklistHeading: "Policy writing checklist",
  checklist: [
    "List the systems, devices and data the policy needs to cover.",
    "Name the owner of the policy by job title.",
    "Write each heading in the table in plain sentences of no more than a few lines.",
    "Check every promise against what your business does today and remove the rest.",
    "Link to the supporting policies you already have, and note the ones you do not.",
    "Add a real, monitored incident contact.",
    "Add the review date and version at the top.",
    "Run a short staff session and take questions.",
    "Collect a signed or recorded acknowledgement from every person.",
    "Diarise the next review.",
  ],
  faqs: [
    {
      q: "Is a cyber security policy required by law?",
      a: "No single law requires one, but APP 11.1 requires reasonable steps to protect personal information, and a policy is a common way to show them.",
    },
    {
      q: "Can I use a free template?",
      a: "Yes as a starting point. Edit every line so it describes your real tools and practices, then check the result with the person who runs your IT.",
    },
    {
      q: "How long should it be?",
      a: "One page is the target. Put the detail into short supporting policies and link to them.",
    },
    {
      q: "Do contractors need to sign it?",
      a: "If they use your systems or handle your data, yes. Put it in the engagement terms as well.",
    },
  ],
  sources: [
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "ASD: Cyber security guidance for small business (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
    { label: "OAIC: APP guidelines, Chapter 11, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/templates/password-and-mfa-policy-template", "/templates/acceptable-use-policy-template", "/templates/incident-response-plan-template", "/templates/byod-policy-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
