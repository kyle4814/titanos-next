import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "essential-eight-for-microsoft-365-businesses",
  label: "Microsoft 365 businesses",
  title: "Essential Eight for Microsoft 365 Businesses",
  metaDescription: "Which Essential Eight controls Microsoft 365 licences help with, from security defaults to Conditional Access, Intune and Defender, and the gaps left open.",
  h1: "Essential Eight for Microsoft 365 businesses: what your licence does and does not cover",
  intro: [
    "Microsoft 365 can help with several Essential Eight controls, but the help depends heavily on the licence tier. Free-tier security defaults give a baseline for multi-factor authentication. Conditional Access needs Microsoft Entra ID P1, which Microsoft says customers with Microsoft 365 Business Premium can use. Device management through Intune Plan 1 and endpoint protection through Defender for Business are also part of Business Premium, according to Microsoft's documentation.",
    "This page maps those features to the eight controls in ASD's maturity model, flags where Microsoft's own documents leave a gap, and says what we could and could not verify. Features and plans change, so confirm against your own tenant before you buy, and read it alongside the [maturity level one checklist](/essential-eight/controls/maturity-level-one-checklist).",
  ],
  sections: [
    {
      h2: "Start with sign-in",
      body: [
        "Security defaults are Microsoft's free baseline. Per Microsoft's documentation they require users to register for multi-factor authentication, block legacy authentication protocols such as IMAP, POP3 and older SMTP clients, and require extra verification for privileged activities. Microsoft's own page says security defaults are probably not right for organisations with Entra ID P1 or P2 licences, and points complex requirements to Conditional Access.",
        "Conditional Access is where level two begins to matter. Authentication strengths are a Conditional Access control, so they need Entra ID P1. The built-in phishing-resistant strength allows Windows Hello for Business or a platform credential, a FIDO2 security key, and certificate-based authentication, which lines up with the level two requirement for phishing-resistant sign-in. Risk-based policies that react to sign-in risk need Entra ID P2.",
      ],
    },
    {
      h2: "What each control can lean on",
      body: [
        "The table keeps to what Microsoft's pages state. Where we found no statement, the cell says so rather than guessing.",
      ],
      table: {
        caption: "Essential Eight controls and Microsoft 365 features, from Microsoft Learn pages checked on 1 December 2026",
        head: ["Control", "Microsoft 365 feature", "Licence note from Microsoft's documents"],
        rows: [
          ["Multi-factor authentication", "Security defaults; Conditional Access with authentication strengths", "Security defaults suit free-tier tenants; Conditional Access needs Entra ID P1, available with Business Premium"],
          ["Patch operating systems", "Windows Autopatch update rings and quality update profiles", "Autopatch features are available to Business Premium, A3+, E3+ and F3 licences"],
          ["Patch applications", "Defender for Business vulnerability management (core capabilities)", "Business Premium includes Defender for Business; it is also sold standalone up to 300 users"],
          ["Application control", "App Control for Business, deployed through Intune", "Built into Windows; Intune Plan 1 is included in Business Premium"],
          ["Restrict Office macros", "Internet macros blocked by default on Windows; policy to enforce it", "No extra licence stated; applies to Windows Office apps only"],
          ["User application hardening", "Attack surface reduction in Defender for Business", "Included in Defender for Business"],
          ["Restrict administrative privileges", "Separate admin accounts and Entra roles", "We found no licence statement on the pages we read"],
          ["Regular backups", "None stated as a control", "We found no page tying a licence tier to this control"],
        ],
      },
    },
    {
      h2: "Reading the macro and application control items",
      body: [
        "Microsoft changed Office on Windows so macros in files from the internet are blocked by default, for Access, Excel, PowerPoint, Project, Publisher, Visio and Word. That helps, but ASD's level one requirement also asks that users cannot change the macro settings, and that macros are disabled for people without a demonstrated business need. Set the matching policy through Intune or group policy rather than relying on the default, and remember the change does not cover Office on a Mac.",
        "Application control is built into Windows as App Control for Business, and Microsoft notes that Intune can configure it. Microsoft also publishes a recommended blocklist, which is what ASD's level two requirement points to. Microsoft's own page warns that application control does not replace antivirus.",
      ],
    },
    {
      h2: "Where the licence stops",
      body: [
        "A licence supplies capability, not evidence. ASD's assessment guide asks for demonstrable, tested configuration, so a feature that is available but not enforced scores nothing. Check that the policy is assigned to every user and device, that exceptions are recorded, and that you can export proof.",
        "Backups are the clearest gap. Microsoft's Essential Eight page lists the backups pillar, but we found no licence statement that makes a tier satisfy the ASD access and restore-testing rules, so treat it as a separate decision and read the [regular backups page](/essential-eight/controls/regular-backups-essential-eight).",
        "Microsoft's Essential Eight overview also links a licence map built by Microsoft employees as a community project, and says in terms that those maps are not official Microsoft documents. Use them as a prompt for questions to your reseller, not as an entitlement statement.",
      ],
    },
  ],
  checklistHeading: "Microsoft 365 Essential Eight review",
  checklist: [
    "Confirm which licence each user holds and whether it includes Entra ID P1, Intune Plan 1 and Defender for Business.",
    "If you are on the free tier, enable security defaults and check that no admin relies on legacy authentication.",
    "With P1, replace security defaults with Conditional Access policies that require MFA for every user.",
    "Create an authentication strength policy requiring phishing-resistant methods for administrators.",
    "Enrol every business device in Intune and record any device that cannot be enrolled.",
    "Set update rings or Autopatch groups, and export a report showing devices behind on updates.",
    "Deploy an App Control policy in audit mode, then enforce it, and keep the policy file.",
    "Apply a policy that blocks internet macros and stops users changing the setting.",
    "Review the attack surface reduction rules in Defender for Business against your line-of-business software.",
    "Decide separately how backups will meet the access and restore rules.",
  ],
  faqs: [
    { q: "Does Microsoft 365 Business Premium make us Essential Eight compliant?", a: "No licence does that by itself. Business Premium can use Conditional Access and includes Intune Plan 1 and Defender for Business, which can support several controls, but each still has to be configured, enforced on every device and evidenced. The Essential Eight is also an assessed set of eight controls, so a gap in one, such as backups, blocks the claim." },
    { q: "Are security defaults enough for maturity level one?", a: "They cover a large part of the multi-factor authentication control for Microsoft sign-ins, but level one also covers third-party services holding your sensitive data. Security defaults do not configure those services, so you still need MFA on your accounting, banking and other cloud tools." },
    { q: "Can we meet level two on Business Premium?", a: "Parts of it are supported, including phishing-resistant authentication strengths, device management and attack surface reduction. Level two also asks for central logging, incident reporting and jump servers, and those depend on how you set up your environment rather than on the licence alone." },
    { q: "Where can I find an official licence list for the Essential Eight?", a: "Microsoft's Essential Eight overview says the licence maps it links are a community project by Microsoft employees and not official documents. Ask your Microsoft partner to confirm the entitlement for your specific plan." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: MODEL },
    { label: "Microsoft Learn: ACSC Essential Eight overview and licensing note", url: "https://learn.microsoft.com/en-au/compliance/anz/e8-overview" },
    { label: "Microsoft Learn: Conditional Access overview and licence requirements", url: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview" },
    { label: "Microsoft Learn: Conditional Access authentication strengths", url: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths" },
    { label: "Microsoft Learn: Security defaults in Microsoft Entra ID", url: "https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults" },
    { label: "Microsoft Learn: What is Microsoft Defender for Business", url: "https://learn.microsoft.com/en-us/defender-business/mdb-overview" },
    { label: "Microsoft Learn: Device management in Microsoft 365 Business Premium", url: "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365bp-devices-enrollment" },
    { label: "Microsoft Learn: Macros from the internet are blocked by default in Office", url: "https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked" },
    { label: "Microsoft Learn: App Control for Business", url: "https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol" },
    { label: "Microsoft Learn: Windows Autopatch overview", url: "https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/multi-factor-authentication", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
