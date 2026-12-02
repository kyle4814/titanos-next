import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "notifying-the-oaic-step-by-step",
  label: "Notifying the OAIC step by step",
  title: "Notifying the OAIC of a Data Breach: Step by Step",
  metaDescription: "How to lodge a notifiable data breach statement with the OAIC: what the law says it must contain, what the online form asks and what to do afterwards.",
  h1: "How to notify the OAIC of an eligible data breach, step by step",
  intro: [
    "You notify the Office of the Australian Information Commissioner (OAIC) by giving it a written statement through its online notifiable data breach form. The statement is required once you have reasonable grounds to believe an eligible data breach has happened, and it must go in as soon as practicable.",
    "This page walks through the order of work: the decision that comes first, the information the statement must carry, the form itself and the tasks that follow lodgement. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Decide that notification is required",
      body: [
        "The statement is not triggered by a suspicion. Section 26WH first requires a reasonable and expeditious assessment of whether the incident is an eligible data breach. Only when the assessment ends in reasonable grounds to believe the answer is yes does the duty to notify arise under section 26WK.",
        "Write the conclusion down with the date and the facts it rests on. That note is the first thing the OAIC is likely to ask for if it follows up later, and it is also what you will copy from when you complete the form.",
      ],
    },
    {
      h2: "What the statement must contain",
      body: [
        "Section 26WK sets the minimum content. You do not need to write more than the law requires, but you should not leave any of these out:",
      ],
      bullets: [
        "Your identity and contact details, so the OAIC can reach someone who knows the facts.",
        "A description of the eligible data breach that you have reasonable grounds to believe has happened.",
        "The kinds of information involved, described by type such as names, contact details, identity documents or health information.",
        "Your recommendations about the steps affected people should take in response.",
      ],
    },
    {
      h2: "Lodge the form",
      body: [
        "The OAIC provides an online form for the statement, linked from its report a data breach page. Have your notes open before you start, because the form asks for facts such as when the incident happened, when you became aware of it, how it happened and roughly how many people are affected. Check the current form for the exact questions, since the OAIC can change them.",
        "If you do not yet know every detail, OAIC guidance expects you to submit what you do know rather than wait for a complete picture, and to give further information once it is confirmed. Keep a copy of what you submit and any confirmation you receive.",
      ],
    },
    {
      h2: "Tell the affected people",
      body: [
        "The statement to the OAIC is one half of the duty. Section 26WL requires you to tell affected individuals too, either everyone whose information was involved, only those at risk of serious harm, or, where neither is practicable, by publishing a copy on your website and taking reasonable steps to bring it to their attention. Our page on [the wording of the individual notice](/data-breach/notifying-affected-individuals-sample-wording) covers that notice.",
        "Do the two close together. People often hear about an incident from the media or a supplier, and a notice that arrives after that is a poorer notice than one that arrives with the facts first.",
      ],
    },
    {
      h2: "After you lodge",
      body: [
        "Update your register with the date of the statement, what it said and any contact from the OAIC. Keep working on containment and on the cause. If you later learn that the scope is bigger than you reported, tell the OAIC and the affected people what has changed. Our page on [what happens if the OAIC contacts you](/data-breach/data-breach-when-the-oaic-contacts-you) explains the usual follow up.",
      ],
    },
  ],
  checklistHeading: "OAIC notification checklist",
  checklist: [
    "Confirm that your assessment concluded there are reasonable grounds to believe an eligible data breach happened.",
    "Record the date you formed that belief and the facts behind it.",
    "Collect your legal name, ABN and a contact person with authority to speak for the business.",
    "Write a plain description of what happened and how, without speculation.",
    "List the kinds of information involved by type, not by individual.",
    "Estimate how many people are affected and say how you reached the figure.",
    "Draft recommendations the affected people can act on, such as changing passwords or watching for scams.",
    "Complete the OAIC online notification form and save a copy.",
    "Notify affected individuals as soon as practicable after the statement.",
    "Log the notification in your breach register and diarise a review of what you learned.",
  ],
  faqs: [
    { q: "Can I phone the OAIC instead of using the form?", a: "The statement is a written document, and the OAIC directs businesses to its online form. You can contact the OAIC with questions, but the form is the normal route for lodging." },
    { q: "Does the OAIC charge to receive a statement?", a: "No fee is charged for lodging a notifiable data breach statement. Check the OAIC site for the current position before you start." },
    { q: "What if I notify and later find I was wrong?", a: "Notifying a breach that turns out not to be eligible is not an offence. Tell the OAIC if the facts change, and note the update in your register." },
    { q: "Do I notify before or after the affected people?", a: "The law requires the statement to the OAIC as soon as practicable, and the notice to individuals as soon as practicable after the statement is prepared. In practice the two go out close together." },
  ],
  sources: [
    { label: "OAIC, report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC (sections 26WH, 26WK and 26WL)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/data-breach/notifying-affected-individuals-sample-wording", "/data-breach/data-breach-when-the-oaic-contacts-you", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
