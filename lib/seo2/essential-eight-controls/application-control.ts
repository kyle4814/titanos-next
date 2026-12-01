import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "application-control",
  label: "Application control",
  title: "Essential Eight Application Control for Small Business",
  metaDescription: "What Essential Eight application control asks at each maturity level, how App Control for Business and AppLocker fit a small Windows fleet, and common blockers.",
  h1: "Essential Eight application control: allowlisting on a small Windows fleet",
  intro: [
    "Application control means only software your business has approved can run on a computer. Anything else, including a ransomware file a staff member double-clicks, is stopped before it executes. The Australian Signals Directorate (ASD) treats it as one of the most effective of the eight strategies, and the maturity model asks for it first on workstations, then on servers, then on drivers as the levels rise.",
    "This page covers what ASD counts as application control (and what it does not), how the two Microsoft tools compare for a small fleet, and the blockers that stall most rollouts. Read it with the [control-by-control overview](/essential-eight/controls) and the [self-assessment checklist](/templates/essential-eight-self-assessment-checklist).",
  ],
  sections: [
    {
      h2: "What ASD counts as application control",
      body: [
        "ASD's guidance says application control restricts the execution of executables, software libraries, scripts, installers, compiled HTML, HTML applications and control panel applets to an organisation-approved set. At the third maturity level drivers are added to that list.",
        "The same guidance lists things that look similar but do not count: a portal for installing approved apps, web or email filtering that stops downloads, a cloud reputation check before an app runs, and a next-generation firewall that spots which application generated traffic. A tool that only scores reputation therefore does not satisfy the control by itself, because it decides by popularity rather than by your approved list.",
        "ASD also says which rule types hold up. Cryptographic hash rules, publisher certificate rules that combine the publisher name and the product name, and path rules are suitable when done properly. A path rule is only safe if the file system permissions stop ordinary users writing into that folder. Rules based on file names or package names are not suitable, because an attacker can rename a file in seconds.",
      ],
    },
    {
      h2: "What each maturity level asks",
      body: ["The model adds scope and evidence at each step. The wording below is condensed from the November 2023 edition, which was the edition on ASD's maturity model page when this page was checked."],
      table: {
        caption: "Application control requirements by maturity level, summarised from the ASD model",
        head: ["Level", "Where it must be enforced", "Extra requirements"],
        rows: [
          ["One", "Workstations, applied to user profiles and temporary folders used by the operating system, browsers and email clients", "Approved set covers executables, libraries, scripts, installers, compiled HTML, HTML applications and control panel applets"],
          ["Two", "Level one, plus internet-facing servers and all other locations on those machines", "Microsoft's recommended application blocklist; rulesets validated at least annually; allowed and blocked events centrally logged"],
          ["Three", "Level two, plus non-internet-facing servers", "Drivers restricted to an approved set; Microsoft's vulnerable driver blocklist; log analysis extended to workstations and all servers"],
        ],
      },
    },
    {
      h2: "App Control for Business or AppLocker",
      body: [
        "Microsoft's comparison page says App Control for Business (the product formerly called Windows Defender Application Control, and named WDAC in ASD's guide) can be applied on any client edition of Windows 10 or Windows 11 and on Windows Server 2016 and later. Its policies cover the whole machine and every user on it, and rules can use the signing certificate, file hash, file path, a trusted installer process, or Microsoft's reputation service.",
        "AppLocker is the older tool. Microsoft says it continues to receive security fixes but not new features, and that most customers who can use App Control should do so. AppLocker is still the better fit when you need different rules for different users on a shared computer, or must cover older Windows versions. Microsoft also suggests App Control as the strict base with AppLocker added on top for per-user exceptions.",
        "For a small business the practical difference is deployment. App Control policies can be pushed through Intune, Configuration Manager or a PowerShell script, while AppLocker policies are usually delivered by Group Policy or MDM. If you have no domain and no management tool, plan to add one first, because hand-configuring every laptop is where rollouts die.",
      ],
    },
    {
      h2: "The blockers that stall small rollouts",
      body: [
        "The first blocker is an unknown software list. Staff install tools over the years, so the first job is an inventory, which audit mode produces by logging what would have been blocked while still letting it run. Run audit mode for a few weeks across a normal month-end before enforcing anything.",
        "The second is software that updates itself into user folders, such as some video call and design tools. A path rule on a user folder is unsafe, so these need publisher rules, and some vendors sign poorly. Where a vendor cannot be signed or hashed sensibly, record an exception, name the owner and set a review date, which is how ASD's model expects exceptions to be handled.",
        "The third is the people problem: a blocked tool during a client deadline. Decide in advance who can approve a new application the same day and how fast, or staff will ask for the control to be switched off.",
      ],
    },
  ],
  checklistHeading: "Start application control in ten steps",
  checklist: [
    "List every workstation and server and note the Windows edition and how each is managed.",
    "Decide the target maturity level for application control, remembering ASD advises the same level across all eight strategies.",
    "Choose App Control for Business unless you need per-user rules or must cover older Windows versions.",
    "Build a starter policy from a clean reference machine rather than from a tired old laptop.",
    "Run the policy in audit mode for at least a month and review every logged block.",
    "Use publisher plus product rules or hashes, and avoid file-name rules.",
    "Remove write access to any folder you use in a path rule, so users cannot drop files there.",
    "Add Microsoft's recommended application blocklist to the policy.",
    "Switch to enforcement on a small pilot group first, then the rest.",
    "Record the approval route for new software, a quarterly ruleset review and the date of each annual validation.",
  ],
  faqs: [
    { q: "Does antivirus count as application control?", a: "No. Antivirus blocks known bad files, while application control blocks everything not on an approved list. ASD says application control should not replace antivirus and other security software, and that the two work together." },
    { q: "Can a small business reach maturity level one without a server?", a: "Yes. Level one covers workstations only, and App Control for Business policies can be deployed with Intune or a PowerShell script on a machine that is not joined to a domain. The work is in the inventory and the testing, not in a server." },
    { q: "Is Smart App Control enough?", a: "ASD's guide does not list it as a method, and its description of what is not application control includes reputation checks before execution. Treat Smart App Control as a helpful extra on a personal-style device, and use an explicit policy for the assessed environment." },
    { q: "How often must the rules be reviewed?", a: "From maturity level two the model asks for application control rulesets to be validated on an annual or more frequent basis. In practice, tie the review to any new line-of-business software and to the yearly check." },
  ],
  sources: [
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD, Implementing application control", url: "https://www.cyber.gov.au/publication/implementing-application-control" },
    { label: "Microsoft, App Control and AppLocker overview", url: "https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol-and-applocker-overview" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/configuring-microsoft-office-macro-settings", "/essential-eight/controls/user-application-hardening", "/templates/essential-eight-self-assessment-checklist"],
  updated: "2026-12-01",
};

export default entry;
