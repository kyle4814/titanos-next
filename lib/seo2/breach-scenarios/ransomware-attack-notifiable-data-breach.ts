import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "ransomware-attack-notifiable-data-breach",
  label: "Ransomware attack",
  title: "Ransomware Attack: Is It a Notifiable Data Breach?",
  metaDescription: "Ransomware locks your files, but is it a notifiable data breach? Access versus exfiltration, why paying does not end your duties and how to report.",
  h1: "Ransomware has hit your business: what you must report and to whom",
  intro: [
    "A ransomware attack on a business that holds personal information is very likely to need a documented breach assessment, and often a notification. Encrypting files means an attacker had control of your systems, and the Privacy Act test asks whether that amounts to unauthorised access to personal information that a reasonable person would find likely to cause serious harm.",
    "Three separate obligations can apply at the same time: the notifiable data breaches scheme, a ransom payment report if you pay, and your own insurance and contract duties. This page keeps them apart.",
  ],
  sections: [
    {
      h2: "First hours: what the Australian Signals Directorate advises",
      body: [
        "The Australian Cyber Security Centre, part of the Australian Signals Directorate, advises you to record details of the attack first: when it happened, the ransom message, the affected device, any new file extensions and what you did. A photo of the screen is enough. Then turn off the infected device, disconnect other devices that could be reached over the network and change important passwords, starting with email, cloud storage and business accounts.",
        "It also advises that you never pay a ransom, because paying does not assure you will regain access and does not stop criminals sharing or selling stolen data. Before you restore anything, check that the backup is not itself infected. The 24 hour hotline is 1300 CYBER1 (1300 292 371), and the guidance suggests bringing in an IT professional because attacks are hard to tackle alone.",
      ],
    },
    {
      h2: "Access or exfiltration: the question that shapes the assessment",
      body: [
        "Encryption alone shows the attacker could reach the data. Many groups also copy data out before they encrypt, then threaten to publish it. These are different facts for the assessment. Copying the data out is plainly an unauthorised disclosure. Encryption without any copying is still unauthorised access in the ordinary sense of the word, because the attacker controlled the systems holding the information.",
        "Your forensic provider is the person who can tell you which happened. Ask for evidence of the attacker's access period, the accounts used, the volumes of data that left the network and whether a leak site lists your name. Do not accept a bare statement that nothing was taken. If the logs are incomplete, record the question as unresolved and assess on the worst reasonable case.",
        "Then apply the section 26WG matters: the kind and sensitivity of the information, whether it was protected, who now holds it and what harm is realistic. A group that extorts victims has shown its intentions, which weighs against an argument that harm is unlikely.",
      ],
    },
    {
      h2: "Three obligations that can run together",
      body: [
        "The first is the notifiable data breaches scheme in Part IIIC. If you suspect an eligible data breach you must assess it within 30 days of becoming aware, and if you reasonably believe it is one, you must prepare a statement for the Commissioner and notify affected people as soon as practicable. The second is the ransomware payment report under the Cyber Security Act 2024. A business carrying on business in Australia with turnover above AU$3 million in the previous financial year, or a responsible entity for a critical infrastructure asset, that makes a ransomware payment or is aware one was made on its behalf must report within 72 hours of the payment or of becoming aware of it. The third is whatever your insurance policy and customer contracts require.",
        "These do not replace each other. Reporting a payment to ASD does not satisfy the Privacy Act, and paying or refusing to pay does not change whether you must assess and notify.",
      ],
      table: {
        caption: "Ransomware obligations side by side",
        head: ["Obligation", "Trigger", "Timing", "Report to"],
        rows: [
          ["Notifiable data breaches scheme", "Reasonable grounds to believe an eligible data breach", "Assess within 30 days; notify as soon as practicable", "OAIC and affected people"],
          ["Ransomware payment report", "A payment made, by a business above AU$3 million turnover or a critical infrastructure entity", "Within 72 hours of paying or learning of it", "ASD, through the ransomware payment form"],
          ["Insurer and contracts", "Policy and contract terms", "Often immediately; read your policy", "Your insurer and clients named in contracts"],
        ],
      },
    },
    {
      h2: "Reporting the incident itself",
      body: [
        "ASD runs a single place to submit a report on a cybercrime, security incident, vulnerability or ransomware payment at cyber.gov.au, and ASD says reports help protect others. Its incident page notes that businesses in some sectors have strict mandatory timeframes under other laws, such as critical infrastructure owners who must report within 12 or 72 hours depending on the incident.",
        "Keep any reference number for your insurer and your breach file.",
      ],
    },
    {
      h2: "Recover without creating a second incident",
      body: [
        "Restore from a backup only after you know it is clean, and reset all drives and devices that were on the same network, because ransomware can spread across connected storage. Rotate every credential the attacker could have seen, since some ransomware steals passwords. ASD's ransomware playbook says most attacks result from poor cyber hygiene rather than sophisticated technique, so find and close the entry point, whether that was a phished account, unpatched software or remote access without a second factor. Our page on [multi-factor authentication](/essential-eight/controls/multi-factor-authentication) covers the control that most often would have blocked it.",
        "Afterwards, write an incident review and update your [incident response plan](/templates/incident-response-plan-template), showing the decisions you made and when.",
      ],
    },
  ],
  checklistHeading: "Ransomware response checklist",
  checklist: [
    "Photograph the ransom message and write down the time, affected devices and file extensions.",
    "Turn off infected devices and disconnect others reachable on the network.",
    "Call the 24 hour hotline on 1300 292 371 and engage an incident response professional.",
    "Change email, cloud and business passwords from a clean device and turn on multi-factor authentication.",
    "Notify your cyber insurer according to the policy before you spend on recovery.",
    "Ask the forensic provider whether data left the network, with evidence, and what the attacker accessed.",
    "Start the written breach assessment and diarise the 30 day limit from the day you became aware.",
    "Check that backups are clean before restoring and reset every device on the affected network.",
    "If a payment is made by or for a business over AU$3 million turnover, submit the ransomware payment report within 72 hours.",
    "Notify the OAIC and affected people if the assessment finds an eligible data breach.",
    "Close the entry point and complete an incident review for your records.",
  ],
  faqs: [
    { q: "Is every ransomware attack a notifiable data breach?", a: "No. You must notify only if there are reasonable grounds to believe an eligible data breach happened, meaning unauthorised access or disclosure that a reasonable person would find likely to cause serious harm. Every attack needs an assessment, and some end with a documented finding that the test is not met." },
    { q: "If we pay and get our files back, are we clear?", a: "No. ASD advises against paying and says it gives no assurance that you recover your data or that it is not sold or leaked. The payment also does not remove your assessment duty, and a business above the turnover threshold must report the payment." },
    { q: "Which businesses must report a ransom payment?", a: "Under the Cyber Security Act 2024 and the 2025 rules, businesses carrying on business in Australia with annual turnover above AU$3 million in the previous financial year, and responsible entities for certain critical infrastructure assets. Government bodies are excluded from the first category." },
  ],
  sources: [
    { label: "ASD, steps to take following a ransomware attack", url: "https://www.cyber.gov.au/guidance/steps-to-take-following-a-ransomware-attack" },
    { label: "ASD, submit a report", url: "https://www.cyber.gov.au/submit-a-report" },
    { label: "Cyber Security Act 2024, Part 3 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Cyber Security (Ransomware Payment Reporting) Rules 2025", url: "https://www.legislation.gov.au/F2025L00278/latest/text" },
    { label: "Privacy Act 1988, Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach", "/templates/incident-response-plan-template", "/templates/ndb-notification-checklist", "/templates/data-breach-response-plan-template"],
  updated: "2026-12-01",
};

export default entry;
