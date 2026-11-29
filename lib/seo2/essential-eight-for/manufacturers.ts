import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "manufacturers",
  label: "Manufacturers",
  title: "Essential Eight for Australian Manufacturers",
  metaDescription: "How ASD's Essential Eight maturity level one applies to a small manufacturer: office and plant systems, ransomware, old machine PCs, a checklist and sources.",
  h1: "The Essential Eight for small and mid-sized manufacturers",
  intro: [
    "A manufacturer should reach Essential Eight maturity level one on its office systems first, then decide how to contain the older computers that run machinery. The Australian Signals Directorate (ASD) designed level one against opportunistic attackers, and for a factory the commonest outcome of that kind of attack is ransomware that stops orders shipping.",
    "Manufacturing differs from an office business because one network often joins email and invoicing to equipment controllers that cannot be updated. This page explains what level one asks, how to handle plant computers that cannot meet it, what the law says about ransomware payments, and a checklist.",
  ],
  sections: [
    {
      h2: "Two networks with different problems",
      body: [
        "Most factories run an office side and a production side. The office side has email, accounting, ERP and a design or CAD package, and it behaves like any other business. The production side has programmable logic controllers, machine control computers, scales and label printers, frequently running an old operating system because the machine maker certified only that version.",
        "The Essential Eight was written mainly for ordinary computers and online services, so it fits the office side directly. The production side needs a decision, recorded in writing, about how to separate it from the office network and the internet.",
      ],
    },
    {
      h2: "What a manufacturer holds",
      body: [
        "Besides employee and payroll records, a manufacturer holds product designs, drawings, tooling specifications, bills of materials and supplier price lists, which are valuable commercially even though they are not personal information. Customer records are usually business contacts, but a manufacturer selling direct to consumers also holds names, addresses and order histories.",
        "That mix matters for two reasons. Stolen designs and quotes harm your competitive position whether or not the Privacy Act applies, and the availability of your systems matters more than their secrecy, because a stopped line costs money every hour.",
      ],
    },
    {
      h2: "Level one, strategy by strategy, in a factory",
      body: [
        "These are the level one requirements from ASD's November 2023 maturity model, applied to a manufacturer.",
      ],
      bullets: [
        "**Multi-factor authentication.** For email, ERP and accounting in the cloud, supplier and customer portals, and remote access used by staff or the machine vendor.",
        "**Patch applications.** Office software, browsers, PDF readers and security products within two weeks, and any online service you run within 48 hours when the flaw is critical or already exploited.",
        "**Patch operating systems.** Office workstations and internal servers within one month. Anything that faces the internet, such as a firewall or vendor remote access box, within 48 hours for critical flaws.",
        "**Application control.** On workstations, restrict running software to an approved set. Machine control computers are an ideal fit, because they should run very little.",
        "**Restrict Microsoft Office macros.** Block macros in files from the internet, since supplier quotes, bills of materials and purchase orders arrive as spreadsheets that a buyer opens without a second thought.",
        "**User application hardening.** Browsers on engineering and purchasing PCs block Java and web advertisements. Vendor portals for machine manuals and firmware are the sites staff visit that nobody else does, so those machines deserve the locked-down settings first.",
        "**Restrict administrative privileges.** A separate administrator account for IT tasks, never used for email, and no shared engineering logins.",
        "**Regular backups.** Back up ERP data, drawings and machine programs and settings, test a restore, and keep a copy ordinary accounts cannot change.",
      ],
    },
    {
      h2: "Old machine computers that cannot be updated",
      body: [
        "Level one says operating systems no longer supported by the vendor are replaced. A computer running a ten-year-old milling machine may not be replaceable without replacing the machine. ASD's model expects you to use a risk-based approach, to keep exceptions few and small, and to apply compensating controls.",
        "Reasonable compensating controls include removing the computer from the internet and from the office network, allowing only the connections the machine needs, disabling USB storage, running application control, and keeping a current backup of the machine's program and settings so a replacement can be loaded quickly. Record the exception, the controls and a review date.",
      ],
    },
    {
      h2: "Ransomware and the reporting duty",
      body: [
        "Ransomware encrypts files and demands payment, and a factory that cannot print work orders or reach its ERP data is under pressure to pay. Under the Cyber Security Act 2024, a business carrying on business in Australia with an annual turnover above the threshold set in the rules must report a ransomware payment to the designated Commonwealth body within 72 hours of making the payment or becoming aware of it (section 27). Check the rules for the current threshold and any other exclusions.",
        "ASD publishes guidance on ransomware, and good backups are the control that most changes the decision. Larger manufacturers in the food and grocery supply chain can also be caught by the Security of Critical Infrastructure Act 2018, where the rules identify a critical food and grocery asset, so ask your customers whether any obligations flow down to you.",
      ],
    },
    {
      h2: "Privacy Act position",
      body: [
        "A manufacturer with annual turnover of AU$3 million or less is generally a small business operator, but the exemption does not apply to a business that discloses personal information for a benefit, or is a contracted service provider for a Commonwealth contract (section 6D). Above the threshold, APP 11 requires reasonable steps to protect personal information, including technical and organisational measures. General information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Manufacturer's Essential Eight checklist",
  checklist: [
    "Draw a one-page map of what connects to what: office network, production network, internet links and every vendor remote access path.",
    "Turn on multi-factor authentication for email, ERP, accounting and any remote access, including access given to machine suppliers.",
    "Replace shared engineering logins with named accounts, and keep a separate administrator account for IT work.",
    "Apply operating system updates within one month on office computers, and check the firewall and any internet-facing device is patched.",
    "List every computer that cannot be updated, record why, and isolate it from the internet and the office network.",
    "Use application control on workstations and machine control computers so only approved programs run.",
    "List who in purchasing and finance genuinely needs a macro, allow only those workbooks, and block the rest from the internet.",
    "Disable or control USB storage on production computers and require a scan for files brought onto them.",
    "Back up ERP data, drawings and machine programs, keep an offline or protected copy, and run a timed restore test.",
    "Write down who decides what happens if ransomware hits, including who contacts your insurer and ASD, and who checks the 72 hour payment reporting duty.",
  ],
  faqs: [
    {
      q: "Can a factory reach maturity level one with old machine computers?",
      a: "Yes, with recorded exceptions. ASD expects exceptions to be minimised and covered by compensating controls such as isolation, application control and tested backups.",
    },
    {
      q: "Do I have to report a ransomware payment?",
      a: "If your turnover is above the threshold in the rules, you must report within 72 hours of paying or learning of the payment. Check the Cyber Security Act 2024, section 27, and the rules.",
    },
    {
      q: "Does the Essential Eight protect intellectual property?",
      a: "It reduces common routes to theft, mainly stolen logins and unpatched software. Valuable designs may also justify level two, access limits and logging.",
    },
    {
      q: "Is ISO 27001 a substitute?",
      a: "They are different frameworks. A customer may ask for either, so find out which they expect before investing in one.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "ASD: Implementing application control", url: "https://www.cyber.gov.au/publication/implementing-application-control" },
    { label: "Cyber Security Act 2024, Part 3 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Security of Critical Infrastructure Act 2018, section 12K (legislation.gov.au)", url: "https://www.legislation.gov.au/C2018A00029/latest/text" },
    { label: "Privacy Act 1988, section 6D and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/offers/privacy-essential-eight-pack", "/essential-eight/for/accounting-practices", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
