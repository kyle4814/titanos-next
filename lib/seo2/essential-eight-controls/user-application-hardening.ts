import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "user-application-hardening",
  label: "User application hardening",
  title: "Essential Eight User Application Hardening Guide",
  metaDescription: "What Essential Eight user application hardening asks of browsers, Office and PDF software at each maturity level, and the Microsoft rules that help meet it.",
  h1: "Essential Eight user application hardening: browsers, Office and PDF readers",
  intro: [
    "User application hardening switches off the features of everyday software that attackers abuse, and stops that software launching other programs. It covers three families: web browsers, the Microsoft Office suite and PDF software. At the first maturity level only the browser rules apply. From the second level, Office and PDF software must be stopped from creating child processes, and PowerShell activity must be logged.",
    "The model text is concrete, so this page maps each requirement to a setting you can check, using Microsoft's attack surface reduction (ASR) rules where they fit. Macro settings are a separate control, covered on [configuring Office macro settings](/essential-eight/controls/configuring-microsoft-office-macro-settings).",
  ],
  sections: [
    {
      h2: "What each maturity level asks",
      body: ["One point to correct a common summary: the November 2023 edition of the model does not mention Flash or Adobe Reader settings in this control. Flash appears only in the patching rules, which require unsupported copies to be removed."],
      table: {
        caption: "User application hardening requirements by maturity level, summarised from the ASD model (November 2023 edition)",
        head: ["Level", "Browsers", "Office and PDF", "Other"],
        rows: [
          ["One", "Internet Explorer 11 disabled or removed; no Java and no web advertisements processed from the internet; users cannot change browser security settings", "Not required", "Not required"],
          ["Two", "Level one, plus browsers hardened using ASD and vendor guidance, most restrictive wins", "Office and PDF software blocked from creating child processes; Office blocked from creating executable content and injecting code; OLE package activation prevented; both hardened; users cannot change settings", "PowerShell module, script block and transcription events, and command line process creation events, centrally logged"],
          ["Three", "Same as level two", "Same as level two", ".NET Framework 3.5 and Windows PowerShell 2.0 disabled or removed; PowerShell in Constrained Language Mode"],
        ],
      },
    },
    {
      h2: "Browser rules in plain terms",
      body: [
        "The Internet Explorer 11 rule still matters if an old machine, or a server, has it enabled for a legacy line-of-business site. Java and advertisement processing are the other level one items. ASD does not prescribe a product, so how you meet them is your choice: a managed browser setting, content filtering at the network edge, or a policy-installed extension. The test is that a staff member cannot undo it, and the model says so directly.",
        "From level two the browser must be hardened using ASD and vendor hardening guidance, with the stricter guidance winning when the two conflict. In practice that means working through the vendor's enterprise policy list for the browsers you allow, then recording which policies you set.",
      ],
    },
    {
      h2: "Stopping Office and PDF readers launching programs",
      body: [
        "A malicious document does harm by getting Word, Excel or a PDF reader to start something else, such as a command shell. Microsoft's ASR rules map neatly onto the model: Block all Office applications from creating child processes, Block Office applications from creating executable content, Block Office applications from injecting code into other processes, and Block Adobe Reader from creating child processes. Microsoft states that ASR rules are a Microsoft Defender Antivirus feature available on any Windows edition that includes it, and can be set locally with PowerShell or Group Policy, or centrally through Intune.",
        "Check the fine print before you rely on a rule. Microsoft says the Office child process rule is enforced only when Office is installed under the Program Files folders, and that the injection rule needs Office to be restarted and has no warn mode. The Adobe Reader rule covers Adobe Reader, so if staff use a different PDF reader you need that reader's own setting to meet the PDF requirement.",
        "Deploy each rule in audit mode first, since some line-of-business tools legitimately start other programs, then move to block mode and record the exceptions.",
      ],
    },
    {
      h2: "Logging and the PowerShell items",
      body: [
        "Levels two and three ask for PowerShell logging and command line process creation events to be centrally logged, and that the logs are protected from tampering. For a small business that means sending those Windows events to a service you do not administer day to day, so the evidence survives a compromised laptop.",
        "At level three the model asks you to remove .NET Framework 3.5 and Windows PowerShell 2.0, and to run PowerShell in Constrained Language Mode. Constrained Language Mode can break scripts your IT provider relies on, so inventory those first.",
      ],
    },
  ],
  checklistHeading: "Harden your user applications in ten steps",
  checklist: [
    "Confirm Internet Explorer 11 is disabled or removed on every device.",
    "Decide how Java and web advertisements are blocked in browsers, and document the method.",
    "Lock browser settings with a managed policy so users cannot change them.",
    "Work through the vendor hardening policy list for each browser you allow.",
    "Turn on the Office child process, executable content and code injection ASR rules in audit mode.",
    "Set the PDF reader to stop creating child processes, using the Adobe Reader rule or your reader's own setting.",
    "Review the audit logs for two to four weeks, then move the rules to block mode.",
    "Prevent users changing Office and PDF security settings.",
    "Send PowerShell and process creation events to a protected central log.",
    "Record each rule, its mode and any exception for your self-assessment.",
  ],
  faqs: [
    { q: "Does this control need Microsoft Defender for Endpoint?", a: "Not for the rules themselves. Microsoft says ASR rules are part of Defender Antivirus and can be configured locally. Defender for Endpoint adds central management, reporting and alerting, which makes the evidence easier to collect." },
    { q: "Is blocking Flash part of this control?", a: "In the November 2023 edition, no. Flash is named only in the patching rule that requires unsupported software to be removed. A device that still has Flash installed fails that patching rule at every level." },
    { q: "Do these rules apply to Mac and mobile devices?", a: "The ASD model's wording is about Microsoft Office, Windows PowerShell, Internet Explorer 11 and general browser and PDF settings on enterprise systems. The Essential Eight was designed for internet-connected networks, and ASD says other environments, including enterprise mobility, may need other strategies." },
    { q: "Will these rules break our software?", a: "Some line-of-business tools do start child processes for benign reasons, and Microsoft says so for the Office rule. That is why you test in audit mode and record exceptions instead of enabling blocks blind." },
  ],
  sources: [
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "Microsoft, attack surface reduction rules reference", url: "https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-reference" },
    { label: "ASD, Restricting Microsoft Office macros", url: "https://www.cyber.gov.au/publication/restricting-microsoft-office-macros" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/configuring-microsoft-office-macro-settings", "/essential-eight/controls/patching-applications", "/templates/essential-eight-self-assessment-checklist"],
  updated: "2026-12-01",
};

export default entry;
