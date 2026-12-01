import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "do-i-need-an-it-security-policy",
  label: "Do I need an IT security policy?",
  title: "Do I Need an IT Security Policy for My Small Business?",
  metaDescription: "No law names an IT security policy for most small businesses, but you need written rules to show reasonable steps. Here is the short list to put on paper.",
  h1: "Do I need an IT security policy for my small business?",
  intro: [
    "No Australian law tells every small business to hold a document called an IT security policy. But if the Privacy Act covers you, you must take reasonable steps to protect personal information, and written rules are the plainest way to show you did. Insurers, large customers and government buyers also ask for one, so most small businesses are better off with a short policy than with none.",
    "A small business does not need a thick binder. It needs a few pages that say what people must do, who is responsible and what happens when something goes wrong. This page lists what to put on paper and what to leave out.",
  ],
  sections: [
    {
      h2: "Why write it down",
      body: [
        "Unwritten rules depend on who remembers them. A written policy gives new staff a clear standard, gives you something to measure practice against and gives an outsider evidence that the business had thought about security before an incident.",
        "Where Australian Privacy Principle 11 applies, the OAIC's guidance on securing personal information lists governance and policies among the steps to consider. A policy by itself is not enough, because the test is what you do. But a policy that matches real practice is good evidence.",
      ],
    },
    {
      h2: "What a small business needs on paper",
      body: [
        "Keep it to topics you can actually follow. The usual core is below, and each can be a page or less.",
      ],
      bullets: [
        "Accounts and passwords: unique passwords, a password manager if you use one and multi-factor authentication on email and key systems.",
        "Access: who can see what, how access is given to new starters and removed from leavers.",
        "Devices: which devices may hold business data, screen locks, updates and what happens if one is lost.",
        "Email and web: how to spot phishing, how to report it and what to do with a suspicious payment request.",
        "Backups: what is backed up, how often and who tests a restore.",
        "Remote work and personal devices: what is allowed and under what conditions.",
        "Incident response: who to tell, in what order, and who decides about notifying people and regulators.",
        "Suppliers: how you check the security of vendors who handle your data.",
      ],
    },
    {
      h2: "Policy, procedure and record",
      body: [
        "A policy states the rule. A procedure explains how to do it, and a record proves it was done. Small businesses often write the policy and skip the other two, which is why audits find paper that does not match practice. If your policy says access is removed on the day someone leaves, keep the checklist that shows it was.",
        "We publish plain templates for several of these, including a [password and multi-factor authentication policy](/templates/password-and-mfa-policy-template) and an [incident response plan](/templates/incident-response-plan-template). Treat templates as a starting point and edit every line until it is true for your business.",
      ],
    },
    {
      h2: "Keeping it short and true",
      body: [
        "The most common failure is a policy that promises more than the business does, such as quarterly access reviews that nobody performs. A shorter policy that you follow beats a long one you do not. Date it, name an owner, have staff read and acknowledge it, and review it at least once a year or after a change in tools or an incident.",
        "This is general information, not legal advice. Your sector, contracts or insurer may require specific content, so check them before you finalise.",
      ],
    },
  ],
  checklistHeading: "Checklist to write your policy",
  checklist: [
    "Decide who owns the policy and who approves it.",
    "List the systems and data the business depends on.",
    "Write one short section for each topic in the list above.",
    "Use plain language and say who does what, not only what should happen.",
    "State the consequences and the reporting path when something goes wrong.",
    "Check that every statement is true of current practice and fix the practice or the wording.",
    "Add the incident contact details, including your insurer and your IT provider.",
    "Have every staff member read it and record the acknowledgement.",
    "Store the policy where staff can find it and keep earlier versions.",
    "Review it every year, and after any incident or change in tools.",
  ],
  faqs: [
    {
      q: "Is an IT security policy a legal requirement?",
      a: "Not as a named document for most small businesses. If the Privacy Act covers you, you must take reasonable steps to protect personal information, and a policy helps you show that.",
    },
    {
      q: "How long should it be?",
      a: "Short enough to be read and followed. A few pages for a small business is usual.",
    },
    {
      q: "Can I copy a template?",
      a: "You can start with one, but edit it until it describes your business. A policy that does not match practice can hurt more than it helps.",
    },
    {
      q: "Do contractors need to follow it?",
      a: "Yes, if they access your systems or data. Say so in the contract and give them the relevant parts.",
    },
  ],
  sources: [
    { label: "OAIC: guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
    { label: "Privacy Act 1988, Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: small business cyber security guidance (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/templates/password-and-mfa-policy-template", "/templates/incident-response-plan-template", "/templates/remote-work-security-policy-template", "/guides/essential-eight-small-business", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
