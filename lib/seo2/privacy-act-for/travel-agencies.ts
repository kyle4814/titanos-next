import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "travel-agencies",
  label: "Travel agencies",
  title: "Privacy Act for Travel Agencies and Tour Operators",
  metaDescription: "Travel agents hold passports, itineraries and health needs. Find out when the Privacy Act applies to your agency, overseas disclosure rules and a checklist.",
  h1: "The Privacy Act for travel agencies",
  intro: [
    "Whether the Privacy Act 1988 applies to a travel agency depends on size and on how you handle information. A small independent with turnover of AU$3 million or less may fall under the small business exemption, but the exemption has exceptions that matter in this trade, and larger agencies and franchise groups are covered outright.",
    "Travel files are rich in personal detail, and most of it is passed on to airlines, hotels and tour suppliers, often overseas. This page explains the test, what you hold, how disclosure abroad is treated, and what to do next.",
  ],
  sections: [
    {
      h2: "The turnover test and the exceptions",
      body: [
        "Section 6D exempts a small business operator, meaning a business whose annual turnover in the previous financial year was AU$3 million or less. The exemption is lost where a business is related to a body corporate that is not small, deals with personal information for a benefit, service or advantage, or falls into another listed group.",
        "For an agency, the benefit exception deserves a close look. Passing a traveller's details to suppliers is how a booking works, and the Act has consent and legal-requirement exceptions that often answer the point. Agencies that also sell mailing lists or earn commission for passing on leads should take advice. A business under the line can opt in under section 6EA if it prefers certainty.",
      ],
    },
    {
      h2: "What a booking file contains",
      body: [
        "A single itinerary can include nearly every kind of identity data.",
      ],
      bullets: [
        "Full legal names, dates of birth, passport numbers and expiry dates, visa details and frequent flyer numbers.",
        "Contact details for travelling companions and emergency contacts, including children.",
        "Card details and payment history, plus insurance policy numbers.",
        "Dietary needs, mobility needs and medical conditions, which are health information and so sensitive information.",
        "Religious or cultural requests, which can also be sensitive information.",
        "Location data, such as hotels and flight times, that shows when a home will be empty.",
      ],
    },
    {
      h2: "Sending details overseas",
      body: [
        "APP 8 covers disclosure of personal information to someone outside Australia. Before you disclose, you must take reasonable steps to make sure the recipient does not breach the APPs, and in many cases you stay accountable for what they do. Airlines and foreign hotels often have to be given passenger details to deliver the trip, and exceptions apply where the person consents after being told the consequences, or where a law requires it.",
        "The practical answer is a clear notice at booking that lists the kinds of overseas recipients, plus a record that the traveller was told. Cloud booking and CRM tools hosted offshore also count, so ask your vendor where data sits.",
        "APP 3 and APP 5 point the same way: collect only what each supplier needs, and tell the traveller why. A passport scan is rarely needed for a domestic flight.",
      ],
    },
    {
      h2: "Security and fraud",
      body: [
        "Agency inboxes are full of passport scans and card numbers, so a hijacked mailbox is a serious event. The standard moves from the Australian Cyber Security Centre apply: multi-factor authentication, patched systems, backups you have tested and limited admin rights. Scamwatch also tracks travel and accommodation scams that impersonate agencies, and customers may ask you how to tell a real message from a fake.",
        "APP 11 asks for reasonable steps to protect information and to destroy or de-identify it once it is no longer needed. Many agencies hold years of passport scans with no purpose. Set a rule that scans are deleted a short time after travel ends, unless a legal duty says otherwise.",
      ],
    },
    {
      h2: "When something goes wrong",
      body: [
        "An agency covered by the Act must assess a suspected eligible data breach within 30 days and notify the OAIC and affected people where serious harm is likely. Identity documents are the kind of information that makes serious harm more likely, so a leaked passport batch should be treated as urgent. An agency outside the Act has no duty under Part IIIC but faces card scheme, supplier and reputational consequences all the same.",
        "Keep a log of incidents, even near misses, and use the [breach response runbook](/products/breach-response-runbook) to decide who does what.",
      ],
    },
  ],
  checklistHeading: "Travel agency privacy checklist",
  checklist: [
    "Decide whether you are covered by checking turnover, related companies and the section 6D exceptions, and note the date.",
    "List where passports, itineraries and payment data are held, including email, booking engines, phones and shared drives.",
    "Add a booking notice naming the kinds of suppliers and countries that will receive traveller details.",
    "Collect passport data only when a supplier needs it, and keep medical and dietary details out of general notes.",
    "Ask each cloud vendor where data is stored and who in the vendor can see it.",
    "Use multi-factor authentication on email and booking systems, and give each consultant their own login.",
    "Delete passport scans and old itineraries on a set schedule after travel is complete.",
    "Verify any request to change payment details by phone using a number you already hold.",
    "Prepare a breach plan and test it with one made-up case a year.",
    "Train new consultants on privacy and fraud before they handle bookings.",
  ],
  faqs: [
    {
      q: "Is a home-based travel agent covered?",
      a: "Possibly not, if turnover is AU$3 million or less and no exception applies. Check section 6D, including whether you are an agent of a larger company, and consider opting in under section 6EA.",
    },
    {
      q: "Do I need consent to send a passport number to an airline?",
      a: "Telling the traveller at the time of booking that details go to suppliers, including overseas, is the core of a sound approach. APP 8 and its exceptions govern the detail, and a recorded notice is your evidence.",
    },
    {
      q: "Are dietary requests health information?",
      a: "They can be. Information about a person's health is health information, and an allergy or a medical dietary need falls within that, so store it with care.",
    },
    {
      q: "How long should I keep passport scans?",
      a: "Only as long as you need them, which is often a short time after travel. APP 11 requires destruction or de-identification when information is no longer needed, unless a law requires you to keep it.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6EA and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Australian Cyber Security Centre", url: "https://www.cyber.gov.au/" },
    { label: "Scamwatch", url: "https://www.scamwatch.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
