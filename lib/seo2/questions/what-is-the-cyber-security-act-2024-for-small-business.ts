import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-is-the-cyber-security-act-2024-for-small-business",
  label: "Cyber Security Act 2024 and small business",
  title: "What Is the Cyber Security Act 2024 for Small Business?",
  metaDescription: "The Cyber Security Act 2024 sets ransomware payment reporting and smart device standards. Most small businesses are outside both. Who is caught and why.",
  h1: "What is the Cyber Security Act 2024 for a small business?",
  intro: [
    "The Cyber Security Act 2024 is a Commonwealth law that, among other things, requires some businesses to report ransomware payments and sets minimum security standards for certain smart devices. For most small businesses it creates no new day-to-day duty, because the ransomware reporting duty applies only to businesses above a turnover threshold set in rules, or to responsible entities for critical infrastructure assets, and the device standards bind makers and suppliers, not the people who buy the devices.",
    "Thresholds and commencement dates are set by rules that can change, so confirm the current position before relying on this page. It sets out what the Act does, who is caught, who is not and what a small business should still do.",
  ],
  sections: [
    {
      h2: "What the Act covers",
      body: [
        "The Act has several parts. It provides for ransomware payment reporting, security standards for smart devices, a limited-use rule for information given to the National Cyber Security Coordinator and the Australian Signals Directorate, and a Cyber Incident Review Board. It also amends the Security of Critical Infrastructure Act 2018. The two parts that small businesses ask about are the first two.",
      ],
    },
    {
      h2: "Ransomware payment reporting",
      body: [
        "A reporting business entity that makes a ransomware payment, or is aware that someone else made one on its behalf, must report it to the Australian Signals Directorate within 72 hours of making the payment or becoming aware of it. A reporting business entity is a business carrying on business in Australia whose annual turnover is above the threshold set in the rules, and it also includes responsible entities for critical infrastructure assets.",
        "The rules made under the Act set the turnover threshold, and at the time of writing it is AU$3 million. A business below the threshold and not responsible for a critical infrastructure asset is not a reporting business entity, so the mandatory report does not apply to it. That does not stop a small business reporting a cyber incident voluntarily through ReportCyber, and it should still tell its insurer, its bank and the police where appropriate.",
        "Reporting is not an instruction to pay. The Australian Government's position, as published on cyber.gov.au, is to discourage paying a ransom, because payment does not guarantee recovery of data. Verify the threshold and the reporting form on cyber.gov.au before you act.",
      ],
    },
    {
      h2: "Smart device security standards",
      body: [
        "The Act lets the Minister set mandatory security standards for relevant connected products, meaning internet-connected devices such as smart cameras, speakers and some appliances. Standards made under it apply to manufacturers and suppliers who put those products on the Australian market. Examples of requirements in such standards include not using universal default passwords and publishing a way to report vulnerabilities.",
        "A small business that buys and uses these devices is not bound by the standards. A small business that imports or supplies connected products to others in Australia could be caught as a supplier, so check the current rules and the product definitions if that is you.",
      ],
    },
    {
      h2: "Who is caught and who is not",
      body: [
        "Most small businesses that only use technology fall outside the mandatory duties. A business with turnover under the ransomware threshold has no mandatory reporting duty. A business that does not make or supply connected products has no device-standards duty. Businesses in critical infrastructure sectors, or that supply into them, should look closely, because the Act strengthens obligations there.",
        "The Privacy Act still applies separately if you are an APP entity, with its own security and breach notification duties. See our page on [fines for poor cyber security](/questions/can-i-be-fined-for-poor-cyber-security-in-australia).",
      ],
    },
    {
      h2: "What a small business should still do",
      body: [
        "Being outside the Act does not remove the risk of ransomware. Backups that are tested and kept offline, multi-factor authentication and prompt patching remain the most practical protection, and they are the core of the [Essential Eight](/guides/essential-eight-small-business). This is general information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Checklist for a small business",
  checklist: [
    "Check your annual turnover against the current ransomware reporting threshold in the rules.",
    "Work out whether you are, or supply, a critical infrastructure asset.",
    "Check whether you make, import or supply internet-connected products to others.",
    "Read the current text of the Act and its rules on legislation.gov.au.",
    "Bookmark the ReportCyber page on cyber.gov.au for voluntary reporting.",
    "Write a ransomware response step into your incident plan, including who decides about any payment.",
    "Keep tested backups, including a copy that is not reachable from the main network.",
    "Turn on multi-factor authentication and keep systems patched.",
    "Tell your insurer early and check what your policy says about ransom payments.",
    "Review this position each year, because thresholds and rules can change.",
  ],
  faqs: [
    {
      q: "Do I have to report a ransomware payment if I am a small business?",
      a: "Only if you meet the definition of a reporting business entity. Below the turnover threshold set in the rules, and without critical infrastructure responsibilities, the mandatory duty does not apply.",
    },
    {
      q: "Can I still report voluntarily?",
      a: "Yes. ReportCyber on cyber.gov.au accepts reports from any individual or business.",
    },
    {
      q: "Do the smart device standards apply to me if I buy cameras?",
      a: "No. The standards apply to manufacturers and suppliers. A buyer who only uses the devices is not bound.",
    },
    {
      q: "Does the Act replace the Privacy Act?",
      a: "No. It sits alongside it. If you are an APP entity, the Privacy Act security and breach notification duties continue to apply.",
    },
  ],
  sources: [
    { label: "Cyber Security Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "ASD: report cyber security incidents (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "ASD: small business cyber security guidance (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/guides/essential-eight-small-business", "/questions/can-i-be-fined-for-poor-cyber-security-in-australia", "/templates/incident-response-plan-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
