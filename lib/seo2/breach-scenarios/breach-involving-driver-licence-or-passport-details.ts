import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "breach-involving-driver-licence-or-passport-details",
  label: "Breach of driver licence or passport details",
  title: "Breach of Driver Licence or Passport Details",
  metaDescription: "Identity documents raise the risk of fraud. What a business should assess after a licence or passport breach, and what affected people can do, including IDCARE.",
  h1: "When driver licence or passport details are exposed in a breach",
  intro: [
    "Driver licence and passport details are among the identity documents that carry the most weight in the serious harm test, because they are used to prove who someone is. If a business exposes them, it should assume that identity fraud is a realistic risk and treat the breach as probably notifiable unless strong containment evidence says otherwise.",
    "The page covers the business assessment and the advice to give affected people. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why identity documents matter",
      body: [
        "A licence number with a name and date of birth can be used to pass online identity checks, apply for credit or take over accounts. A passport number and a scan of the photo page are a stronger set again. The harm is financial and personal, and it can take months to unwind, which is why section 26WG treats the kind of information as a leading factor.",
        "A full image of a document is worse than a number alone. Note which one you hold, and whether the number was stored beside other details.",
      ],
    },
    {
      h2: "Assessing the breach",
      body: [
        "Work out exactly what was exposed: images, numbers, expiry dates, card numbers on the back of a licence, or all of them. Count the people, check how the documents were protected and ask who obtained them. A stolen file in the hands of a criminal group is a very different case from a wrong email that was deleted unread.",
        "Our page on the [serious harm test worked examples](/data-breach/serious-harm-assessment-worked-examples) shows how to record the reasoning. If harm is likely and not removed by remedial action, you must notify the OAIC and the individuals.",
      ],
    },
    {
      h2: "What affected people can do",
      body: [
        "Your notice should give practical steps. For a driver licence, the person can contact the road authority in the state or territory that issued it, report that the details were exposed and ask what options exist, which may include replacing the card. For a passport, the Australian Passport Office handles lost, stolen or compromised passports and can cancel one and issue another.",
        "People can also ask the credit reporting bodies for a ban on their credit file, which stops lenders accessing it for a period, and can ask for free support from IDCARE, the not for profit national identity and cyber support service. The Australian Cyber Security Centre also takes reports of cyber crime.",
      ],
    },
    {
      h2: "Do you need to keep the documents at all?",
      body: [
        "Most businesses hold copies of licences or passports without a clear need. The Privacy Act requires you to destroy or de-identify personal information you no longer need, and the Australian Privacy Principles limit collection to what is reasonably necessary. Our page on [keeping copies of staff ID](/questions/can-i-keep-copies-of-staff-id-documents) goes through the rules.",
        "If a check is required by law, record that it was done, who did it and when, then delete the image. That cuts the exposure the next time something goes wrong.",
      ],
    },
    {
      h2: "Scams that follow",
      body: [
        "Expect criminals to contact affected people pretending to be you, a bank or a government agency. Warn people in the notice that you will not ask for further documents by message, and give a number they can call to check.",
      ],
    },
  ],
  checklistHeading: "Identity document breach checklist",
  checklist: [
    "Determine whether images, numbers or both were exposed.",
    "Count affected people and note any who may be especially exposed to fraud.",
    "Find out who obtained the documents and how well they were protected.",
    "Apply the serious harm test and record the conclusion.",
    "Notify the OAIC and affected people if the breach is eligible.",
    "Tell licence holders to contact their state or territory road authority.",
    "Tell passport holders to contact the Australian Passport Office.",
    "Mention credit bans and IDCARE in your notice.",
    "Warn people that you will not ask for more documents by message.",
    "Delete stored copies you no longer need and set a retention period.",
  ],
  faqs: [
    { q: "Is a driver licence number sensitive information under the Privacy Act?", a: "It is personal information rather than sensitive information, but it carries heavy weight in the serious harm test because of how it is used for identity fraud." },
    { q: "Can a person get a new licence number?", a: "That depends on the state or territory authority. The person should contact the authority that issued the licence and ask." },
    { q: "Do I need to tell the passport office myself?", a: "The Passport Office deals with passport holders. Your duty is to notify the OAIC and the individuals, and to tell passport holders to contact the Passport Office." },
    { q: "How long can a credit ban last?", a: "A ban period can be set under the Privacy Act, and credit reporting bodies can explain how to extend one. Check the Act and the bodies' current terms." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC and Part IIIA (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Australian Passport Office", url: "https://www.passports.gov.au" },
    { label: "Australian Cyber Security Centre, report cyber crime", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "IDCARE, national identity and cyber support", url: "https://www.idcare.org" },
  ],
  related: ["/questions/can-i-keep-copies-of-staff-id-documents", "/data-breach/serious-harm-assessment-worked-examples", "/data-breach/notifying-affected-individuals-sample-wording", "/templates/data-breach-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
