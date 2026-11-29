import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "do-i-need-consent-to-collect-health-information",
  label: "Consent to collect health information",
  title: "Do I Need Consent to Collect Health Information?",
  metaDescription: "Usually yes. Health information is sensitive, so APP 3.3 asks for consent and necessity, with a narrow permitted health situation. What a form should say.",
  h1: "Do I need consent to collect health information from clients?",
  intro: [
    "Usually yes. Health information is a kind of sensitive information under the Privacy Act 1988, and Australian Privacy Principle 3.3 says an organisation must not collect sensitive information unless the person consents and the information is reasonably necessary for one or more of its functions or activities, or a listed exception applies. The most useful exception for a clinic or wellness business is the permitted health situation in section 16B, which has strict conditions of its own.",
    "The point many owners miss is how wide the category is. It is not limited to doctors. If your business provides a health service and holds health information, section 6D(4)(b) takes you out of the small business exemption, whatever your turnover. This page explains what counts, what valid consent looks like on a booking form and what to leave out.",
  ],
  sections: [
    {
      h2: "What counts as health information and a health service",
      body: [
        "Section 6FA defines health information as information or an opinion about a person's health, illness, disability or injury, their wishes about future health services, a health service provided to them, and other personal information collected to provide a health service. Genetic information that could predict health is included. Section 6FB defines a health service as an activity intended or claimed to assess, maintain or improve a person's health, to diagnose or treat illness, disability or injury, or to record health for those purposes. Physical and psychological health are both covered, and so are aged care, palliative care and disability care.",
        "The test turns on what the activity is intended or claimed to do, not on the profession. A massage therapist who records an injury, a personal trainer who takes a medical history, a counsellor, a naturopath and a weight-loss coach can all fall within it. Mentioning that a customer is unwell when they cancel an appointment can also create health information you now hold.",
      ],
    },
    {
      h2: "How APP 3.3 works",
      body: [
        "Two conditions apply to sensitive information. The collection must be reasonably necessary for your functions or activities, so collecting a full medical history for a haircut fails before consent is even asked. And the person must consent, which section 6 defines as express or implied consent. For health information, express and recorded consent is the safer practice, because you may have to show later what the person knew when they agreed.",
        "Consent must be informed, voluntary, current and specific enough to understand. A pre-ticked box, a clause buried in terms and conditions, or consent made a condition of an unrelated service is weak. APP 5 separately requires you to tell the person, at or before collection, who you are, why you collect the information, who you usually disclose it to, any law that requires the collection and how to access or correct it. A short notice at the top of the form does both jobs.",
      ],
    },
    {
      h2: "The permitted health situation",
      body: [
        "Section 16B(1) lets an organisation collect health information without consent if it is necessary to provide a health service to the individual and either another Australian law requires or authorises the collection, or the collection follows rules of competent health or medical bodies on professional confidentiality that bind the organisation. This suits registered practitioners bound by their board's codes. It is not a general licence for a business that merely sits near health, and you should not rely on it without being sure which rules bind you.",
        "Section 16B(1A) allows collecting family, social or medical history about another person where it is necessary to treat the patient and comes from the patient, such as a family history of heart disease. Section 16B(5) allows disclosure to a responsible person when the patient cannot consent and the treating carer is satisfied it is necessary for care or compassionate reasons, unless it goes against the patient's known wishes.",
      ],
    },
    {
      h2: "Using health information for marketing",
      body: [
        "Direct marketing built on health information needs the individual's consent: APP 7.4 allows use or disclosure of sensitive information for that purpose only if they have consented to it. A clinic that segments its newsletter by condition without asking has a problem even if the original collection was lawful. The Spam Act separately regulates the email itself, as we explain in [using customer emails for marketing](/questions/can-i-use-customer-emails-for-marketing).",
      ],
    },
    {
      h2: "Employees and state laws",
      body: [
        "Section 6D(4)(b) excludes health information held in an employee record from the exemption trigger, and section 7B(3) exempts an employer's acts directly related to a current or former employment relationship and an employee record, but that is not a reason to treat staff medical certificates casually. New South Wales, Victoria and the Australian Capital Territory also have their own health records statutes, so a provider in those places may face a second set of rules. Check them with your professional body.",
      ],
    },
  ],
  checklistHeading: "Health information form checklist",
  checklist: [
    "Decide whether you provide a health service under section 6FB, and whether your turnover or structure changes your exemption status.",
    "List every health question on your forms and delete any answer you do not need to deliver the service.",
    "Add a short collection notice covering who you are, why you collect, who you share with and how to access or correct.",
    "Ask for consent in plain words with an unticked box or a signed line, and keep the signed or dated record.",
    "Separate optional consents, such as marketing, photos or research, from the consent needed to treat.",
    "Store health records in a system with access limited to the staff who need them, and log who opens them.",
    "Check where the data is stored and whether any supplier sits overseas, then disclose that in your privacy policy.",
    "Set a retention period for clinical records based on your board, regulator and state law.",
    "Train reception and booking staff not to discuss or email health details to the wrong person.",
    "Prepare a breach plan, because health data is among the most sensitive categories in a notifiable breach assessment.",
  ],
  faqs: [
    {
      q: "Is verbal consent enough?",
      a: "The Act accepts express or implied consent, and verbal agreement can qualify. Write a note of it on the record at the time, because you carry the burden of showing it later.",
    },
    {
      q: "Can I rely on a client booking an appointment as consent?",
      a: "Booking an appointment can show consent to collect the information needed to provide the service, but it does not cover unrelated uses such as marketing or research. Make those separate choices.",
    },
    {
      q: "Does a gym or yoga studio need this?",
      a: "It depends on whether you provide a health service under section 6FB, such as assessing or recording health to improve it, and whether you hold health information. If you only take a name and a payment, probably not, but screening questions about injuries change that.",
    },
    {
      q: "What about information a patient gives about their family?",
      a: "Section 16B(1A) allows collecting a relevant family, social or medical history from the patient where it is necessary to provide the service. Keep it to what is needed.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6, 6D, 6FA, 6FB, 7B, 16B and Schedule 1 APPs 3, 5 and 7 (legislation.gov.au)", url: ACT },
    { label: "OAIC: APP guidelines, Chapter B key concepts (consent)", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-b-key-concepts" },
    { label: "OAIC: APP 5 notification of the collection of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-5-app-5-notification-of-the-collection-of-personal-information" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-act/for/physiotherapy-clinics", "/templates/collection-notice-template", "/questions/do-i-need-a-privacy-policy", "/questions/what-is-a-notifiable-data-breach", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
