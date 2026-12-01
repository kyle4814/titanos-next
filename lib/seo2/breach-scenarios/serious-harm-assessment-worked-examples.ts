import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "serious-harm-assessment-worked-examples",
  label: "Serious harm assessment, worked examples",
  title: "Serious Harm Test: Three Worked Data Breach Examples",
  metaDescription: "See the likely to result in serious harm test applied to three neutral data breach examples, with the Privacy Act factors and how to record each decision.",
  h1: "The serious harm test applied to three worked examples",
  intro: [
    "A data breach is notifiable when a reasonable person would conclude that the access, disclosure or loss is likely to result in serious harm to any of the people involved. The test is an overall judgement built from the factors in section 26WG, so the best way to learn it is to watch it run on cases.",
    "The three examples below are invented and neutral, and they are not predictions about your facts. They show the reasoning that an assessor should write down. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The factors you weigh",
      body: [
        "Section 26WG lists the matters to consider. They include the kind and sensitivity of the information, whether it was protected by security measures and how hard those are to overcome, who has obtained it, how likely they are to intend harm, and the nature of the harm. Harm can be physical, psychological, emotional, financial or reputational.",
        "Likely means more probable than not. A possibility of harm is not enough, and serious means more than minor inconvenience.",
      ],
    },
    {
      h2: "Example one: a printed rostering sheet",
      body: [
        "A shop manager leaves a roster listing staff first names and shift times on a bench in a shopping centre food court. It is picked up within the hour by a cleaner who hands it in. The information is low in sensitivity, held by someone with no apparent motive, and recovered fast.",
        "Conclusion on these facts: serious harm is not likely. The record should say who recovered it, when, and how you checked that nobody copied it. It is not notifiable, but it belongs in the register.",
      ],
    },
    {
      h2: "Example two: a customer file sent to the wrong supplier",
      body: [
        "An office sends a spreadsheet to the wrong address. It holds customer names, mobile numbers, dates of birth and the last four digits of driver licence numbers for 400 people. The recipient is an unrelated business that replies and says it has deleted the file, but cannot say whether anyone opened it.",
        "Weighing the factors, dates of birth with licence fragments and phone numbers are useful to someone running identity fraud, and the recipient's assurance is unverified. A reasonable person could conclude harm is likely unless you get stronger confirmation. The sensible course is to seek a signed statement of deletion and an account of who accessed the file, and to prepare to notify if that cannot be obtained.",
      ],
    },
    {
      h2: "Example three: a stolen device with strong protection",
      body: [
        "A staff laptop holding a client database is stolen from a car. It was encrypted, locked with a strong password and was remotely wiped within two hours of the theft being reported, and logs show it never connected to the network after the theft. The data included sensitive information about several hundred people.",
        "The sensitivity is high, but the protection and the remedial action are strong. Section 26WF treats a breach as not eligible if remedial action means a reasonable person would conclude harm is no longer likely. Record the evidence for encryption, the wipe command and the logs, and keep them with the decision.",
      ],
    },
    {
      h2: "Recording the decision",
      body: [
        "Whatever the conclusion, write it down the same way: the facts, the factors considered, the evidence relied on, the conclusion and who decided it. The OAIC does not require a particular template, but a written assessment is how you show that the assessment was reasonable. See [the breach register page](/data-breach/data-breach-register-and-assessment-record) for a format, and the [thirty day assessment page](/data-breach/thirty-day-assessment-period-for-a-suspected-breach) for timing.",
      ],
    },
  ],
  checklistHeading: "Serious harm assessment checklist",
  checklist: [
    "Write a one paragraph statement of the facts before you start weighing.",
    "List the kinds of personal information involved and mark any sensitive information.",
    "Count the people affected and note any who are children or vulnerable.",
    "Record what security protections applied, such as encryption or access controls.",
    "Identify who obtained the information and what you know about their intent.",
    "List each type of harm that could follow and how likely it is.",
    "Record any remedial action taken and the evidence that it worked.",
    "State your conclusion in one sentence and give the main reasons for it.",
    "Name the person who made the decision and the date.",
    "File the assessment in your breach register whatever the outcome.",
  ],
  faqs: [
    { q: "What does likely mean in the test?", a: "OAIC guidance reads likely as more probable than not, as opposed to merely possible. That is why the evidence of containment matters so much." },
    { q: "Is financial loss the only serious harm?", a: "No. Section 26WG recognises physical, psychological, emotional, economic, financial and reputational harm, and the test applies to any one of the affected individuals." },
    { q: "Who is the reasonable person?", a: "A reasonable person in your position who knows the facts you know, not an expert with hindsight. That is why you should record what you knew when you decided." },
    { q: "Can I decide the answer is no and still be wrong?", a: "Yes, which is why you document the reasoning and the evidence. If new facts emerge, reassess and notify if the answer changes." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC (sections 26WE, 26WF and 26WG)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/data-breach/thirty-day-assessment-period-for-a-suspected-breach", "/data-breach/data-breach-register-and-assessment-record", "/data-breach/email-sent-to-the-wrong-person", "/questions/what-is-a-notifiable-data-breach", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
