import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "essential-eight-with-microsoft-intune",
  label: "Essential Eight with Microsoft Intune",
  title: "Essential Eight with Microsoft Intune: What It Covers",
  metaDescription: "Where Microsoft Intune helps a small business meet the Essential Eight on managed devices, which controls it cannot meet alone and how to show the evidence.",
  h1: "Essential Eight with Microsoft Intune: what it covers on managed devices",
  intro: [
    "Microsoft Intune is a device management service that lets you set and check the configuration of Windows, Mac and mobile devices from one console. It can carry much of the device-side work for the Essential Eight, particularly patching, application hardening and compliance reporting. It cannot carry all eight controls, and it does not make a business compliant by being switched on.",
    "This page maps the controls to features that Microsoft documents, notes where a licence or another product is needed, and says what evidence Intune produces. Maturity levels are from ASD's November 2023 edition of the model. If you run Microsoft 365 more broadly, the [Microsoft 365 page](/essential-eight/controls/essential-eight-for-microsoft-365-businesses) covers the identity and email side.",
  ],
  sections: [
    {
      h2: "What Intune is good for",
      body: [
        "Intune works on devices that are enrolled. It can push settings, require a compliance state before access to company data and report which devices drift from the standard. That makes it a natural fit for controls that are about how a device is set up rather than how a person behaves.",
        "It does not manage devices that are not enrolled, and it does not see what happens in a cloud service you rent. Enrolment coverage is therefore the first number to watch, since a control that covers 80 per cent of devices is not a control for the business.",
      ],
    },
    {
      h2: "Control by control",
      body: [
        "Check the Microsoft documentation for the current feature names and licence needs, because they change. The table is a guide to where to look, not a promise that a setting alone meets a maturity level.",
      ],
      table: {
        caption: "Essential Eight controls and the Intune features that can support them",
        head: ["Control", "Intune feature to look at", "Gap to cover separately"],
        rows: [
          ["Patch operating systems", "Windows update policies and update rings", "Servers and network devices outside Intune"],
          ["Patch applications", "App deployment and update settings for managed apps", "Software that Intune does not manage"],
          ["Application control", "App Control for Business policies in audit mode, then enforce", "Rules that match your approved software list"],
          ["Configure Office macro settings", "Settings catalogue and Office policy templates", "Confirming the setting applies to every user"],
          ["User application hardening", "Browser policies and attack surface reduction rules", "Third-party browser extensions you choose to allow"],
          ["Restrict administrative privileges", "Windows LAPS policy; endpoint privilege management, which is a separate licence", "Cloud administrator roles in Entra"],
          ["Multi-factor authentication", "Compliance state used by Conditional Access", "Sign-in policy sits in Entra, not Intune"],
          ["Regular backups", "None directly", "A backup product and tested restores"],
        ],
      },
    },
    {
      h2: "Compliance policies and what they prove",
      body: [
        "A compliance policy defines the state a device must be in, for example a supported operating system version, disk encryption on and a minimum password. Devices that fail are marked non-compliant and can be blocked from company data through Conditional Access. The report of compliant and non-compliant devices is useful evidence of consistent implementation.",
        "ASD's assessment process guide describes an assessor sampling systems to see whether a control is applied everywhere. A compliance report that lists every enrolled device, with the policy and date, is the sort of record that answers that, as long as it matches your asset list.",
      ],
    },
    {
      h2: "Where Intune stops",
      body: [
        "Intune does not run backups, review email filtering or check that your accounting package has MFA. It also cannot assess the Essential Eight for you. A maturity level is assessed against ASD's published requirements, and ASD's assessment guide is the method to follow.",
        "Be careful with defaults. A policy created with default settings may be weaker than the model requires, for example a patching ring that allows a long deferral. Read each policy against the timeframe in the model and adjust.",
        "Mac and mobile devices need their own policies. The model applies to every workstation and server in scope, so confirm that non-Windows devices have equivalent settings.",
      ],
    },
  ],
  checklistHeading: "Using Intune toward the Essential Eight",
  checklist: [
    "Check which Intune licence you hold and which features it includes.",
    "Count enrolled devices against your asset list and enrol the gaps.",
    "Create compliance policies for supported operating system, encryption and screen lock.",
    "Set Windows update rings with deferrals that fit the model's patch timeframes.",
    "Deploy managed apps with automatic update turned on where available.",
    "Run application control in audit mode, review what it would block, then enforce.",
    "Apply Office macro and browser hardening settings through policy.",
    "Use Windows LAPS to manage local administrator passwords on each device.",
    "Export the compliance report each month and file it with the date.",
    "List the devices and controls Intune does not reach, and cover them another way.",
  ],
  faqs: [
    { q: "Does Intune make me Essential Eight compliant?", a: "No. It supports several device-side controls, but backups, sign-in policy, server and network patching and assessment evidence all need other work. Compliance is judged against ASD's requirements for the maturity level you target." },
    { q: "Is Intune included in Microsoft 365 Business Premium?", a: "Microsoft's licensing documentation states which plans include Intune, and some advanced features are sold as add-ons. Check the current licensing page before you plan on a feature, since inclusions change." },
    { q: "Can I use Intune for Macs and phones?", a: "Yes, Intune manages macOS, iOS and Android devices as well as Windows, but the available settings differ by platform. Review each platform's settings against the control it is meant to support." },
    { q: "Do I need an IT provider to run Intune?", a: "Not always, but it is a real task. A provider can set it up and run it, and you can keep the reports. Ask for the compliance report and the policy list so you can see what has been applied." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, requirements for each level", url: MODEL },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD Small Business Cyber Security Handbook, protecting devices, systems and networks", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks" },
    { label: "Microsoft Learn, Microsoft Intune documentation (vendor source)", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    { label: "Microsoft Learn, Device compliance in Intune (vendor source)", url: "https://learn.microsoft.com/en-us/mem/intune/protect/device-compliance-get-started" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/essential-eight-for-microsoft-365-businesses", "/essential-eight/controls/application-control", "/essential-eight/controls/patching-operating-systems", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
