import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "patching-requirement-for-cyber-insurance",
  label: "Patching requirement",
  title: "Patching and Cyber Insurance: Timeframes and Evidence",
  metaDescription: "How cyber insurance forms ask about patching, what ASD's Essential Eight says about timeframes for critical fixes, and the evidence to keep for a claim.",
  h1: "Patching and cyber insurance: timeframes insurers ask about",
  intro: [
    "Cyber insurance forms ask how quickly you install security updates, and some ask for a number of days for critical fixes. The honest answer comes from what your systems actually do, so the first step is to find out, not to pick the number that looks best. A single missed update on a firewall or a remote access server is a common way in for attackers, and it is exactly what a claims investigator checks.",
    "This page sets out the timeframes ASD uses in the Essential Eight, what counts as critical, what a form is really asking about, and the evidence worth keeping. It also explains why a patching answer matters after the policy starts, not only on the proposal. General information, not insurance or legal advice.",
  ],
  sections: [
    {
      h2: "What ASD treats as a reasonable timeframe",
      body: [
        "ASD's Essential Eight maturity model sets out patching timeframes in two controls, one for applications and one for operating systems. They give a useful benchmark when a form asks how fast you patch. At the first maturity level the model says patches for online services are applied within 48 hours of release when vulnerabilities are assessed as critical by vendors or when working exploits exist, and within two weeks when they are non-critical and no working exploits exist.",
        "The same two-week limit applies to office productivity suites, web browsers and their extensions, email clients, PDF software and security products. For operating systems, internet-facing servers and network devices follow the 48 hour and two week pattern, while workstations and non-internet-facing servers and devices are patched within one month of release. Unsupported software is expected to be removed or replaced.",
      ],
      table: {
        caption: "Essential Eight maturity level one patching timeframes (ASD)",
        head: ["What is being patched", "Critical or exploit exists", "Otherwise"],
        rows: [
          ["Online services and internet-facing servers or network devices", "Within 48 hours of release", "Within two weeks of release"],
          ["Office suites, browsers, email clients, PDF software, security products", "Within two weeks of release", "Within two weeks of release"],
          ["Operating systems on workstations and internal servers or devices", "Within one month of release", "Within one month of release"],
        ],
      },
    },
    {
      h2: "What counts as critical",
      body: [
        "The model uses two tests: the vendor rates the vulnerability as critical, or a working exploit exists. You do not have to rate vulnerabilities yourself. Vendors such as Microsoft publish severity ratings with each update, and ASD publishes alerts when serious problems are being exploited. The practical rule for a small business is that anything the vendor calls critical, or any update on a firewall, VPN or remote access product that mentions active exploitation, is dealt with in days, not at the next monthly round.",
        "Forms rarely define critical, so use the vendor's definition and say so. If your honest process is a monthly patch window, tell the broker that and ask whether a separate fast path for critical fixes is needed.",
      ],
    },
    {
      h2: "Two questions hiding in one",
      body: [
        "A patching question usually mixes a process question and a coverage question. The process question is how fast you apply updates. The coverage question is whether every device is included. Laptops that rarely connect to the office, a forgotten network storage box, a printer and an old website plugin are the usual gaps.",
        "ASD's small business handbook recommends turning on automatic updates wherever possible, regularly checking that updates are applying across all devices, and replacing products that no longer receive manufacturer updates. Automatic updates are the cheapest way to meet the fast timeframes, because they remove the delay between release and install.",
      ],
    },
    {
      h2: "Why patching matters after you are insured",
      body: [
        "Insurance is not only about the proposal. After the policy starts, section 54 of the Insurance Contracts Act 1984 deals with an insurer refusing a claim because of an act or omission by the insured after the contract was made. Where the omission could reasonably be regarded as capable of causing or contributing to the loss, the insurer may refuse the claim; where the insured proves none of the loss was caused by it, the insurer cannot refuse because of it alone. The Act treats an omission as an act for this purpose.",
        "In plain terms, if a policy condition says you will apply critical patches within a set time and a known unpatched fault was the way in, expect that to be examined. Whether a policy actually contains such a condition, and how section 54 applies to it, is a question for the policy wording and a lawyer or broker. The practical lesson is to keep to what you told the insurer, and to tell the broker if your process changes.",
      ],
    },
    {
      h2: "Evidence that shows you patch",
      body: [
        "Most small businesses can show this with a few exports. Windows Update for Business, Microsoft Intune or your remote management tool can list devices by update status. Browsers and office software show their version in settings. Firewall and router consoles show firmware versions, and the vendor's release notes show what each version fixed.",
        "Keep a dated export every quarter, and keep a note whenever a critical patch is released and installed, with both dates. Two or three examples where you installed a critical fix within the stated time are more convincing than a policy document nobody follows.",
      ],
    },
  ],
  checklistHeading: "Show your patching on the form",
  checklist: [
    "Write down the question as the form states it, including any number of days.",
    "List every device and service that needs updates: computers, phones, servers, firewalls, routers, printers, websites and plugins.",
    "Turn on automatic updates for operating systems, browsers and office software.",
    "Subscribe to vendor security notices for your firewall, remote access and accounting software.",
    "Set a rule for critical fixes: for internet-facing items, install within 48 hours of release.",
    "Check firmware on firewalls, routers and network storage, which do not update themselves.",
    "Replace or isolate anything the vendor no longer supports.",
    "Export update status for all devices each quarter and file it with the date.",
    "Record two examples where a critical fix was installed on time.",
    "Answer the form with your real timeframes and tell your broker if they change.",
  ],
  faqs: [
    { q: "Do I have to patch within 48 hours to be insurable?", a: "No. The 48 hour figure is ASD's benchmark for critical fixes on internet-facing systems, not a legal rule. Insurers set their own conditions, and some ask for a number of days. Answer with what you actually do and ask your broker how the insurer treats it." },
    { q: "What if a patch breaks something?", a: "Test on a spare device or a small group first and keep a way to roll back. Delaying a critical fix on an internet-facing system for testing is a risk you should record and tell your IT provider about, with a date for completing it." },
    { q: "Does patching include phones and tablets?", a: "Yes, if they access business email or data. Turn on automatic updates and set a minimum operating system version in your device management tool or email settings if you have one." },
    { q: "Is a managed IT provider responsible for patching?", a: "Only if your agreement says so. Ask for the scope in writing: which devices, which software, what timeframes and what reports you receive. The answer on the form is still yours." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model (patch applications and operating systems)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD small business cyber security handbook, protecting devices, systems and networks", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks" },
    { label: "Insurance Contracts Act 1984 (sections 21 and 54), Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/endpoint-detection-and-response-requirement", "/cyber-insurance/multi-factor-authentication-requirement", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
