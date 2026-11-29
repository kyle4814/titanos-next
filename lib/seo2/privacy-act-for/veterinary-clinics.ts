import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "veterinary-clinics",
  label: "Veterinary clinics",
  title: "Privacy Act for Veterinary Clinics in Australia",
  metaDescription: "Animal records are not personal information, but your clients' details are. See when a vet clinic is covered by the Privacy Act and what the boards expect.",
  h1: "The Privacy Act for veterinary clinics",
  intro: [
    "A veterinary clinic is a different case from a human health practice. A patient record about a dog or a horse is not personal information, and treating animals is not a health service to an individual under section 6FB of the Privacy Act 1988. The owner's name, address, phone, payment details and call history are personal information, and whether the Act covers them turns on your turnover and your business structure.",
    "Many clinics assume they are exempt because they are small. That assumption fails more often than expected, because of corporate groups, referral arrangements and data sharing. This page sets out the tests, the records involved, the confidentiality duty set by veterinary boards and the steps worth taking.",
  ],
  sections: [
    {
      h2: "The exemption tests that decide it",
      body: [
        "Section 6D treats a business with annual turnover of AU$3 million or less in the previous financial year as small. A small business operator is outside the Act unless an exception applies. Section 6D(9) says a body corporate is not a small business operator if it is related to a body corporate that carries on a business that is not small. A clinic owned by a larger veterinary group, or by a company that also runs other businesses, can be covered by that rule even with modest takings of its own.",
        "Other exceptions are easy to trigger by accident. Disclosing personal information about another person for a benefit, service or advantage is one, and so is providing a benefit to collect personal information from someone else. Handing owner lists to a pet food or insurance partner in return for a fee, or a commission for each customer, is the sort of arrangement to review. A clinic may also be a contracted service provider for a Commonwealth contract, for example when working under a government program. Disclosure with the individual's consent, or because the law requires it, does not trigger the exception.",
      ],
    },
    {
      h2: "What a clinic holds that is personal information",
      body: [
        "Think of the owner file, not the patient file. It can reveal more about a person than the owner expects.",
      ],
      bullets: [
        "Name, address, mobile, email, payment card or direct debit details and account history.",
        "Identity records for microchip registration and ownership transfer, and signed consent and euthanasia forms.",
        "Communications: reminder messages, call recordings, online booking data and images from reception CCTV.",
        "Payment plan and debt collection information, and details of a client who has been aggressive or has a welfare concern flagged against them.",
        "Staff and locum records, including registration numbers, tax file numbers and bank details.",
      ],
    },
    {
      h2: "The confidentiality duty from your board",
      body: [
        "Veterinary boards regulate registered veterinarians in each state and territory, and their codes of conduct address confidentiality directly. The Veterinary Surgeons Board of Queensland's code, for example, asks vets to maintain the confidentiality of information about a client or the client's animal, unless the client gives permission to share or where animal welfare, continuity of care or the public interest may be compromised, or the law requires it, with the Biosecurity Act 2014 given as an example. It also asks vets to keep accurate records including client consent, and to provide records to another vet or referral service with the consent of the person responsible for the animal.",
        "Other boards write their own codes, so check the one that registers your vets. The practical point is that this duty applies to every registered vet, whether or not the Privacy Act applies to the clinic.",
      ],
    },
    {
      h2: "Marketing, reminders and the Spam Act",
      body: [
        "Whether a message is commercial depends on its content. A plain vaccination due-date notice differs from a promotion for a dental special or a pet food range, which is clearly marketing. The Spam Act 2003 applies to every business regardless of size. Section 16 bars unsolicited commercial electronic messages, section 17 requires accurate sender information and section 18 requires a functional unsubscribe facility. Where the Privacy Act applies to you, APP 7 adds limits on using personal information for direct marketing.",
      ],
    },
    {
      h2: "Breaches and the statutory tort",
      body: [
        "If the Privacy Act applies to you, an eligible data breach under Part IIIC must be assessed within 30 days and notified when serious harm is likely. Owner data alone rarely reaches that threshold, but a leak of address, payment and phone details together, or details that expose a person's whereabouts, can. The tort in Schedule 2 applies to anyone and covers serious, intentional or reckless misuse of information, such as passing on an ex-partner's new address.",
      ],
    },
  ],
  checklistHeading: "Veterinary clinic privacy checklist",
  checklist: [
    "Write down your turnover, your owners and any related companies, and decide whether the Privacy Act applies, getting advice if the answer is unclear.",
    "Review every arrangement where owner details go to a third party and note whether you receive any benefit for it.",
    "Publish a short privacy notice online and at reception that says what you collect and why, even if you are not strictly bound.",
    "Give each staff member a personal login to practice software, and log out of reception computers when unattended.",
    "Restrict who can export client lists, and switch off bulk export for casual and locum staff.",
    "Use a separate marketing consent field in your system, and honour unsubscribe requests the day you receive them.",
    "Keep ownership transfer and microchip forms in a secure folder, and check identity before changing registered details.",
    "Confirm the cloud provider's storage location and backup arrangements for your practice management system.",
    "Write a one-page plan for a lost device or a mistaken email that names who decides and who contacts clients.",
    "Brief locums and new nurses on your board's confidentiality code during their first shift.",
  ],
  faqs: [
    {
      q: "Is an animal's medical record covered by the Privacy Act?",
      a: "No, an animal is not an individual, so the record is not personal information. Details about the owner inside it are. Your board's confidentiality duty applies to the whole record in any case.",
    },
    {
      q: "My clinic turns over AU$1.5 million. Am I exempt?",
      a: "Possibly, but check section 6D(9) if a related company is above AU$3 million, and check whether you disclose owner details for a benefit. Any one of those can remove the exemption.",
    },
    {
      q: "Can I give a vet at another clinic a patient's history?",
      a: "Veterinary board codes generally support this with the consent of the person responsible for the animal. Record the consent and keep the transfer to what the new vet needs.",
    },
    {
      q: "Do I need consent to send vaccination reminders?",
      a: "Whether a reminder counts as a commercial message depends on its content. Keep reminders to the facts, send promotions separately, and give any marketing message consent and an unsubscribe link.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, 13G, Part IIIC and Schedule 2 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Spam Act 2003, sections 16 to 18 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Veterinary Surgeons Board of Queensland: Code of Professional Conduct", url: "https://publications.qld.gov.au/dataset/3283f51a-8f14-4857-97a1-4d02a53c83a7/resource/25c24f65-1349-47fc-a0ab-81b1de995273/download/veterinary-surgeons-board-qld-code-conduct.pdf" },
    { label: "Veterinary Surgeons Board of Queensland", url: "https://www.vsb.qld.gov.au/" },
    { label: "OAIC: Privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/privacy-act/for/gyms-and-fitness-studios", "/privacy-law", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
