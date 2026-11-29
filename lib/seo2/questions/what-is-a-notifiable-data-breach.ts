import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "what-is-a-notifiable-data-breach",
  label: "What is a notifiable data breach?",
  title: "What Is a Notifiable Data Breach in Australia?",
  metaDescription: "A notifiable data breach is unauthorised access, disclosure or loss of personal information likely to cause serious harm. The test, the 30 days and the steps.",
  h1: "What is a notifiable data breach, and when must I report it?",
  intro: [
    "A notifiable data breach, called an eligible data breach in the Privacy Act 1988, is unauthorised access to or disclosure of personal information, or a loss of it in circumstances where unauthorised access is likely, where a reasonable person would conclude the event is likely to cause serious harm to at least one of the people the information is about. If that is your situation, and remedial action has not removed the likelihood of serious harm, you must tell the Office of the Australian Information Commissioner (OAIC) and the people affected.",
    "Most breaches in small business are unglamorous: an email sent to the wrong client, a laptop left in a car, a staff mailbox taken over by a phishing message. This page walks through the legal test in Part IIIC of the Act, the 30-day assessment clock, what the notice must say and what to do in the first hours.",
  ],
  sections: [
    {
      h2: "The legal test in section 26WE",
      body: [
        "Three parts must line up. First, the entity must hold personal information and be bound to protect it under Australian Privacy Principle 11.1. Second, there must be unauthorised access to, or unauthorised disclosure of, that information, or a loss where unauthorised access or disclosure is likely. Third, a reasonable person would conclude that the access or disclosure is likely to result in serious harm to any of the individuals concerned.",
        "The scheme covers APP entities, credit reporting bodies, credit providers and file number recipients, meaning anyone holding tax file number information. A business that is otherwise outside the Privacy Act because of the small business exemption can still be caught as a file number recipient. Our page on [whether the Act applies under AU$3 million turnover](/questions/does-the-privacy-act-apply-under-3-million-turnover) explains the line.",
        "Section 26WC treats information as still held by you when it has been disclosed to an overseas recipient, such as a cloud host abroad, so a breach at that supplier is your breach to assess.",
      ],
    },
    {
      h2: "How serious harm is judged",
      body: [
        "Section 26WG tells you what to weigh: the kind of information and how sensitive it is, whether security measures protected it and how likely they could be overcome, who obtained it or could obtain it, the nature of the harm and any other relevant matter. Where the data was encrypted or otherwise made unintelligible, the question becomes whether the people who have it are likely to hold the key.",
        "The same facts can land differently. A lost laptop with full-disk encryption and a strong sign-in is a very different event from a spreadsheet of client driver licence numbers, bank details and dates of birth emailed to the wrong person. Identity documents and financial details raise the risk of fraud, and health or counselling notes raise the risk of distress and discrimination.",
      ],
    },
    {
      h2: "Remedial action can end the obligation",
      body: [
        "Section 26WF says that if you act before serious harm results and a reasonable person would then conclude serious harm is no longer likely, the event is not an eligible data breach at all. Recalling a misdirected email that the recipient confirms in writing they deleted without reading, remotely wiping a lost device before anyone could unlock it, or resetting credentials in time are the standard examples. Keep the evidence, because you may need to show why you reached your conclusion.",
      ],
    },
    {
      h2: "The 30-day assessment and the notice",
      body: [
        "If you only suspect a breach, section 26WH requires a reasonable and expeditious assessment and all reasonable steps to finish it within 30 days of becoming aware. Once you have reasonable grounds to believe an eligible data breach has happened, section 26WK requires a statement as soon as practicable. It must set out your identity and contact details, a description of the breach, the kinds of information involved and recommended steps for individuals. A copy goes to the Commissioner.",
        "Section 26WL then requires you to notify the contents to each affected person where practicable, or to each person at risk, or, if neither is practicable, to publish the statement on your website and take reasonable steps to publicise it. You may use the channel you normally use with that person.",
      ],
    },
    {
      h2: "What a failure can cost",
      body: [
        "Failing to assess, to prepare the statement or to notify counts as an interference with privacy under section 13(4A). A statement that omits required content is separately a civil penalty matter under section 13K(2). A serious interference with privacy can attract a penalty of up to the greatest of AU$50 million, three times the benefit obtained (if a court can work it out) or, if it cannot, 30 per cent of adjusted turnover, for a body corporate, under section 13G. Those top-tier figures are for serious cases decided by a court, but they set the scale of the exposure.",
      ],
    },
  ],
  checklistHeading: "First-day breach response checklist",
  checklist: [
    "Contain the event first: change passwords, revoke tokens, disable the mailbox or device, and stop any shared link.",
    "Write down the time you became aware, because the 30-day assessment clock runs from that point.",
    "Record what happened, which systems and which people are involved, and who made each decision.",
    "Work out what personal information was exposed and about how many people, and whether any of it is sensitive.",
    "Check whether the data was encrypted and whether the keys could have been taken.",
    "Try to recover the data or confirm deletion in writing, and keep that confirmation.",
    "Apply the section 26WG factors and write down whether a reasonable person would see serious harm as likely.",
    "If serious harm is likely, prepare the section 26WK statement and lodge it with the OAIC.",
    "Notify affected people in plain language, with practical steps they can take, such as changing passwords or watching for scam messages.",
    "Review the cause, fix it, and add the lesson to your written response plan.",
  ],
  faqs: [
    {
      q: "Is every data breach notifiable?",
      a: "No. Only breaches likely to cause serious harm are eligible, and remedial action that removes that likelihood can take an event outside the scheme. Keep a record of every incident and the reasoning anyway.",
    },
    {
      q: "Who do I tell first, the OAIC or my customers?",
      a: "The Act requires both once you have prepared the statement. In practice, lodge with the OAIC and notify individuals as soon as practicable, without waiting to be asked. Telling people quickly lets them protect themselves.",
    },
    {
      q: "My IT provider was hacked. Is that my breach?",
      a: "It can be. If the provider holds your customers' personal information for you, a breach of their systems can be an eligible data breach of yours too. Sections 26WJ and 26WM stop duplicate steps when one entity has already complied, so agree in your contract who assesses and notifies.",
    },
    {
      q: "What if I am not sure whether serious harm is likely?",
      a: "That is the situation the 30-day assessment exists for. Assess promptly, document your reasoning and lean towards notifying where the information is sensitive, such as health or identity documents.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC sections 26WA to 26WR, and sections 13G and 13K (legislation.gov.au)", url: ACT },
    { label: "OAIC: notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC: report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "OAIC: data breach preparation and response", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/privacy-act/notifiable-data-breaches", "/questions/do-i-need-a-privacy-policy", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/scan", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
