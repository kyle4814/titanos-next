import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "ransomware-attack-recovery-timeline",
  label: "Ransomware recovery timeline",
  title: "Ransomware Recovery Timeline: First Hour to First Week",
  metaDescription: "A calm hour-by-hour plan for the first week after ransomware: who to call, what to preserve, ReportCyber, the ASD hotline and ransomware payment reporting.",
  h1: "Ransomware recovery: the first hour to the first week",
  intro: [
    "After a ransomware attack, the order of your actions matters more than their speed. Isolate affected systems, call for help, preserve evidence, and only then rebuild. This page is a timeline you can follow while the pressure is on, and it complements our page on whether a ransomware event is a [notifiable data breach](/data-breach/ransomware-attack-notifiable-data-breach).",
    "It is general information, not legal advice. Your insurer, your IT provider and the Australian Cyber Security Centre each have a role, and you do not need to decide everything alone.",
  ],
  sections: [
    {
      h2: "The first hour",
      body: [
        "Disconnect affected computers from the network and from Wi-Fi, but do not power them off unless you are told to, because memory can hold evidence. Disable remote access and VPN accounts that may have been used. Photograph the ransom note and note the time.",
        "Call your IT provider and your cyber insurer if you have one. Insurers often provide an incident response team and may require that you use it before you spend money on recovery.",
      ],
    },
    {
      h2: "Who to call, and when",
      body: [
        "Report the incident through ReportCyber, the national reporting service of the Australian Signals Directorate. The Australian Cyber Security Centre also runs a 24 hour hotline, 1300 CYBER1 (1300 292 371), for advice during an incident.",
        "Contact the police through your state service if there is extortion or threats. Start a decision log now: who decided what, when and why. You will want it for any later assessment and for your insurer.",
      ],
    },
    {
      h2: "Day one to day three: scope and protect",
      body: [
        "Find out which systems were encrypted, whether data was copied out before encryption, and how the attacker got in. Many groups steal data first, so assume access to data until your investigator shows otherwise.",
        "Check your backups before you rely on them: confirm they are offline or immutable and were not encrypted. Reset every credential that could have been exposed, including service accounts and administrator accounts, and do it before restoring systems, so the attacker cannot return.",
      ],
      table: {
        caption: "A working timeline for the first week",
        head: ["When", "Focus"],
        rows: [
          ["Hour 1", "Isolate, preserve, call IT and insurer"],
          ["Hours 2 to 24", "ReportCyber, ASD hotline, decision log, backup check"],
          ["Days 1 to 3", "Scope the access, reset credentials, begin clean rebuild"],
          ["Days 3 to 7", "Restore from clean backups, assess notification, tell staff and clients"],
        ],
      },
    },
    {
      h2: "Privacy Act notification",
      body: [
        "If personal information may have been accessed, you must carry out a reasonable and expeditious assessment and take reasonable steps to finish it within 30 days. Where serious harm is likely, notify the affected people and the Office of the Australian Information Commissioner (OAIC). Begin the assessment in the first week even if you cannot finish it. These duties bind APP entities, which generally means businesses with annual turnover above AU$3 million, health service providers and some other groups, so check whether they cover you.",
      ],
    },
    {
      h2: "Ransomware payment reporting",
      body: [
        "The Cyber Security Act 2024 introduced a requirement for certain businesses to report to the Australian Signals Directorate when they make a ransomware or cyber extortion payment. The report is due within 72 hours of making the payment or becoming aware that it was made. The duty applies to a business carrying on business in Australia with annual turnover above AU$3 million, and to responsible entities for certain critical infrastructure assets.",
        "The Cyber Security (Ransomware Payment Reporting) Rules 2025 set the AU$3 million turnover threshold, and failing to report is a civil penalty matter of 60 penalty units. Check the current Act and the ASD guidance on cyber.gov.au before you decide whether a payment would trigger the duty. Paying is a business decision with legal, insurance and practical risks, and it does not ensure your data comes back.",
      ],
    },
    {
      h2: "After the first week",
      body: [
        "Hold a review: how the attacker got in, what stopped them spreading and what slowed your recovery. Fix the entry point, test restoring from backup on a schedule and write the lessons into your [incident response plan](/templates/incident-response-plan-template).",
      ],
    },
  ],
  checklistHeading: "Ransomware first-week checklist",
  checklist: [
    "Disconnect affected devices from networks and note the time.",
    "Photograph the ransom note and do not delete anything.",
    "Call your IT provider and your cyber insurer.",
    "Lodge a report with ReportCyber and call the ASD hotline for advice.",
    "Start a dated decision log.",
    "Verify that backups are clean, offline or immutable, before relying on them.",
    "Reset all credentials, starting with administrator and service accounts.",
    "Establish whether data was taken as well as encrypted.",
    "Begin the Privacy Act assessment and note the 30 day limit.",
    "Check the Cyber Security Act 2024 ransomware payment reporting rules before any payment.",
    "Rebuild from clean systems, then hold a review and update the response plan.",
  ],
  faqs: [
    { q: "Should I pay the ransom?", a: "That is a decision for your business with your insurer and advisers. The government discourages payment because it does not ensure data is returned or deleted, and it may fund further crime. If you do pay, check the reporting duty under the Cyber Security Act 2024 first." },
    { q: "Do I have to report a ransomware payment to the government?", a: "The Cyber Security Act 2024 requires some businesses to report payments: those with annual turnover above AU$3 million and responsible entities for certain critical infrastructure assets. The report is due within 72 hours of making the payment or becoming aware it was made. Check the Act on legislation.gov.au before relying on this summary." },
    { q: "Is every ransomware attack a notifiable data breach?", a: "No. It depends on whether personal information was accessed or disclosed and whether serious harm is likely. Because data theft is common, assume access until your investigation says otherwise." },
    { q: "Who do I call at 2am?", a: "The ACSC hotline on 1300 292 371 runs 24 hours. Your insurer's claims line is usually the next call, as many policies include an incident response service." },
  ],
  sources: [
    { label: "ACSC, ransomware guidance", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "ReportCyber, Australian Signals Directorate", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "Cyber Security Act 2024, legislation.gov.au", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach/ransomware-attack-notifiable-data-breach", "/essential-eight/controls/regular-backups-essential-eight", "/templates/incident-response-plan-template", "/questions/how-long-do-i-have-to-notify-a-data-breach", "/book"],
  updated: "2026-12-01",
};

export default entry;
