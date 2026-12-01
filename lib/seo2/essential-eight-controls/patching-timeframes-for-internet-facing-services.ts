import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "patching-timeframes-for-internet-facing-services",
  label: "Patching timeframes for internet-facing services",
  title: "Essential Eight Patch Timeframes for Internet-Facing Systems",
  metaDescription: "The 48 hour and two week patching clocks the Essential Eight sets for online services and internet-facing servers, what triggers each and how to meet them.",
  h1: "Essential Eight patching timeframes for internet-facing services: 48 hours and two weeks",
  intro: [
    "ASD's Essential Eight maturity model puts the shortest clocks on anything an attacker can reach from the internet. For online services, and for the operating systems of internet-facing servers and network devices, a patch is due within 48 hours of release when the vendor rates the flaw as critical or a working exploit exists. In every other case it is due within two weeks. These figures come from the November 2023 edition of the model.",
    "This page explains what counts as internet-facing, which of the two clocks applies, and how a small business with no security team can keep to them. For the full patching controls read [patching applications](/essential-eight/controls/patching-applications) and [patching operating systems](/essential-eight/controls/patching-operating-systems).",
  ],
  sections: [
    {
      h2: "What ASD means by internet-facing",
      body: [
        "An internet-facing service is anything a stranger can send traffic to without first being on your network. A web server, a remote access gateway, a VPN appliance, the firewall that publishes them, a customer portal and a booking system you host yourself all qualify. So does a router with remote management left switched on.",
        "A service run by someone else, such as a hosted email platform, is still an online service in the model's language, but the supplier does the patching. Your task there is to confirm the supplier does it and to keep your own add-ons and settings current. The wider question of where each control applies to rented software is covered in [cloud and SaaS apps](/essential-eight/controls/essential-eight-and-cloud-saas-apps).",
      ],
    },
    {
      h2: "The two clocks",
      body: [
        "The model does not give one deadline. It gives two, and the facts about the flaw decide which one starts. The 48 hour clock starts when the vendor assesses the vulnerability as critical, or when a working exploit exists, whichever is earlier. The two week clock applies to everything else. A flaw that the vendor calls moderate can still trigger the short clock if exploit code is published.",
        "ASD points to its Known Exploited Vulnerabilities and vendor advisories as practical triggers, so a business needs a way to hear about them. The simplest is to subscribe to the vendor's security notices for every internet-facing product you own and to the alert service run by ASD's Australian Cyber Security Centre.",
      ],
      table: {
        caption: "Patch clocks for internet-facing systems, summarised from the ASD model (November 2023 edition)",
        head: ["Situation", "Time allowed", "Applies at"],
        rows: [
          ["Vendor rates the flaw critical, or a working exploit exists", "48 hours from release", "Levels one, two and three"],
          ["Neither condition is met", "Two weeks from release", "Levels one, two and three"],
          ["Product no longer supported by its vendor", "Replace it", "Levels one, two and three"],
        ],
      },
    },
    {
      h2: "Why internet-facing gets the short clock",
      body: [
        "Attackers scan the whole internet for a newly announced flaw within hours, because the first people to find an unpatched device get the easiest access. A workstation behind your firewall is reached only after something else has gone wrong, which is why the model gives workstations longer. A device with a public address is reached directly.",
        "The model also tells you to stop using software the vendor no longer supports. An unsupported product cannot meet either clock because no patch will ever arrive, so the only fix is replacement.",
      ],
    },
    {
      h2: "Meeting 48 hours without a night shift",
      body: [
        "Meeting a 48 hour target does not need staff on call around the clock. It needs a decision made in advance about who may approve an urgent change and a method that takes minutes. Automatic updates on a firewall or router, switched on with a maintenance window you have agreed, do most of the work. Where you cannot automate, name one person and a backup who can apply the update on a weekend.",
        "Reduce the number of things the clock applies to. If a service does not need to face the internet, put it behind a VPN or remove it. Every public service you retire is one less item to patch, and often the cheapest control you can buy.",
        "Write down the exception path as well. If a patch breaks something, record who decided to delay it, what you did instead, such as blocking the affected feature, and the date it will be applied. An assessor will accept a documented, short exception more readily than silence.",
      ],
    },
    {
      h2: "Proving it to an assessor or insurer",
      body: [
        "Evidence is a list of internet-facing assets, the version of each and the date each patch was applied against the date it was released. A scanner report is the strongest source, and [vulnerability scanning for the Essential Eight](/essential-eight/controls/vulnerability-scanning-for-essential-eight) covers how to get one. Keep reports for the period you want to claim.",
        "ASD's assessment process guide explains that an assessor looks at whether controls are implemented consistently, so one patched device is not proof for all of them. A monthly screenshot of the update status for every internet-facing device, with the date, is a reasonable start.",
      ],
    },
  ],
  checklistHeading: "Set up your 48 hour and two week patching routine",
  checklist: [
    "List every system reachable from the internet, including routers, firewalls, VPNs and self-hosted web tools.",
    "Record the product, version and support end date for each item on the list.",
    "Replace or retire anything the vendor no longer supports.",
    "Subscribe to the vendor security notices for each product and to ASD's cyber alerts.",
    "Name one person to approve urgent changes, plus a backup for leave and weekends.",
    "Switch on automatic updates for devices that allow them and agree a maintenance window.",
    "Close or move behind a VPN any service that does not need a public address.",
    "Log the release date and the applied date for every patch.",
    "Write a one-line exception record for any patch you delay, with the mitigation used.",
    "Review the list monthly and whenever you add a public service.",
  ],
  faqs: [
    { q: "Does the 48 hours include weekends?", a: "The model says within 48 hours of release and does not carve out weekends. A business that cannot patch on a Saturday should record how it limits exposure in the meantime, for example by blocking the affected feature, and then apply the patch at the first opportunity." },
    { q: "Who decides whether a flaw is critical?", a: "The test is whether the vendor assessed it as critical or whether a working exploit exists. The vendor's advisory normally states its rating. Public exploit reports appear in ASD alerts and vendor notices, which is why subscribing to them matters." },
    { q: "Do these clocks apply to my laptops and desktops?", a: "No, the 48 hour and two week pair applies to online services and internet-facing systems. Workstations have their own timeframes that vary by maturity level, set out in the pages on patching operating systems and applications." },
    { q: "Is a managed provider enough to meet this?", a: "A provider can do the work, but you remain accountable for knowing it is done. Ask for the list of systems they cover, the patch dates and the exceptions, and keep that report as your evidence." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, patch requirements", url: MODEL },
    { label: "ASD, Patching applications and operating systems", url: "https://www.cyber.gov.au/publication/patching-applications-and-operating-systems" },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD Small Business Cyber Security Handbook, protecting devices, systems and networks", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/patching-applications", "/essential-eight/controls/patching-operating-systems", "/essential-eight/controls/vulnerability-scanning-for-essential-eight", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
