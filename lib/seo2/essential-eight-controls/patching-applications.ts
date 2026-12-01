import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "patching-applications",
  label: "Patching applications",
  title: "Essential Eight Patching Applications: Timeframes",
  metaDescription: "The Essential Eight patching applications timeframes by maturity level, which apps need the two week rule, and how a small business can scan and prove it.",
  h1: "Essential Eight patching applications: the timeframes and how to meet them",
  intro: [
    "Patching applications means installing vendor security updates for the software your staff use, within a set time of release. For the most exposed software, the Australian Signals Directorate (ASD) wants it done within two weeks, and within 48 hours when the vendor rates the flaw critical or a working exploit exists. The control also asks you to find missing patches by scanning, and to remove software the vendor no longer supports.",
    "This page lays out the timeframes by software type, the scanning cadence behind them, and a plan for a business without a dedicated IT team. Operating system patching has its own timeframes and is covered on [patching operating systems](/essential-eight/controls/patching-operating-systems).",
  ],
  sections: [
    {
      h2: "Which software gets which clock",
      body: [
        "The model splits applications into three groups, and the group decides the clock. The first is online services, meaning things you run on the internet, such as a customer portal or webmail you host. The second is office productivity suites, web browsers and their extensions, email clients, PDF software and security products, which ASD calls commonly targeted. The third is everything else installed on workstations and servers, such as a CAD package or accounting client.",
        "A browser extension counts as part of the browser group, which surprises many owners. Extensions update on their own schedule and are a regular route for malicious code, so include them in your inventory.",
      ],
      table: {
        caption: "Patch timeframes for applications by maturity level, summarised from the ASD model (November 2023 edition)",
        head: ["Software group", "Level one", "Level two", "Level three"],
        rows: [
          ["Online services", "48 hours if critical or exploited, otherwise two weeks", "Same as level one", "Same as level one"],
          ["Office suites, browsers and extensions, email clients, PDF software, security products", "Two weeks", "Two weeks", "48 hours if critical or exploited, otherwise two weeks"],
          ["Other applications", "No timeframe set", "One month", "One month"],
        ],
      },
    },
    {
      h2: "Scanning is part of the control",
      body: [
        "You cannot meet a two week target if you do not know what is missing. The model asks for an automated method of asset discovery at least fortnightly, and a vulnerability scanner with an up-to-date database. The scanner must run at least daily against online services and at least weekly against the commonly targeted group. From level two it must also check other applications at least fortnightly.",
        "ASD's patching guidance explains why a plain update status is not enough: a patch can fail silently or wait for a restart, leaving a machine reported as updated when it is not. Where you cannot run a scanner, the guidance says to follow vendor documentation and carry out manual audits instead.",
      ],
    },
    {
      h2: "A plan for a small fleet with no IT team",
      body: [
        "Start with automatic updates for the commonly targeted group, since browsers and PDF readers can update themselves. Then check the settings really are on, and that machines are restarted often enough for updates to finish. Microsoft 365 Apps on Windows are controlled by an update channel, and Microsoft's own documentation tells organisations to move devices off the Semi-Annual Enterprise Channel (Preview), which it deprecated from July 2025, so confirm which channel your devices use.",
        "ASD's guidance for stretched teams is to prioritise: internet-facing systems first, then important network devices, servers and the workstations of high-risk users such as senior managers, finance, sales and anyone with administrator rights. It also says smaller organisations may skip pre-testing and rely on a rollback option instead, because the protection from fixing an exploited flaw outweighs the occasional faulty patch.",
        "Where a patch does not exist, ASD supports temporary workarounds, such as disabling the vulnerable feature or blocking access to it, with the patch applied once it ships.",
      ],
    },
    {
      h2: "Removing what no longer gets patches",
      body: [
        "Every maturity level asks that online services, and the commonly targeted software groups (including Adobe Flash Player, which the model still names in its removal rule), are removed once vendors stop supporting them. Level three extends the rule to all other applications. An old copy of an accounting package or a PDF editor is a quiet failure of this control because nothing nags you about it.",
        "Cloud use does not remove the duty. ASD notes that under Infrastructure-as-a-Service you remain responsible for patching your own applications and operating systems, while a software-as-a-service provider patches its own platform.",
      ],
    },
  ],
  checklistHeading: "Meet the application patching target in nine steps",
  checklist: [
    "Build an inventory of every application, browser extension and plugin on each device.",
    "Sort each item into online service, commonly targeted or other.",
    "Turn on automatic updates for browsers, PDF software, email clients and security products.",
    "Confirm your Microsoft 365 Apps update channel is current and supported.",
    "Set a fortnightly discovery run and a scan schedule matching the model for each group.",
    "Record the release date and install date of each critical patch so you can show the 48 hour or two week result.",
    "Remove any application the vendor no longer supports, or isolate it and record the exception.",
    "Patch internet-facing and high-risk users first when time is short.",
    "Review the report monthly and keep two months of evidence.",
  ],
  faqs: [
    { q: "Do I patch the day a patch is released?", a: "Not necessarily. For commonly targeted software the Essential Eight asks for two weeks at levels one and two, and 48 hours for critical or exploited flaws at level three. Many businesses simply set automatic updates and meet both clocks without thinking about them." },
    { q: "What counts as critical?", a: "The model says patches within 48 hours apply when the vendor assesses the vulnerability as critical, or when working exploits exist. Subscribe to the vendor's security notices and to ASD's alerts so you see those ratings." },
    { q: "Are browser extensions really in scope?", a: "Yes. The model names web browsers and their extensions together, for both scanning and patching, so an out-of-date extension is a gap." },
    { q: "Does the Essential Eight say which scanner to buy?", a: "No. It asks for a vulnerability scanner with an up-to-date database and gives the cadence. Choose a tool that reports missing patches for your software list, and check its reports match what you see on a sample machine." },
  ],
  sources: [
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD, Patching applications and operating systems", url: "https://www.cyber.gov.au/publication/patching-applications-and-operating-systems" },
    { label: "Microsoft, macros from the internet are blocked by default (update channel notes)", url: "https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/patching-operating-systems", "/essential-eight/controls/user-application-hardening", "/templates/essential-eight-self-assessment-checklist"],
  updated: "2026-12-01",
};

export default entry;
