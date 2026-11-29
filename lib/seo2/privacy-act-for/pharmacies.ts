import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "pharmacies",
  label: "Pharmacies",
  title: "Privacy Act for Pharmacies in Australia",
  metaDescription: "Dispensing is named as a health service in the Privacy Act. See how scripts, e-prescriptions, loyalty marketing, vaccines and delivery are affected.",
  h1: "The Privacy Act for pharmacies",
  intro: [
    "Yes, a community pharmacy is covered by the Privacy Act 1988 whatever its turnover, and the Act says so almost by name. Section 6FB(2) states that dispensing a drug or medicinal preparation on prescription by a pharmacist is a health service, so a pharmacy that dispenses and holds health information falls outside the small business exemption.",
    "A pharmacy is also an unusual privacy case because it mixes clinical records with a retail business. This page covers prescriptions and e-prescription tokens, loyalty and marketing, immunisation reporting, My Health Record, delivery and carers, and what to do about each.",
  ],
  sections: [
    {
      h2: "Dispensing makes you a health service provider",
      body: [
        "Section 6D(4)(b) removes a business from the small business exemption if it provides a health service to another individual and holds health information, other than in an employee record. Because section 6FB(2) names dispensing, there is no argument to have about whether the counter counts. Dispensing records, medication histories, clinical interventions, consultation notes and vaccination records are all health information under section 6FA.",
        "Pharmacists are also registered practitioners. The Pharmacy Board is one of the boards that adopts the shared Code of conduct, which asks for security of records, no access to a record without a professional reason and a consent-based approach to disclosure.",
      ],
    },
    {
      h2: "E-prescriptions, tokens and repeats",
      body: [
        "In an electronic prescription, the prescriber sends the patient a token by SMS or email, with a separate token for each medicine. The pharmacist scans it to unlock the prescription, and for repeats the pharmacy sends the patient a new token. If the pharmacy offers home delivery, the patient can forward a token to the pharmacy. The Australian Digital Health Agency tells patients to delete a token once the medicine is received.",
        "Each step is a privacy risk for you. A token sent to the wrong mobile number lets someone else collect a medicine, a shared inbox lets every staff member see the lot, and old paper scripts pile up in drawers. APP 11.1 requires reasonable steps against misuse, interference, loss and unauthorised access, and APP 11.2 requires destruction or de-identification of information you no longer need unless a law requires you to keep it. Retention periods for pharmacy records vary by state and territory, so check yours before you shred.",
      ],
    },
    {
      h2: "Loyalty programs, marketing and the Spam Act",
      body: [
        "APP 6 does not apply to direct marketing. APP 7 governs it instead, and the starting position in APP 7.1 is that an organisation must not use or disclose personal information for direct marketing. The exceptions in APP 7.2 and 7.3 are for personal information other than sensitive information, and each requires a simple way to opt out. For sensitive information, APP 7.4 requires the individual's consent.",
        "Health information is sensitive, so a loyalty database that links purchases to prescriptions or health conditions should not be used for promotions without that consent. APP 7.7(a) requires you to give effect to an opt-out request within a reasonable period, and a breach of that rule can lead to an infringement notice under section 13K. Electronic messages also fall under the Spam Act 2003, which APP 7.8 leaves to apply, so consent and a working unsubscribe link matter in both regimes.",
      ],
    },
    {
      h2: "Vaccinations and the Australian Immunisation Register",
      body: [
        "If your pharmacists vaccinate, section 10A of the Australian Immunisation Register Act 2015 requires a recognised vaccination provider to report relevant vaccinations of the kinds, in the circumstances and within the period prescribed by the rules, with a civil penalty of 30 penalty units. That reporting is required by law, so it fits APP 6.2(b), but it should still be explained in your collection notice. The Act's carve-out applies where the provider reasonably believes reporting would pose a risk to someone's health or safety.",
      ],
    },
    {
      h2: "My Health Record, shared systems and banner groups",
      body: [
        "A pharmacy registered with My Health Record must meet the My Health Records Act as well as the Privacy Act. Section 75 requires a registered healthcare provider organisation to notify the System Operator and the Information Commissioner as soon as practicable after it becomes aware of an unauthorised collection, use or disclosure involving a My Health Record or an event that may compromise the system. Section 78A requires prescribed organisations to share specified information, subject to exceptions.",
        "Pharmacy groups, franchises and banner arrangements often share dispensing software, loyalty data and a central help desk. APP 6.6 says that a body corporate collecting information from a related body corporate treats the primary purpose as the one for which the related body collected it, so group-wide sharing is not automatically allowed. If a cloud dispensing system stores data outside Australia, APP 8.1 applies, and section 16C treats an overseas provider's breach as yours.",
      ],
    },
    {
      h2: "Delivery, carers and aged care",
      body: [
        "Pharmacies supply many people through a carer, a family member or a care facility. Section 16B(5) allows disclosure of health information to a responsible person only in narrow circumstances: the individual is physically or legally incapable of consent, the pharmacist providing the service is satisfied it is necessary for appropriate care or is made for compassionate reasons, the disclosure does not go against the person's known wishes and is limited to what is reasonable. Outside those conditions, record the person's consent to share with a named carer, and check identity before handing over or delivering a medicine.",
      ],
    },
  ],
  checklistHeading: "Pharmacy privacy checklist",
  checklist: [
    "Confirm who the APP entity is for each pharmacy, and who answers privacy questions for the group.",
    "Publish a privacy policy that covers dispensing, vaccination, loyalty data and where each system stores information.",
    "Verify mobile numbers and email addresses before sending tokens, and use individual inboxes rather than a shared one where possible.",
    "Give each team member a named login to dispensing software, with access matched to their role and logging switched on.",
    "Separate loyalty data from clinical data, and get consent before using health-linked data for promotions.",
    "Add an opt-out to every marketing message and test that unsubscribing works within days.",
    "Record carer and delivery authorities in the patient file, and check identity at handover.",
    "Write a retention and destruction schedule for scripts, dispensing records and vaccination records that follows your state's rules.",
    "Check each vendor's storage location, including cloud dispensing, delivery apps and reminder services.",
    "Rehearse a breach, including the My Health Record notification step if you are registered.",
  ],
  faqs: [
    {
      q: "My pharmacy turns over less than AU$3 million. Is it exempt from the Privacy Act?",
      a: "No. Dispensing on prescription is a health service under section 6FB(2), and providing a health service while holding health information removes a business from the small business exemption.",
    },
    {
      q: "Can I send promotional texts to customers who have loyalty cards?",
      a: "Only with care. APP 7 and the Spam Act both apply, you need a working opt-out, and for health-linked information you need consent. Do not use dispensing history to target promotions without it.",
    },
    {
      q: "Can I hand a patient's medicines to a family member?",
      a: "Often yes when the patient has agreed, and you should record that agreement. Without it, the narrow responsible person rule in section 16B(5) applies only where the patient cannot consent. Check identity either way.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FA, 6FB, 13K, 16B and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "My Health Records Act 2012, sections 75 and 78A (legislation.gov.au)", url: "https://www.legislation.gov.au/C2012A00063/latest/text" },
    { label: "Australian Immunisation Register Act 2015, section 10A (legislation.gov.au)", url: "https://www.legislation.gov.au/C2015A00138/latest/text" },
    { label: "Australian Digital Health Agency: Electronic prescriptions", url: "https://www.digitalhealth.gov.au/initiatives-and-programs/electronic-prescriptions" },
    { label: "Ahpra: Shared Code of conduct", url: "https://www.ahpra.gov.au/Resources/Code-of-conduct/Shared-Code-of-conduct" },
    { label: "Pharmacy Board of Australia: Codes, guidelines and policies", url: "https://www.pharmacyboard.gov.au/Codes-Guidelines.aspx" },
  ],
  related: ["/privacy-act/for/general-practices", "/privacy-act/for/dental-practices", "/privacy-law", "/products/breach-response-runbook", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
