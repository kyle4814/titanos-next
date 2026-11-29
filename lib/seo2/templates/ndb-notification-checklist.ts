import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "ndb-notification-checklist",
  label: "NDB notification checklist",
  title: "Notifiable Data Breach Checklist and Statement Template",
  metaDescription: "Work through the Notifiable Data Breaches test in Part IIIC of the Privacy Act: eligible breach, 30-day assessment, statement contents and who to tell.",
  h1: "A notifiable data breach checklist and statement template for Australian entities",
  intro: [
    "Under Part IIIC of the Privacy Act 1988, an entity that has reasonable grounds to believe an eligible data breach has happened must prepare a statement, give it to the Information Commissioner as soon as practicable, and notify the affected people. This checklist follows the sections of the Act in order, so you can test a real incident against the legal wording and keep a record of your reasoning.",
    "It is a working tool for the decision. Your wider internal steps are in our [data breach response plan template](/templates/data-breach-response-plan-template). General information, not legal advice. If the incident is serious, speak to a lawyer early.",
  ],
  sections: [
    {
      h2: "Step 1: does the scheme apply to you?",
      body: [
        "The scheme binds APP entities, credit reporting bodies, credit providers and tax file number recipients (section 26WE). Most small businesses at or under AU$3 million turnover are outside the APPs unless an exception applies, such as providing a health service, so check [your status first](/guides/privacy-act-small-business-australia). Section 26WC also treats information you have disclosed to an overseas recipient as still held by you, so a breach at an offshore cloud supplier can be your breach.",
      ],
    },
    {
      h2: "Step 2: is it an eligible data breach?",
      body: [
        "Section 26WE(2) has two limbs. The first is unauthorised access to, or unauthorised disclosure of, personal information, where a reasonable person would conclude it is likely to result in serious harm to any individual it relates to. The second is a loss of information in circumstances where unauthorised access or disclosure is likely, and a reasonable person would conclude serious harm would likely follow.",
        "Section 26WG lists what to weigh: the kinds and sensitivity of the information, whether it is protected by security measures and the likelihood those could be overcome, who has or could obtain it, whether encryption or similar made it unintelligible and the likelihood the keys could be obtained, the nature of the harm, and anything else relevant. Write a line against each in your record.",
      ],
      table: {
        caption: "Two example incidents tested against section 26WE",
        head: ["Incident", "Points toward notifiable", "Points away"],
        rows: [
          ["Phishing gives an attacker mailbox access to client tax and identity documents", "Sensitive identity data, an unknown actor who has deliberately obtained it, no way to retrieve it.", "Only if logs show the data was never opened and the access ended quickly."],
          ["A staff member emails one client's invoice to the wrong client and the recipient confirms deletion", "Financial details were disclosed.", "One known recipient, prompt confirmation, low sensitivity, and remedial action before harm."],
        ],
      },
    },
    {
      h2: "Step 3: suspected, not yet confirmed",
      body: [
        "Section 26WH applies when you have reasonable grounds to suspect a breach but not yet to believe one. You must carry out a reasonable and expeditious assessment and take all reasonable steps to complete it within 30 days after you became aware. Thirty days is the outer limit, not a target. If the facts are clear sooner, move on.",
      ],
    },
    {
      h2: "Step 4: the statement and who gets it",
      body: [
        "Once you are aware of reasonable grounds to believe an eligible breach has happened, section 26WK requires a statement, given to the Commissioner as soon as practicable. It must set out your identity and contact details, a description of the breach, the kinds of information involved and recommendations about the steps individuals should take. Section 26WL then requires you to notify the contents to each individual whose information is involved, or only those at risk, if that is practicable, using your usual method of contact. If neither is practicable, publish the statement on your website and take reasonable steps to publicise it.",
        "Remedial action can change the answer. Under section 26WF, if you act before serious harm results and a reasonable person would then conclude serious harm is not likely, the incident is not an eligible breach, or you need not notify the individuals who are no longer at risk.",
      ],
    },
    {
      h2: "Consequences of getting it wrong",
      body: [
        "Failing to comply with section 26WH(2), 26WK(2) or 26WL(3), or a Commissioner's direction under 26WR, is treated by section 13(4A) as an interference with the privacy of an individual. A serious interference attracts a civil penalty under section 13G, for a body corporate of up to the greatest of AU$50 million, three times the benefit obtained (if a court can work it out), or, if it cannot, 30 percent of adjusted turnover. The amount in any case is for a court to decide.",
      ],
    },
  ],
  checklistHeading: "Notification checklist",
  checklist: [
    "Write down the date and time you first became aware, and who told you.",
    "Confirm you are an APP entity, credit provider, credit reporting body or tax file number recipient, and note any overseas supplier holding data for you.",
    "List the personal information involved by category, how many people, and whether it was sensitive.",
    "Test the facts against section 26WE(2) and each section 26WG factor, and write one line of reasoning per factor.",
    "Record every remedial action taken and the time it was taken, for the section 26WF test.",
    "If still unsure, start the section 26WH assessment and diarise day 30.",
    "Prepare the section 26WK statement with its four required parts.",
    "Give the statement to the Commissioner as soon as practicable, through the OAIC data breach reporting page.",
    "Notify each affected person, or the at-risk group, by your usual contact method.",
    "File your reasoning, the statement and the send times, and review the cause within a week.",
  ],
  faqs: [
    {
      q: "How quickly must I notify?",
      a: "Section 26WK and 26WL require the statement and notification as soon as practicable after you are aware of reasonable grounds to believe a breach has occurred. The separate 30 day limit in section 26WH applies only to the assessment where you merely suspect a breach.",
    },
    {
      q: "Do I tell the OAIC or the individuals first?",
      a: "The Act requires both and sets the statement first, given to the Commissioner, then notification to individuals as soon as practicable after the statement is prepared. In practice many entities do them close together.",
    },
    {
      q: "What if a supplier was breached, not me?",
      a: "If you hold or are deemed to hold the information, the breach may be yours as well as theirs. Sections 26WJ and 26WM mean that if one entity complies, others need not duplicate it, so agree in writing who will notify.",
    },
    {
      q: "Can the OAIC make me notify?",
      a: "Yes. Section 26WR allows the Commissioner to direct an entity to prepare and give a statement and notify individuals, after inviting the entity to make a submission.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC, sections 26WA to 26WU and section 13G (legislation.gov.au)", url: ACT },
    { label: "OAIC: about the Notifiable Data Breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/about-the-notifiable-data-breaches-scheme" },
    { label: "OAIC: report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "Australian Cyber Security Centre: submit a report", url: "https://www.cyber.gov.au/submit-a-report" },
  ],
  related: ["/templates/data-breach-response-plan-template", "/templates/privacy-impact-assessment-template", "/guides/privacy-act-small-business-australia", "/privacy-act", "/scan", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
