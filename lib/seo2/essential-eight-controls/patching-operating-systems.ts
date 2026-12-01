import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "patching-operating-systems",
  label: "Patching operating systems",
  title: "Essential Eight Patching Operating Systems Guide",
  metaDescription: "Essential Eight operating system patching: the one month and two week timeframes, the 48 hour rule, supported versions and Windows 10 end of support.",
  h1: "Essential Eight patching operating systems: timeframes and Windows 10 end of support",
  intro: [
    "Operating system patching asks for security updates to be installed within a fixed time of release, depending on how exposed the device is. Internet-facing servers and network devices get two weeks, or 48 hours for critical flaws. Workstations and internal servers get one month at the first two maturity levels. The control also says operating systems the vendor no longer supports must be replaced, which makes Windows 10 a live issue for many businesses.",
    "Application updates run to a different schedule and are covered under [patching applications](/essential-eight/controls/patching-applications). This page deals with the operating system layer: Windows, server software and the firmware-driven network gear in your office.",
  ],
  sections: [
    {
      h2: "The timeframes by device type",
      body: [
        "The model separates devices into two groups. Internet-facing means servers and network devices that can be reached from the internet, such as a firewall, a router with a management port exposed, or a web server. Everything else is workstations, non-internet-facing servers and non-internet-facing network devices, which includes staff laptops and an office file server.",
      ],
      table: {
        caption: "Operating system patch timeframes by maturity level, summarised from the ASD model (November 2023 edition)",
        head: ["Device group", "Levels one and two", "Level three"],
        rows: [
          ["Internet-facing servers and network devices", "48 hours if critical or exploited, otherwise two weeks", "Same"],
          ["Workstations, non-internet-facing servers and network devices", "One month", "48 hours if critical or exploited, otherwise one month"],
          ["Drivers and firmware", "Not required", "Scanned fortnightly; 48 hours if critical or exploited, otherwise one month"],
        ],
      },
    },
    {
      h2: "Finding what is missing",
      body: [
        "Timeframes are only meaningful with scanning. For operating systems the model asks for a vulnerability scanner at least daily on internet-facing servers and network devices, and at least fortnightly on workstations and internal systems, plus a fortnightly asset discovery run so no device is forgotten. At level three the fortnightly scan extends to drivers and firmware.",
        "ASD's patching guidance suggests a priority order when resources are thin: internet-facing systems first, important network devices and servers next, then workstations of high-risk users such as managers and finance staff. Many offices overlook the router and the firewall, which are internet-facing operating systems in their own right and often go years without a firmware update.",
      ],
    },
    {
      h2: "Supported versions and the Windows 10 question",
      body: [
        "Every maturity level contains the rule that operating systems no longer supported by their vendor are replaced. Microsoft's page states that Windows 10 support ended on 14 October 2025, and that the free upgrade to Windows 11 is available on eligible PCs through Windows Update.",
        "Microsoft describes an Extended Security Updates programme for Windows 10 version 22H2 that runs to 12 October 2027, provides critical and important security updates only, and excludes new features and general technical support. Its consumer enrolment options include a no-cost route by syncing PC settings, 1,000 Microsoft Rewards points, or a one-time payment of AU$44.95 including tax, with one licence covering up to 10 devices. Microsoft also says devices managed by an organisation or under enterprise licensing are excluded from that consumer route, so a business should ask its Microsoft reseller about commercial terms rather than assuming it applies.",
        "The ASD model does not mention Extended Security Updates, so whether an assessor treats an enrolled Windows 10 machine as vendor-supported is a question to settle with the assessor before you rely on it. The lower-risk plan is to move to Windows 11 where the hardware allows it, and to list unsupported-hardware machines as exceptions with a replacement date. Microsoft says Microsoft 365 Apps on Windows 10 receive security updates until 10 October 2028, which protects the applications but does not extend the operating system.",
      ],
    },
    {
      h2: "Faults, restarts and freeze periods",
      body: [
        "ASD acknowledges that patches sometimes fail, and says smaller organisations might skip testing and keep a rollback mechanism instead. It also says a change freeze should still allow patching for critical vulnerabilities, especially within 48 hours for internet-facing infrastructure, since attackers do not observe your freeze.",
        "The common hidden failure is the pending restart. A laptop that has downloaded an update but not restarted shows as patched in some reports and is not. Set a restart deadline in your update policy and check the scanner's view, not the update screen alone.",
      ],
    },
  ],
  checklistHeading: "Meet the operating system patching target in nine steps",
  checklist: [
    "List every device with an operating system, including routers, firewalls, NAS drives and servers.",
    "Mark each as internet-facing or not.",
    "Replace or isolate any device running an operating system the vendor no longer supports.",
    "Check each Windows 10 machine for Windows 11 eligibility and plan upgrades or replacements.",
    "Turn on automatic updates and set a restart deadline.",
    "Run a fortnightly discovery and scan, and daily for internet-facing devices where a scanner is available.",
    "Update router and firewall firmware on a diarised schedule.",
    "Keep a record of release and install dates for critical patches.",
    "Ask your assessor, insurer or reseller how they treat Extended Security Updates before you rely on them.",
  ],
  faqs: [
    { q: "Is one month the target for laptops?", a: "At levels one and two, yes: operating system patches for workstations are due within one month of release. At level three critical or exploited vulnerabilities must be patched within 48 hours." },
    { q: "Does a router count as internet-facing?", a: "A router or firewall that exposes a management interface or services to the internet counts as an internet-facing network device. Even a device with no exposed services is a network device and falls under the one month rule." },
    { q: "Is Windows 10 now a failure of the Essential Eight?", a: "Microsoft ended Windows 10 support on 14 October 2025, and the model says unsupported operating systems are replaced. A device enrolled in Extended Security Updates is a grey area the model does not address, so record your position and your plan." },
    { q: "What if our line-of-business software only runs on an old Windows version?", a: "Treat it as a documented exception. ASD's model says to minimise exceptions and their scope, use compensating controls, and keep the exception approved and reviewed. Isolating that device from the internet and from other systems is the usual compensating control." },
  ],
  sources: [
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD, Patching applications and operating systems", url: "https://www.cyber.gov.au/publication/patching-applications-and-operating-systems" },
    { label: "Microsoft, Windows 10 end of support and Extended Security Updates", url: "https://www.microsoft.com/en-au/windows/end-of-support" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/patching-applications", "/essential-eight/controls/restricting-administrative-privileges", "/templates/essential-eight-self-assessment-checklist"],
  updated: "2026-12-01",
};

export default entry;
