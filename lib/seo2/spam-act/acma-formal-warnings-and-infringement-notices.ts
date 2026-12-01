import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "acma-formal-warnings-and-infringement-notices",
  label: "ACMA formal warnings and infringement notices",
  title: "ACMA Formal Warnings and Infringement Notices",
  metaDescription: "Before any court case, ACMA can use formal warnings, infringement notices and enforceable undertakings under the Spam Act. What each is and how to respond.",
  h1: "ACMA formal warnings and infringement notices: the tools short of court",
  intro: [
    "Most Spam Act matters never reach a courtroom. The Australian Communications and Media Authority (ACMA) has a set of enforcement tools that sit between a friendly letter and a Federal Court case, and a business that understands them can respond sensibly instead of in a panic.",
    "This page explains the main tools, in rough order of seriousness, and what a sensible reply looks like for each. It is general information, not legal advice. Penalty amounts are set by the Act and by ACMA, so check the current figures on those sources instead of relying on a summary.",
  ],
  sections: [
    {
      h2: "Why there is a ladder of responses",
      body: [
        "The Spam Act 2003 gives ACMA more than one way to deal with a breach. Part 4 provides for civil penalties decided by the Federal Court. Schedule 3 provides for infringement notices, and other parts provide for enforceable undertakings and injunctions. ACMA chooses between them based on the seriousness and history of the conduct.",
        "A first-time sender with a one-off mistake is usually treated very differently from a sender who keeps going after being told to stop. That is why a prompt, honest response matters so much.",
      ],
    },
    {
      h2: "Formal warnings",
      body: [
        "A formal warning is a written statement from ACMA that, in its view, your conduct contravened the Act. It does not carry a monetary penalty by itself. It does go on ACMA's record, and ACMA may consider it later if the same issue appears again.",
        "The right response is to take it seriously, find the root cause and fix it. Ask what happened in your process that let a message go out without consent, a sender name or a working unsubscribe facility. Write down the answer and the change you made.",
      ],
    },
    {
      h2: "Infringement notices",
      body: [
        "An infringement notice is a fixed financial penalty offered as an alternative to court proceedings. Schedule 3 of the Act sets out when ACMA may give one, what it must say and how it is paid. The notice states the alleged breach, the amount and the time allowed.",
        "Paying within the time stops ACMA from taking court action over the matter named in the notice, and it discharges your liability for the contraventions the notice names. ACMA can withdraw a notice within 28 days of giving it, and a withdrawn notice does not stop court action. You can also choose not to pay and let ACMA decide whether to go to court. Because the choice has real consequences, get legal advice before you decide. The amounts are fixed by the Act, so read the notice and the Act together.",
      ],
    },
    {
      h2: "Enforceable undertakings and injunctions",
      body: [
        "An enforceable undertaking is a written promise to ACMA to take defined steps, such as training staff, auditing your list and reporting back. If you break it, ACMA can ask the Federal Court to enforce it. Undertakings suit businesses that want to put things right and keep trading.",
        "Injunctions are court orders, and ACMA can apply for them to stop or require particular conduct. They are a heavier tool and often follow a failure to respond to earlier steps.",
      ],
    },
    {
      h2: "Civil penalty proceedings",
      body: [
        "At the top of the ladder, ACMA can ask the Federal Court to order a civil penalty. The court sets the amount within the limits in the Act, and may consider how often the breach happened and what the business did afterwards.",
        "Courts look at what you did once the problem was found. A documented fix, stopped sending and cooperation with the regulator are all useful facts.",
      ],
    },
  ],
  checklistHeading: "Responding to a formal warning or notice",
  checklist: [
    "Record the date you received the document and any payment or response deadline.",
    "Read which section of the Act the document says was breached.",
    "Stop sending to the affected group until the cause is understood.",
    "Gather consent records, message copies and unsubscribe logs for the period named.",
    "Write down the root cause in one plain paragraph.",
    "Fix the cause, for example by adding an unsubscribe link or removing unconsented contacts.",
    "Get legal advice before paying, disputing or signing any undertaking.",
    "Keep every letter, receipt and fix in a single dated folder.",
    "Brief the staff and any agency that send messages for you.",
    "Schedule a follow-up audit to confirm the fix has held.",
  ],
  faqs: [
    { q: "Is paying an infringement notice an admission of guilt?", a: "The Act provides that paying within the time stops ACMA taking court action over that matter. Read the notice and the Act with a lawyer, because the exact effect depends on the wording." },
    { q: "Can ACMA issue a warning without a hearing?", a: "A formal warning is an administrative step by ACMA. It is not a court finding, which is why a calm written response and a visible fix still matter." },
    { q: "What is the difference between a warning and an undertaking?", a: "A warning is ACMA's statement of its view. An undertaking is your promise to take steps, which ACMA can enforce through the Federal Court." },
    { q: "Where do I find the current penalty amounts?", a: "In the Spam Act 2003 and on ACMA's website. Amounts change over time, so use the current text of the Act." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act/spam-act-penalties-and-acma-enforcement", "/spam-act/acma-spam-complaint-what-happens-next", "/spam-act/sender-identification-requirements", "/spam-act", "/book"],
  updated: "2026-12-01",
};

export default entry;
