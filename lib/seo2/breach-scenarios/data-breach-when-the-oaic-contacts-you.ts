import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "data-breach-when-the-oaic-contacts-you",
  label: "When the OAIC contacts you about a breach",
  title: "When the OAIC Contacts You About a Data Breach",
  metaDescription: "What to expect if the OAIC makes preliminary inquiries after a data breach, what to supply, how to reply and how a good record makes the process shorter.",
  h1: "What to do when the OAIC contacts you about a data breach",
  intro: [
    "The OAIC may get in touch after you lodge a statement, after a complaint from an affected person, or after it learns of an incident from other sources. The first contact is often a set of preliminary inquiries, which is a request for information rather than a finding against you.",
    "This page explains what the inquiries usually seek, how to answer and how your records decide how smoothly it goes. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What preliminary inquiries are",
      body: [
        "Preliminary inquiries are the OAIC's way of understanding an incident and deciding whether further regulatory action is needed. They may follow a notifiable data breach statement, a complaint or a public report. The OAIC has a range of options once it has the facts, from closing the matter to opening a formal investigation, so a calm, accurate reply is worth the effort.",
        "Read the letter carefully for the reply date and the questions asked, and tell the person handling it if you need a short extension.",
      ],
    },
    {
      h2: "What the OAIC is likely to ask for",
      body: [
        "The questions follow the shape of the scheme and your own privacy practices. Expect to be asked for the assessment record, the timeline, the steps you took to contain the incident and how you notified people, together with the security measures and policies that were in place before it happened. Having the following to hand makes the reply quick:",
      ],
      bullets: [
        "Your breach register entry and the written serious harm assessment.",
        "A timeline from first awareness to notification.",
        "A copy of the statement and the notice sent to individuals.",
        "Your privacy policy, security policies and staff training records.",
        "Evidence of the remedial steps you took and the changes you have made since.",
      ],
    },
    {
      h2: "How to reply",
      body: [
        "Answer what is asked, in the order it is asked, and attach the documents. Be accurate about what you know and say plainly what you do not know yet. A confident answer that later proves wrong does more damage than an honest account of a gap.",
        "Name one person as the point of contact, and keep a copy of every message. If the matter is serious, or you are unsure about your exposure, you may wish to get advice from a lawyer before you reply, and your cyber insurer may have to be told. See [our cyber insurance pages](/cyber-insurance) for what policies commonly expect.",
      ],
    },
    {
      h2: "What can follow",
      body: [
        "Many matters end after the inquiries, sometimes with a note of what to improve. Others move to an investigation or enforcement action, and the Privacy Act provides for civil penalties for serious or repeated interferences with privacy. The outcome turns on what happened and also on whether you assessed, notified and fixed the cause properly.",
        "Where a complaint came from an affected person, you may also be asked to resolve it with them directly, so be ready to explain what you offered.",
      ],
    },
    {
      h2: "Build the file before you need it",
      body: [
        "Most of what the OAIC asks for is what a good response would have produced anyway. If your [register and assessment record](/data-breach/data-breach-register-and-assessment-record) is current, the reply is a matter of collating it. If it is not, start from the log of your actions while memory is fresh.",
      ],
    },
  ],
  checklistHeading: "OAIC inquiry response checklist",
  checklist: [
    "Read the letter and diarise the reply date.",
    "Name one point of contact and tell them to keep every message.",
    "Collect the register entry, assessment, timeline and both notices.",
    "Gather policies, training records and evidence of security controls in place at the time.",
    "Document the containment and remedial steps and their dates.",
    "Draft answers in the order of the questions.",
    "Mark any answer you cannot yet give and say when you will.",
    "Check whether your insurer or lawyer needs to see the draft.",
    "Send the reply on time with attachments and keep a copy.",
    "Fix any gap the inquiry exposed and record the change.",
  ],
  faqs: [
    { q: "Does a letter from the OAIC mean I am in trouble?", a: "Not necessarily. Preliminary inquiries are a first step to understand what happened, and many end without further action." },
    { q: "Can I ask for more time?", a: "You can ask the OAIC, and a reasonable request that is made early is usually considered. Do not ignore the date." },
    { q: "Do I have to answer?", a: "The Privacy Act gives the Commissioner powers to require information in some circumstances, and cooperating from the start is the better course. Check the letter for the basis of the request." },
    { q: "Will the OAIC publish the outcome?", a: "The OAIC publishes some outcomes and determinations. Check its site for what it says about publication." },
  ],
  sources: [
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "Privacy Act 1988 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/data-breach/notifying-the-oaic-step-by-step", "/data-breach/data-breach-register-and-assessment-record", "/data-breach/thirty-day-assessment-period-for-a-suspected-breach", "/cyber-insurance", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
