import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "data-breach-customer-notification-letter-template",
  label: "Data breach customer notification letter",
  title: "Data Breach Customer Notification Letter Template",
  metaDescription: "The structure of a data breach notice to affected customers under section 26WK and 26WL of the Privacy Act, with what to include and what never to invent.",
  h1: "A data breach customer notification letter template for Australian businesses",
  intro: [
    "When an eligible data breach is likely to result in serious harm, the Privacy Act requires you to notify the OAIC and the affected individuals. This page sets out the structure of the letter to customers, built around the content rules in section 26WK. The wording is yours to write, and every fact in it must come from your own investigation.",
    "This is a starting structure, not legal advice. Have the final letter reviewed against your actual facts before it is sent.",
  ],
  sections: [
    {
      h2: "What the law requires the notice to say",
      body: [
        "Section 26WK(3) lists what the statement to the Commissioner must contain, and section 26WL requires you to notify affected individuals with the content of that statement, or an equivalent notice where the options in the section apply. In plain terms the content is four things: your identity and contact details, a description of the eligible data breach, the kinds of information involved, and the steps you recommend individuals take in response.",
        "The OAIC's guidance on notifiable data breaches adds that the notice should be clear and easy to understand and should not understate the breach. Under section 26WH you have 30 days from when you become aware of reasonable grounds to suspect an eligible data breach to assess it, and the OAIC expects notification as soon as practicable once you decide it is notifiable.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Use plain words, a calm tone and short paragraphs. Each part below answers one question the reader is asking.",
      ],
      table: {
        caption: "Parts of a breach notification letter",
        head: ["Part", "What goes in it", "Source of the content"],
        rows: [
          ["Opening", "One sentence saying what happened and that this letter affects them", "Your incident record"],
          ["Who we are", "Legal entity name, ABN and a real contact point", "Your registration details"],
          ["What happened", "Date or period, how it happened, in plain words", "Investigation findings"],
          ["What was involved", "The kinds of information, such as names, emails, account numbers", "Your data inventory"],
          ["What we have done", "Containment and repair steps that have actually happened", "Response log"],
          ["What you can do", "Specific recommended steps for this breach", "Your assessment and ASD or Scamwatch advice"],
          ["Support and contact", "How to reach a person, and the OAIC option", "Your service set up"],
        ],
      },
    },
    {
      h2: "Never invent details",
      body: [
        "The letter must not contain a placeholder that goes out unfilled, a made up phone number, a fake reference code or a contact address you do not monitor. If you do not yet know something, say so and say when you expect to update the reader. A letter that overstates what you know, or understates the risk, can create a second problem on top of the first.",
        "Check that every statement can be traced to a record in your incident file. If you say no financial information was involved, you should be able to point to the evidence. If you cannot, say that your investigation has not found any, and say the investigation is continuing.",
      ],
    },
    {
      h2: "Recommended steps people can take",
      body: [
        "Match the advice to the kind of data. For stolen credentials, tell people to change the password and turn on multi-factor authentication. For contact details, warn them to expect scam messages and point to Scamwatch. For identity documents, point to IDCARE, the national identity and cyber support service, and the relevant document issuer. Keep it to the steps that fit your breach.",
      ],
    },
  ],
  checklistHeading: "Letter checklist",
  checklist: [
    "Confirm the breach has been assessed as an eligible data breach and record who made that decision.",
    "Build the affected person list from your records and remove duplicates.",
    "Write the four required items from section 26WK(3) first, then add the plain explanation around them.",
    "Check each fact in the letter against the incident record and strike anything you cannot support.",
    "Use only contact details that are real and monitored.",
    "Choose steps for readers that fit the data involved.",
    "Decide the sending method and make sure it does not repeat the original exposure.",
    "Prepare staff and a reply inbox before the letter goes out.",
    "Send the notice to the OAIC through its form in the same period.",
    "Record the send date, the recipients and any returns in the incident file.",
  ],
  faqs: [
    {
      q: "Do I have to notify every customer?",
      a: "You notify the individuals at risk of serious harm, or all individuals involved if you cannot tell which are at risk, or you may publish a notice where direct contact is not practicable. Section 26WL sets out these options.",
    },
    {
      q: "Can I send the letter by email?",
      a: "Yes, if that is the way you normally communicate and it is safe in the circumstances. Do not send it to an address you believe is compromised.",
    },
    {
      q: "Should the letter say sorry?",
      a: "A short, sincere statement is reasonable. Keep it factual and avoid admitting liability beyond the facts. Ask your adviser if you are unsure.",
    },
    {
      q: "What if my supplier was breached?",
      a: "Work out which of you holds the information for the Act. Section 26WM can mean one notification covers both of you, so agree who sends it before anything goes out.",
    },
  ],
  sources: [
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC, sections 26WH, 26WK, 26WL and 26WM (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Scamwatch: Australian Government scam reporting and advice", url: "https://www.scamwatch.gov.au/" },
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
  ],
  related: ["/templates/ndb-notification-checklist", "/templates/data-breach-response-plan-template", "/templates/incident-response-plan-template", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
