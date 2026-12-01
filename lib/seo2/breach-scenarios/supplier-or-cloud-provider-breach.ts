import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "supplier-or-cloud-provider-breach",
  label: "Supplier or cloud provider breach",
  title: "Supplier or Cloud Provider Breach: Who Must Notify?",
  metaDescription: "Your supplier or cloud provider was breached and your customers' data was in it. Who assesses and notifies, how APP 8 and section 26WC apply, and terms.",
  h1: "Your supplier or cloud provider had a data breach: who has to notify?",
  intro: [
    "If a supplier holding your customers' personal information is breached, the Privacy Act does not treat that as the supplier's problem alone. The Act defines holding as having possession or control of a record, so an organisation that has outsourced storage to a provider will usually still hold the information too. Both of you can therefore have an eligible data breach to assess, and the law is written so that one notification can cover all of the entities involved.",
    "The practical question is who does the work. This page explains how the Notifiable Data Breaches scheme handles shared and outsourced information, what changes when the supplier is overseas, and what to put in a supplier contract so that you hear about a problem in time to act on it.",
  ],
  sections: [
    {
      h2: "Why a supplier's breach is also yours",
      body: [
        "Part IIIC of the Privacy Act applies when an entity that holds personal information has an unauthorised access, disclosure or loss that a reasonable person would conclude is likely to cause serious harm. Section 6 defines an entity as holding personal information if it has possession or control of a record containing it. A provider storing your client list has possession, but you still have control, because you decide what is kept and who sees it.",
        "That is why the Act contains two provisions that let one entity carry out the assessment and notification for all of them. Section 26WJ says that if an entity complies with the assessment duty for its own eligible data breach, and the same event is an eligible data breach of other entities, the assessment duty does not apply to those other entities. Section 26WM does the same for the statement to the Commissioner and the notice to individuals.",
      ],
    },
    {
      h2: "Agree who leads, then check they have done it",
      body: [
        "The exceptions only help if the lead entity actually completes the steps. If the provider says it will notify and then does not, you remain an entity with an unmet duty. Ask the provider in writing whether it treats the event as an eligible data breach and when it will notify. Keep the answers.",
        "Do not wait for the provider's conclusion before you start your own. The assessment duty in section 26WH requires a reasonable and expeditious assessment and all reasonable steps to finish within 30 days of becoming aware of reasonable grounds to suspect a breach. Your clock can start when a provider's incident email arrives.",
      ],
      bullets: [
        "Ask for the dates of the unauthorised access and the date the provider discovered it.",
        "Ask which of your data fields and which of your customers were in scope, as a list, not a general statement.",
      ],
    },
    {
      h2: "Overseas providers: section 26WC and APP 8",
      body: [
        "Many cloud services store data outside Australia. Australian Privacy Principle 8.1 requires an entity, before it discloses personal information to an overseas recipient, to take reasonable steps to ensure the recipient does not breach the APPs. Where APP 8.1 applied and the overseas recipient holds the information, section 26WC makes the notification scheme work as if you held that information. A breach at the overseas provider is then assessed against you.",
        "Section 16C goes further. If the overseas recipient does something that would breach the APPs had they applied to it, that act is treated as yours. This is why contract terms and due diligence matter before an incident.",
      ],
      table: {
        caption: "Where the duties sit when a provider is breached",
        head: ["Situation", "Who has a duty to assess and notify"],
        rows: [
          ["Australian provider holds your customer data on your behalf", "You and the provider can both hold it; one complete notification can satisfy both under sections 26WJ and 26WM"],
          ["Overseas provider holds data you disclosed, APP 8.1 applied", "You are treated as holding it under section 26WC, so the breach is assessed as yours"],
          ["Provider holds data for its own purposes as well, for example analytics", "The provider has its own duties as an entity, and so do you for the records you hold"],
        ],
      },
    },
    {
      h2: "What to put in a supplier contract",
      body: [
        "Contracts cannot move your statutory duty, but they decide how quickly you learn of an incident. Write a notice period as a number of hours the provider can realistically meet from discovery, rather than the phrase as soon as possible. Require the provider to give you the affected data list, preserve logs and cooperate with your assessment at no extra charge.",
        "State who will prepare and send the notification and how the other party reviews it first.",
      ],
    },
    {
      h2: "Help your customers while the provider investigates",
      body: [
        "Section 26WF lets you rely on remedial action. If you or the provider act before serious harm results, and a reasonable person would then conclude harm is not likely, the event is not an eligible data breach. Practical actions include forcing password resets and revoking tokens and keys the provider holds. Record each with its date.",
        "If the Commissioner becomes aware of reasonable grounds to believe an eligible data breach occurred, section 26WR lets the Commissioner direct you to prepare a statement and notify, after inviting a submission from you.",
      ],
    },
  ],
  checklistHeading: "Supplier breach response checklist",
  checklist: [
    "Get the provider's incident notice in writing and note the date and time you received it.",
    "Identify which of your datasets, systems and customers the provider holds.",
    "Ask the provider for the list of affected records, the discovery date and the containment steps taken.",
    "Start your own assessment immediately and set a date no later than 30 days from awareness.",
    "Agree in writing who will lead the notification and who reviews the text before it goes out.",
    "Check whether the provider is overseas and whether APP 8.1 applied to your disclosure.",
    "Rotate any credentials, tokens or keys the provider held for you.",
    "Apply the section 26WG factors to the data involved and write down the conclusion.",
    "Notify the Commissioner and affected people if the breach is eligible, or confirm the provider has done so for both of you.",
    "Review the contract notice period and audit rights, then change them if they were too slow.",
  ],
  faqs: [
    { q: "If my provider notifies the OAIC, do I still have to?", a: "Not if the same event is an eligible data breach of both of you and the provider has complied with the statement and notification sections. Sections 26WJ and 26WM remove the duty from the other entities. You should still confirm in writing that your customers were included." },
    { q: "Does it matter that the provider is in another country?", a: "Yes. Where APP 8.1 applied to your disclosure and the overseas provider holds the information, section 26WC treats it as held by you for the notification scheme. Section 16C can also make the provider's APP-breaching acts yours." },
    { q: "Can a contract make the supplier responsible for notifying?", a: "A contract can allocate the work and the cost. It cannot remove your statutory duty, so you still need to check that the notification was done properly and on time." },
    { q: "What if the supplier will not tell me what was affected?", a: "Treat that as a reason to assume the worst while you press for facts. You must still carry out a reasonable and expeditious assessment, and you can record that you asked and what you were told." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC (sections 26WC to 26WR) and section 16C", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, Part 4: Notifiable Data Breach scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response/part-4-notifiable-data-breach-ndb-scheme" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/templates/supplier-security-questionnaire", "/templates/data-breach-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
