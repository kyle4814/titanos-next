import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "ex-employee-takes-client-data",
  label: "Ex-employee takes client data",
  title: "Ex-Employee Takes Client Data: Privacy Act and Your Options",
  metaDescription: "A departing employee copies your client list or files. Whether it is a notifiable data breach, what contract law adds and how to keep the evidence.",
  h1: "An ex-employee has taken client data: breach, contract claim or both?",
  intro: [
    "When someone leaves and takes client data, two different legal questions run side by side. The Privacy Act asks whether you have an eligible data breach and whether you must notify the people whose information was taken. Contract and confidentiality law asks whether the former employee breached their obligations to you and what you can do about it. The answers do not depend on each other.",
    "The first job is the same either way: stop the access and secure the evidence. The notification decision comes after you know what was taken, where it went and what the person plans to do with it.",
  ],
  sections: [
    {
      h2: "Shut the door and keep the evidence",
      body: [
        "Disable the person's accounts, revoke sessions, remove their devices and change shared passwords they knew. Microsoft's emergency access guidance gives the same sequence: disable the account, revoke refresh tokens and disable the user's registered devices. Keep the account and mailbox, because they are evidence.",
        "Then preserve the trail before routine log clean-up removes it. Export sign-in logs, file access and download records, mail forwarding rules, USB or cloud upload logs where you hold them, and the final week of the person's email. Write a dated note of who found what and when. A forensic provider is worth the cost if you plan legal action, because evidence you collect yourself is easier to challenge.",
      ],
    },
    {
      h2: "Is it an eligible data breach?",
      body: [
        "Section 26WE asks about unauthorised access to, or unauthorised disclosure of, personal information that a reasonable person would find likely to cause serious harm. Taking the client list into a competitor's system is access that you did not authorise. Section 8 of the Act attributes to an organisation the acts of its employees in the performance of their duties, but copying data for use after you leave is not performing duties. That helps you on the question of who did the act, and it does not remove your duty under APP 11.1 to take reasonable steps to protect the information.",
        "Section 26WG then asks you to weigh the kind and sensitivity of the information, whether it was protected, who obtained it and the nature of the harm. A list of names and business phone numbers taken to solicit work is a different harm from identity documents, bank details or health notes. The more the information could be used to harm the person rather than merely to pitch them, the closer you are to a notification.",
        "If the person cooperates, returns the data and gives a written statement, section 26WF may help: action before serious harm that leads a reasonable person to conclude harm is not likely means no eligible data breach. If they refuse, say nothing or have already used the data, remedial action is much harder to show.",
      ],
      table: {
        caption: "How the taking changes the assessment",
        head: ["What was taken", "Remedial position", "Notification outlook"],
        rows: [
          ["Contact list of business clients, person returns and deletes with written proof", "Strong, if verified by your forensic review", "Probably not notifiable; record the decision"],
          ["Client files with identity or bank details, person refuses to engage", "Weak", "Likely notifiable once harm is assessed"],
          ["Health or counselling notes", "Sensitivity weighs heavily", "Treat as notifiable unless data is recovered and verified quickly"],
          ["Personal copies of your own pay and contract records", "Your own employee record, not client data", "Different question; see the exemption note below"],
        ],
      },
    },
    {
      h2: "Contract, confidentiality and what the Privacy Act does not give you",
      body: [
        "The Privacy Act regulates what you must do about the people whose information was taken. It does not give you a claim against the former employee, and it does not decide whether they breached their employment contract. For that you look at the contract, any confidentiality or restraint clauses, your policies on data handling that the person accepted and the general duties owed by an employee. These turn on the wording and the facts, and restraint clauses vary in enforceability, so this is the point to get advice from an employment lawyer.",
        "A fast, firm letter that identifies the data and asks for return, deletion and written confirmation often works and supports a remedial action argument. The employee records exemption in section 7B(3) covers an employer's acts directly related to the employment relationship and an employee record held about that individual. It concerns your handling of staff files, not client data taken by staff.",
        "Taking data may also be an offence under computer crime laws. That is a matter for police and your lawyer, and you should not threaten a report to extract a result.",
      ],
    },
    {
      h2: "Notify, or document why you did not",
      body: [
        "Once you suspect an eligible data breach, section 26WH requires a reasonable and expeditious assessment and all reasonable steps to finish within 30 days of becoming aware. If you reasonably believe it is one, prepare a statement for the OAIC and notify affected people as soon as practicable. If the person has taken data and you are talking to a lawyer, keep the notification track moving in parallel, because legal negotiation does not suspend the statutory clock.",
        "Tell affected clients plainly what was taken and what to watch for.",
      ],
    },
    {
      h2: "Close the gap that let it happen",
      body: [
        "Leaver processes fail when access is removed late and data leaves unnoticed. Remove access on the last day or earlier, restrict bulk export, keep file access logs long enough to look back and put a data handling clause in contracts.",
      ],
    },
  ],
  checklistHeading: "Departing employee data checklist",
  checklist: [
    "Disable the person's accounts and devices, revoke sessions and change shared passwords.",
    "Keep the mailbox and account, and preserve logs, files and email as evidence.",
    "Write a dated note of what you found, who found it and what you did.",
    "Work out what was taken, whose personal information is in it and how sensitive it is.",
    "Find out where the data went and whether it has been used.",
    "Send a clear letter asking for return, deletion and written confirmation.",
    "Get advice from an employment lawyer about the contract and any restraint terms.",
    "Test whether the information taken makes serious harm likely, citing the section 26WG factors in your note.",
    "Notify the OAIC and affected people if the test is met, in parallel with any legal steps.",
    "Fix your leaver process, access controls and contract clauses.",
  ],
  faqs: [
    { q: "Can the Privacy Act be used to sue the former employee?", a: "No. The Act sets duties on organisations and gives the Commissioner and individuals complaint powers. Your claim against the employee comes from contract, confidentiality duties or other law, so take legal advice on those." },
    { q: "Does the employee records exemption cover client data an employee took?", a: "No. Section 7B(3) covers an employer's acts directly related to the employment relationship and an employee record about that individual. Client information is not an employee record." },
    { q: "Do we have to notify if the person promises to delete the data?", a: "Not automatically. A promise helps, and written confirmation backed by a forensic check can support remedial action. If you cannot verify deletion and the data is sensitive, harm may still be likely." },
    { q: "How soon should we act on a suspicion that data left with a staff member?", a: "Straight away. You must complete the assessment within 30 days of becoming aware, but access can be removed within hours, and logs may not survive long if you wait." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 7B, 8, 26WE to 26WH and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Microsoft Learn, revoke user access in an emergency", url: "https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access" },
  ],
  related: ["/data-breach", "/templates/ndb-notification-checklist", "/templates/data-breach-response-plan-template", "/questions/what-is-a-notifiable-data-breach"],
  updated: "2026-12-01",
};

export default entry;
