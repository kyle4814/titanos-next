import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "first-24-hours-of-a-cyber-claim",
  label: "First 24 hours of a claim",
  title: "First 24 Hours of a Cyber Insurance Claim: What to Do",
  metaDescription: "A sequenced plan for the first day of a cyber incident: call the insurer before hiring vendors, preserve evidence, start the NDB clock and keep claim records.",
  h1: "The first 24 hours of a cyber insurance claim, in order",
  intro: [
    "In the first day after a cyber incident, three things compete for your attention: stopping the damage, telling the right people and keeping the claim intact. Calling your insurer before you hire anyone is usually the step that protects the claim, because many policies require notice and the insurer's consent before you incur response costs, and many have a panel of approved responders.",
    "This page puts the day in order and flags where the Privacy Act timeline and any ransom payment duty start. It is a general guide. Your policy wording and the insurer's incident line take precedence over anything here.",
  ],
  sections: [
    {
      h2: "Hour zero to one: contain and call",
      body: [
        "Take the step that stops further harm. For ransomware, the Australian Signals Directorate advises recording the ransom message, turning off the infected device, disconnecting other devices from the network and changing important passwords. For a compromised mailbox, change the password and sign out all sessions.",
        "Then call the insurer's incident line, which is in your policy documents. Do this before you engage a forensic firm, a lawyer or an IT contractor. A policy may pay only for vendors it appointed or approved, and costs you commit to before notice can be disputed. Your broker usually has the same number and can start the claim in parallel.",
      ],
    },
    {
      h2: "What notice means and why speed matters",
      body: [
        "Policies commonly require notice as soon as practicable, or within a stated period, and many are claims-made. A late notice is not always fatal. Section 54 of the Insurance Contracts Act 1984 limits an insurer's ability to refuse a claim because of an act after the contract was made, reducing its liability only by the extent to which its interests were prejudiced, subject to the exceptions in that section. Do not rely on that when a phone call costs nothing.",
        "For liability sections, section 40 of the Act protects written notice of facts that might lead to a claim, given as soon as reasonably practicable after you become aware of them and before the cover expires. If you are close to renewal, notify now.",
      ],
    },
    {
      h2: "Preserve evidence before you clean up",
      body: [
        "Evidence decides both the claim and any regulator's questions. Keep the ransom note, photos of screens, the email that started it, sign-in logs and the time you noticed each sign. ASD also advises recording when it happened, the device, any new file extensions and steps you took, because you will need them for an insurance or legal claim and for a report.",
        "Do not wipe, rebuild or restore systems until the insurer's responder has agreed it is safe, because a rebuild can destroy the forensic trail that shows what data was taken. Cloud sign-in logs often expire after a set period, so export them early. Take notes of who did what and when, as you go.",
      ],
    },
    {
      h2: "Start the notifiable data breach clock",
      body: [
        "If the incident may have exposed personal information, the Privacy Act 1988 starts to apply as soon as you are aware there are reasonable grounds to suspect an eligible data breach. You must carry out a reasonable and expeditious assessment and take all reasonable steps to finish it within 30 days. Once you are aware there are reasonable grounds to believe an eligible data breach has happened, you must prepare a statement and give it to the Information Commissioner as soon as practicable, then notify affected individuals as soon as practicable after that.",
        "Write down the date and time you first became aware and who knew. The 30 days are a limit on the assessment, not a target, and the policy's response cover may include legal help with the assessment.",
      ],
    },
    {
      h2: "Ransom payments, reports and records",
      body: [
        "Do not agree to or make a ransom payment before speaking to the insurer. ASD advises never paying a ransom. If your business is a reporting business entity under the Cyber Security Act 2024, a ransomware payment report is due within 72 hours of the payment or of learning that someone paid for you, and ASD sets the turnover threshold at more than $3 million.",
        "Report the incident to ASD through ReportCyber, which is separate from the insurance claim. If money was sent to a scammer, contact your bank straight away. Keep every invoice and receipt from responders, since the claim is paid against records.",
      ],
    },
  ],
  checklistHeading: "Your first day, in order",
  checklist: [
    "Write down the time you first noticed the incident and who noticed it.",
    "Take photos of ransom messages and error screens before anything changes.",
    "Isolate affected devices and change passwords on important accounts.",
    "Call the insurer's incident line and your broker before engaging any vendor.",
    "Ask which responders are approved and whether prior consent is needed for costs.",
    "Export sign-in logs, mail logs and backup logs before they expire.",
    "Hold off on rebuilding systems until the responder agrees.",
    "Record the date you became aware of a possible eligible data breach.",
    "Do not pay or agree to pay anything to an extortionist without the insurer's advice.",
    "Keep a running log of actions, calls and costs for the claim.",
  ],
  faqs: [
    { q: "Should I call my IT provider or my insurer first?", a: "Contain the problem, then call the insurer before engaging any vendor beyond that. Many policies pay only for approved responders or require consent first. Your IT provider can still help contain the incident while you call." },
    { q: "Does the 30 day assessment period start when the insurer is told?", a: "No. The Privacy Act ties it to the time your entity is aware there are reasonable grounds to suspect an eligible data breach. Record when you became aware and what you knew." },
    { q: "What if I paid for forensics before telling the insurer?", a: "The insurer may decline to reimburse costs it did not approve. Section 54 of the Insurance Contracts Act may limit that outcome in some circumstances, but tell the insurer immediately and ask in writing." },
    { q: "Is reporting to ASD the same as claiming on insurance?", a: "No. A ReportCyber report goes to government, while a claim goes to your insurer. You may need both, plus notification to the Information Commissioner where the data breach scheme applies." },
  ],
  sources: [
    { label: "ASD, steps to take following a ransomware attack", url: "https://www.cyber.gov.au/report-and-recover/recover-from/ransomware" },
    { label: "Privacy Act 1988, sections 26WE to 26WL, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "Cyber Security Act 2024, Part 3 ransomware reporting, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2024A00098/asmade/2024-11-29/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/ransomware-cover-and-sublimits", "/templates/incident-response-plan-template", "/templates/ndb-notification-checklist"],
  updated: "2026-12-01",
};

export default entry;
