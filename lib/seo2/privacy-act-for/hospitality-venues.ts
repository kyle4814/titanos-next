import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "hospitality-venues",
  label: "Hospitality venues",
  title: "Privacy Act for Cafes, Restaurants, Pubs and Venues",
  metaDescription: "Booking lists, allergy notes, ID scanners and venue cameras mix personal and sensitive data. What the Privacy Act asks of cafes, restaurants, pubs and bars.",
  h1: "The Privacy Act for hospitality venues",
  intro: [
    "A cafe or restaurant with turnover of AU$3 million or less is usually outside the Australian Privacy Principles, but a busy pub, a group of venues or a hotel often is not. Even where the principles do not apply, the Spam Act, the statutory privacy tort and your liquor licence conditions do.",
    "Hospitality collects more sensitive detail than owners expect: an allergy note on a booking is information about someone's health, and an ID scanner at the door holds a copy of a government document. This page covers who is caught, what a venue holds, the rules for scanners and cameras, and a checklist for opening night.",
  ],
  sections: [
    {
      h2: "Who is caught",
      body: [
        "Section 6D defines a small business as one with annual turnover of AU$3,000,000 or less in the previous financial year. A single cafe, a small bar or a food van typically fits. A pub with gaming and accommodation, a restaurant group or a venue operated by a company related to a larger business under section 6D(9) often does not, and then the thirteen principles apply in full.",
        "The exemption is also lost where an operator discloses personal information to someone else for a benefit, service or advantage, or provides a benefit to collect it from someone else, unless the person consented or the law required or authorised it (section 6D(4)(c), (d), (7) and (8)). A venue that sells its mailing list to a promoter or swaps guest details with a ticketing partner should check that its consent wording covers it.",
      ],
    },
    {
      h2: "What a venue holds",
      body: [
        "Think of a single night, then a year of nights.",
      ],
      bullets: [
        "Booking names, phone numbers, email addresses, party sizes, special occasion notes and card holds.",
        "Dietary and allergy notes, which describe a person's health and so can be sensitive information once you are an APP entity.",
        "Scanned or photocopied driver licences and passports from door staff, and guest registration details at hotels and bed and breakfasts.",
        "CCTV footage of patrons and staff, incident registers, refusal of service records and banned patron lists.",
        "Loyalty, tab and gift voucher records, plus Wi-Fi sign-ups and social media competition entries.",
        "Staff records, including responsible service of alcohol certificates, visa and right to work checks, rosters and tax file numbers.",
      ],
    },
    {
      h2: "ID scanners, cameras and patron lists",
      body: [
        "Some licences, venue precincts or local liquor accords require patron ID scanning, and conditions differ between states. Check the conditions on your own licence with your state liquor regulator rather than relying on another venue's practice. Where scanning is required, APP 5 notice, APP 11 security and APP 11.2 deletion still shape how you run it. Where scanning is optional, APP 3.2 asks whether collecting the data is reasonably necessary, and APP 9.1 stops an organisation adopting a government related identifier, such as a licence number, as its own patron identifier.",
        "Sensitive information needs consent under APP 3.3. Biometric information used for automated identification, and biometric templates, count as sensitive information under section 6, so a venue that uses face matching at the door should seek specific advice first.",
        "Cameras on bars and entrances are common and useful for safety. Keep audio switched off, because state surveillance laws on recording conversations differ and are strict, avoid toilets and change rooms, display signs and delete footage after a fixed period. A banned patron list shared between venues is a disclosure of personal information, so confirm that a liquor accord or law authorises it before you share.",
      ],
    },
    {
      h2: "Bookings, marketing and online reviews",
      body: [
        "Online booking platforms, point of sale systems and delivery apps often store data overseas, and APP 8.1 requires reasonable steps to ensure an overseas recipient does not breach the principles. List your providers and read their terms.",
        "The Spam Act 2003 applies to every venue that sends commercial email or SMS. Sections 16, 17 and 18 need consent, clear sender details and a working unsubscribe, and a diner who booked a table has not agreed to weekly promotions. Replying to a public review by naming the booking, the guests or the reason for a refusal can misuse information about them, so respond about the service and offer to talk privately.",
      ],
    },
    {
      h2: "If a breach happens",
      body: [
        "Hospitality incidents are practical: a stolen tablet with the booking system logged in, a phishing email that takes over the venue's mailbox, a guest list posted by mistake. Where you are an APP entity, section 26WH requires a reasonable and expeditious assessment, and all reasonable steps to complete it within 30 days. If the breach is an eligible one, section 26WK requires a statement to the OAIC and section 26WL requires notice to the people affected. Schedule 2 of the Privacy Act lets an individual sue anyone, big or small, for a serious invasion of privacy that was intentional or reckless.",
      ],
    },
  ],
  checklistHeading: "Hospitality venue privacy checklist",
  checklist: [
    "Check turnover, ownership and related companies against section 6D, and decide whether you are an APP entity.",
    "Read the privacy and data conditions on your liquor licence, and ask your state liquor regulator if ID scanning is required.",
    "Keep allergy and dietary notes on the booking only for the visit, and delete them when the booking closes.",
    "Collect patron ID only where the law or licence requires it, protect the scanner login and delete scan data on the required schedule.",
    "Put a camera notice at each entrance, switch off audio recording and set a footage retention period.",
    "Give every staff member their own login for the booking system and point of sale, and remove access when they leave.",
    "Turn on multi-factor authentication for email, booking, supplier and social accounts, and lock the back-office computer.",
    "Make marketing opt in, use a clear unsubscribe, and keep a record of when each guest agreed.",
    "Agree what staff may say in a review reply, and never name a guest or booking publicly.",
    "Write a breach plan with a named lead, a 30-day assessment log and a contact for the OAIC.",
  ],
  faqs: [
    {
      q: "Is a dietary note on a booking sensitive information?",
      a: "An allergy or medical condition is information about health. For an APP entity, APP 3.3 expects consent to collect sensitive information, and a customer who volunteers a note for their meal has given it for that purpose. Use it only for that purpose.",
    },
    {
      q: "Must we scan IDs at the door?",
      a: "It depends on your licence and location. Ask your state liquor regulator, because conditions differ, and do not scan beyond what the law or licence requires.",
    },
    {
      q: "Can we record audio on our cameras?",
      a: "Usually avoid it. Recording private conversations can break state surveillance laws, and cameras do the safety job without sound.",
    },
    {
      q: "A guest left a bad review. Can we reply with their booking details?",
      a: "Avoid it. Using booking details publicly can misuse information about the guest and may fall within Schedule 2 of the Privacy Act. Reply about the service and invite contact by phone.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6, 6D, 26WH, 26WK, 26WL, Schedules 1 and 2 (legislation.gov.au)", url: ACT },
    { label: "Spam Act 2003, sections 16 to 18 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "Australian Cyber Security Centre: report a cybercrime or incident", url: "https://www.cyber.gov.au/report-and-recover/report" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/guides/email-security-small-business-australia", "/products/breach-response-runbook", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
