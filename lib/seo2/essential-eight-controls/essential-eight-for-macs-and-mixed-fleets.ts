import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-for-macs-and-mixed-fleets",
  label: "Macs and mixed fleets",
  title: "Essential Eight for Macs, iPhones and Linux Devices",
  metaDescription: "How the Essential Eight applies to macOS, iOS and Linux devices in a mixed fleet, which controls need different tools and how to keep one clear register.",
  h1: "Essential Eight for Macs, iPhones and mixed device fleets",
  intro: [
    "The Essential Eight is not written for Windows alone. ASD's maturity model describes the eight strategies in general terms and applies them to workstations, servers, network devices and the services you use. A Mac, a Linux laptop or a phone that touches business data is in scope in the same way a Windows PC is. What changes is the tool you use to meet each control, not whether the control applies.",
    "This page goes through the eight controls for a business that runs a mix of Windows, macOS, iOS, Android and Linux, and shows how to keep the whole fleet in one register. Some of the model's wording refers to Microsoft products by name, so read the current model for the exact text. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why a mixed fleet is not a gap in the model",
      body: [
        "The model sets outcomes. Software that is not patched within the timeframe is a finding whether it runs on Windows or macOS. Administrator access that is not controlled is a finding on any platform. A common mistake is to assume that a platform with a good reputation sits outside the exercise, so the Macs get skipped in the device list and the assessment misses them.",
        "Another mistake is the reverse, where a business applies a Windows-only tool and calls the job done. Whatever platform you use, the test is whether each control is met on every device that handles business data.",
      ],
    },
    {
      h2: "Control by control on macOS, iOS and Linux",
      body: [
        "Patching: both Apple and Linux vendors publish security updates, and the model's timeframes apply to the operating system and the applications. Use a management tool to see which devices are behind, because individual users rarely notice. Where a device is too old to receive updates, treat it as unsupported and replace it.",
        "Application control: macOS supports controls on what can run, through built-in features and through management tools. iOS limits software to the App Store or managed distribution, which helps but does not remove the need to decide which apps are allowed. On Linux, use the distribution's own mechanisms and allow only software from sources you manage.",
        "Hardening and macros: Office macro settings apply where Office runs on a Mac, and the browser and PDF settings apply to whatever software people use. Administrative privileges: a day-to-day user should not be an administrator on a Mac or a Linux machine, and admin tasks should use a separate account. MFA and backups are service-level controls and apply regardless of device, though backup tools must support each platform.",
      ],
    },
    {
      h2: "One management layer for every device",
      body: [
        "The practical answer for a growing fleet is a device management service that covers all the platforms you run. It gives you a live device list, enforces update and passcode settings, and lets you remove a lost device's access. Without it, the evidence for most controls is a spreadsheet that goes out of date.",
        "For a very small firm the first step can be modest: a shared list that records each device, its owner, its operating system version and the date it was last confirmed updated. A list that is accurate beats a tool that is half deployed.",
      ],
      bullets: [
        "Record the platform, the model and the owner of every device.",
        "Record the operating system version and the date it was last checked.",
        "Mark any device that no longer receives updates.",
      ],
    },
    {
      h2: "Phones and tablets",
      body: [
        "Phones are where many staff read email and approve sign-ins, so they are a common weak point. Require a passcode and device encryption, keep the operating system current, and require that the authenticator app on the phone is protected by the device lock. Treat a phone used for MFA as part of your authentication system and not as personal equipment.",
        "If staff use their own phones, see [remote and hybrid staff](/essential-eight/controls/essential-eight-for-remote-and-hybrid-staff) for how to handle personal devices.",
      ],
    },
    {
      h2: "Assessing a mixed fleet",
      body: [
        "Decide in your scope statement which devices are included, and test a sample of each platform rather than only the easiest one. Document the tool you used for each control on each platform. An assessor will want to see that the Macs were examined, not assumed. [Scoping your environment](/essential-eight/controls/essential-eight-scoping-your-environment) covers how to write that statement.",
      ],
    },
  ],
  checklistHeading: "Mixed fleet checklist",
  checklist: [
    "List every device that handles business data, by platform, owner and operating system version.",
    "Mark devices that no longer receive vendor security updates and plan to replace them.",
    "Choose a management tool that supports every platform you run.",
    "Enable automatic updates and check the report weekly.",
    "Remove administrator rights from day-to-day accounts on Macs and Linux machines.",
    "Decide which applications are allowed on each platform and block the rest where you can.",
    "Apply browser and document software hardening on every platform.",
    "Turn on passcodes and disk encryption on laptops, phones and tablets.",
    "Confirm that your backup service covers each platform and test a restore on each.",
    "Add each platform to your scope statement and evidence register.",
  ],
  faqs: [
    { q: "Do Macs need antivirus for the Essential Eight?", a: "The model does not name antivirus as one of the eight strategies, though some requirements mention scanning. Focus on the eight controls on each device and choose security software on the merits of your environment." },
    { q: "Does iOS count as a workstation in the model?", a: "The model uses terms such as workstations and servers, and ASD's guidance states how mobile devices are treated. Read the current model, and treat any phone that holds business data or approves sign-ins as in scope for sensible practice." },
    { q: "Can I exclude a few Linux servers from scope?", a: "You can exclude systems with a stated reason in a scope statement, but an assessor will question it if those servers hold business data or are reachable from the internet. Record the reasoning." },
    { q: "Is one tool enough for every platform?", a: "Often a single management service covers several platforms, but check each control on each platform. A tool that lists a device does not prove it is patched or hardened." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD small business cyber security guidance", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/patching-operating-systems", "/essential-eight/controls/essential-eight-for-remote-and-hybrid-staff", "/templates/byod-policy-template", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
