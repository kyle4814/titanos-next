import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "essential-eight-and-cloud-saas-apps",
  label: "Essential Eight and cloud SaaS apps",
  title: "Essential Eight and Cloud SaaS Apps: Where Controls Apply",
  metaDescription: "Which Essential Eight controls still apply when your software is rented from a cloud supplier, what the supplier handles and what stays with your business.",
  h1: "Essential Eight and cloud SaaS apps: where each control applies",
  intro: [
    "When software is rented rather than installed, some Essential Eight controls move to the supplier and some stay with you. The supplier patches its own servers. You still decide who signs in, how, with what rights, and what data you put there. ASD's maturity model, in its November 2023 edition, names online services and third-party services holding your data in several controls, so SaaS is in scope.",
    "This page walks through the eight controls and says where each one lands for a typical small business using accounting, customer management, file sharing and email tools. The [maturity level one checklist](/essential-eight/controls/maturity-level-one-checklist) shows the baseline for the controls that stay with you.",
  ],
  sections: [
    {
      h2: "The shared responsibility idea",
      body: [
        "In a cloud service the supplier looks after the platform, and the customer looks after its own use of it. That covers accounts, settings, sharing, connected apps and the devices people use to reach it. A supplier cannot turn on MFA for a person who has refused it, and cannot know that a former employee still has access.",
        "So the work shifts from patching servers to managing identities and configuration. That is often easier for a small business, but it is easy to skip because nothing seems to be installed.",
      ],
    },
    {
      h2: "Control by control for SaaS",
      body: [
        "Multi-factor authentication and administrative privileges carry the most weight in SaaS, because the sign-in is the front door. The other controls apply more to the devices that reach the service.",
      ],
      table: {
        caption: "Where Essential Eight controls land when software is rented, based on the ASD model",
        head: ["Control", "Supplier usually handles", "Your business handles"],
        rows: [
          ["Multi-factor authentication", "Offers the feature", "Switching it on for every user, choosing the method"],
          ["Restrict administrative privileges", "Provides roles", "Limiting admins, separate admin accounts, yearly review"],
          ["Patch applications and operating systems", "Patches the platform", "Patching the browsers and devices that access it"],
          ["Application control and hardening", "Not applicable to the platform", "Controls on the devices and browsers used"],
          ["Configure Office macro settings", "Not applicable", "Settings for Office files downloaded from the service"],
          ["Regular backups", "Keeps the service available, retention varies", "Separate backup of data you cannot lose"],
        ],
      },
    },
    {
      h2: "The risks people miss",
      body: [
        "Connected apps and integrations are a common gap. A tool that you authorise to read your mailbox or files may hold broad permissions long after you stop using it. Review the list of authorised apps and remove those you do not recognise.",
        "Sharing links are another. A file shared with anyone who has the link can be read by anyone who finds it. Set sharing defaults to named people and expire links.",
        "Former staff and contractors often keep access to a service that nobody thinks of as part of the network. Include every SaaS account on your leaver checklist and use single sign-on where you can, so one removal closes many doors.",
      ],
    },
    {
      h2: "Choosing and checking suppliers",
      body: [
        "ASD's maturity model counts third-party services that hold your sensitive data. Ask each supplier where data is stored, what sign-in options they support, how long they keep deleted data and how they tell you about a breach. If you hold personal information, the Australian Privacy Principles expect you to take reasonable steps to protect it, including when a supplier holds it for you.",
        "Keep a register of each service, what data it holds, who owns it in the business, the sign-in method and the date you last checked. The register is also the starting point for any future [assessment](/essential-eight/controls/how-asd-assesses-essential-eight-evidence).",
      ],
    },
    {
      h2: "Backing up what you rent",
      body: [
        "A cloud supplier's retention rules are set for the service, not tailored to you. If a user deletes files or an attacker encrypts a synced folder, the supplier may not restore them. For data the business cannot lose, take a separate copy under your own control and test restoring it, as set out on the [regular backups](/essential-eight/controls/regular-backups-essential-eight) page.",
      ],
    },
  ],
  checklistHeading: "Bring your SaaS apps into the Essential Eight",
  checklist: [
    "List every cloud service your business uses, including free ones staff signed up for.",
    "Note what data each service holds and who owns it in the business.",
    "Switch on MFA for every user of each service, using the strongest method offered.",
    "Review administrator roles in each service and remove those not needed.",
    "Check the list of connected apps and revoke anything unrecognised.",
    "Change sharing defaults to named people and set link expiry where offered.",
    "Add each service to the new starter and leaver checklist.",
    "Confirm supplier retention and breach notification terms in writing.",
    "Take a separate backup of data you cannot afford to lose and test a restore.",
    "Review the register every quarter.",
  ],
  faqs: [
    { q: "Does the Essential Eight apply to cloud software?", a: "Yes. The model refers to online services and to third-party services that hold your sensitive data, so rented software is in scope. The supplier handles some controls, and you handle the rest." },
    { q: "Who patches a SaaS app?", a: "The supplier patches the platform. You patch the browsers, operating systems and devices that reach it, and you keep add-ons and connected apps up to date and permitted." },
    { q: "Is a supplier's security certificate enough evidence?", a: "A certificate or report tells you something about the supplier's practices. It does not tell you how your own accounts are configured, so you still need to check MFA, roles and sharing in your tenant." },
    { q: "What about free tools staff use without telling me?", a: "Unapproved tools holding business data are a real gap. Ask staff to list what they use, bring the useful tools into the register and remove those you do not want." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, requirements for each level", url: MODEL },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD Small Business Cyber Security Handbook, protecting business and customer data", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-business-customer-data" },
    { label: "OAIC, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/multi-factor-authentication", "/essential-eight/controls/regular-backups-essential-eight", "/templates/supplier-security-questionnaire", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
