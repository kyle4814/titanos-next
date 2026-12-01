import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "configuring-microsoft-office-macro-settings",
  label: "Microsoft Office macro settings",
  title: "Essential Eight: Configuring Office Macro Settings",
  metaDescription: "How to meet the Essential Eight Office macro control: block macros from the internet, use trusted locations or signing, and Intune or Group Policy settings.",
  h1: "Configuring Microsoft Office macro settings for the Essential Eight",
  intro: [
    "A macro is a small program stored inside a Word, Excel or other Office file. Attackers use them because a staff member only has to open an attachment and click one button. The Essential Eight control called restricting Microsoft Office macros asks that macros are off for people who do not need them, that macros in files from the internet are blocked, and that nobody can quietly change those settings.",
    "This page takes the control as ASD wrote it, then shows the settings in Microsoft's own documentation, including a catch for businesses on Microsoft 365 Apps for business. It sits beside the Office rules in [user application hardening](/essential-eight/controls/user-application-hardening).",
  ],
  sections: [
    {
      h2: "The four approaches ASD ranks",
      body: [
        "ASD's guidance gives an order of preference. First, disable all macros, which it rates very high for security and low for implementation difficulty. Second, allow only macros digitally signed by a trusted publisher. Third, allow macros from trusted locations. Fourth, let users decide case by case, but only with extra measures such as blocking internet files, macro antivirus scanning and blocking Win32 API calls. Letting users decide with no extra measures is called a significant risk, and enabling all macros is described as something that should never be implemented.",
        "The default for anyone without a demonstrated business requirement is the first approach. Most small businesses have one or two macro users, often in finance with a spreadsheet, so the realistic design is macros off for everyone and a narrow exception for named people.",
      ],
    },
    {
      h2: "What each maturity level asks",
      body: ["Level one has four requirements, and the later levels add precision."],
      table: {
        caption: "Office macro requirements by maturity level, summarised from the ASD model (November 2023 edition)",
        head: ["Level", "Requirements added"],
        rows: [
          ["One", "Macros disabled for users with no demonstrated business need; macros in internet files blocked; macro antivirus scanning enabled; users cannot change macro security settings"],
          ["Two", "Level one, plus macros blocked from making Win32 API calls"],
          ["Three", "Level two, plus only sandboxed, trusted location or trusted publisher macros may run; macros checked for malicious code before signing; only privileged users who check macros can write to trusted locations; untrusted publishers and non-V3 signatures cannot be enabled by users; trusted publisher list validated at least annually"],
        ],
      },
    },
    {
      h2: "The settings in Microsoft's documentation",
      body: [
        "Since 2022 Office on Windows blocks macros in files that carry the Mark of the Web, the label Windows adds to downloads and email attachments from the internet. Microsoft says this applies to Access, Excel, PowerPoint, Project, Publisher, Visio and Word, and not to Office on Mac, Android, iOS or the web. Microsoft also recommends turning on the policy named Block macros from running in Office files from the Internet, so the protection does not depend on a default.",
        "Here is the catch for small businesses. Microsoft states that policies can be used only with Microsoft 365 Apps for enterprise, and are not available for Microsoft 365 Apps for business. If you are on the business plan, you still get the default block, but you may not be able to prove it with a policy or stop users changing the setting. That is a gap to record, or a reason to move to a plan that supports Cloud Policy or Intune settings.",
        "Where the policy is available it can be set through Cloud Policy in the Microsoft 365 Apps admin center, the Intune admin center, or Group Policy, with a separate setting for each of the seven apps. For users who do need macros, Microsoft's baseline is the VBA Macro Notification Settings policy set to disable all except digitally signed macros, with the signing certificate installed as a trusted publisher on devices.",
      ],
    },
    {
      h2: "Trusted locations and signing without a trap",
      body: [
        "A trusted location is a folder whose files open with macros enabled, so whoever can write to it can run code on every machine that trusts it. ASD says to let only a small group of approved people add or change files there, and Microsoft advises using trusted locations sparingly and avoiding network locations as trusted locations.",
        "Signing has its own trap. ASD recommends limiting trusted publishers to certificates your organisation controls, since a third-party certificate can be stolen in a supply chain attack. Microsoft warns that a trusted publisher is a Windows-wide setting, and that every macro signed with the same certificate will run.",
        "Files from SharePoint or OneDrive often come without the Mark of the Web when opened in the desktop app, so legitimate macro files may keep working there. Microsoft cautions that adding SharePoint to Trusted Sites lets anyone who can upload to that site bypass the block.",
      ],
    },
  ],
  checklistHeading: "Lock down macros in eight steps",
  checklist: [
    "List who in the business genuinely uses macros and which files they need.",
    "Check whether you run Microsoft 365 Apps for business or for enterprise, since that decides which policy tools exist.",
    "Turn on the policy blocking macros from the internet for all seven apps, or confirm the default block is active.",
    "Disable macros for everyone without a demonstrated business need.",
    "For named macro users, sign the approved macros and install the certificate as a trusted publisher.",
    "Remove users' ability to add trusted publishers or change Trust Center macro settings.",
    "Have someone other than the macro author review each macro before it is signed or placed in a trusted location.",
    "Record the settings, the exception list and the review date for your self-assessment.",
  ],
  faqs: [
    { q: "Do macros still matter now Microsoft blocks them by default?", a: "Yes. The default only covers files with the Mark of the Web, and files from some network shares, USB drives or synced folders may not carry it. ASD's model also asks that users cannot change the setting, which a default alone does not show." },
    { q: "Can staff unblock a file themselves?", a: "Microsoft says users can open the file properties and tick Unblock, or administrators can use the Unblock-File cmdlet. That is why ASD asks for macro security settings that users cannot change, and why training matters." },
    { q: "What is a V3 signature?", a: "The model uses the term without defining it. Its level three requirement says macros signed with signatures other than V3 cannot be enabled through the Message Bar or Backstage View, so ask your IT provider or Microsoft which signature version your signing tool produces." },
    { q: "Does blocking macros stop all Office attacks?", a: "No. Attackers also use other file features and exploits, which is why the Essential Eight pairs this control with patching and with Office restrictions in user application hardening." },
  ],
  sources: [
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD, Restricting Microsoft Office macros", url: "https://www.cyber.gov.au/publication/restricting-microsoft-office-macros" },
    { label: "Microsoft, macros from the internet are blocked by default in Office", url: "https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/user-application-hardening", "/essential-eight/controls/application-control", "/templates/essential-eight-self-assessment-checklist"],
  updated: "2026-12-01",
};

export default entry;
