import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "business-cards-and-trade-show-leads",
  label: "Business cards and trade show leads",
  title: "Business Cards and Trade Show Leads Under the Spam Act",
  metaDescription: "Can you add someone to your email list after a business card or a badge scan? What the Spam Act 2003 and ACMA say about consent from event leads.",
  h1: "Business cards and trade show leads: what you can email after the event",
  intro: [
    "Receiving a business card does not by itself give you a safe right to add the person to a marketing list. The Spam Act 2003 accepts express consent, or consent reasonably inferred from conduct and business relationships, and the Australian Communications and Media Authority (ACMA) says inferred consent is not as reliable as express consent and that it is up to you to prove it.",
    "Events are where businesses collect the most contact details with the least paperwork. This page sets out how the statute and ACMA's guidance apply to cards, badge scans, sign-up sheets and prize draws, and what a follow-up process looks like when you want to keep the leads and keep a defensible record.",
  ],
  sections: [
    {
      h2: "What the Act asks of you",
      body: [
        "Section 16 forbids sending a commercial electronic message without consent, and Schedule 2 defines consent as express consent, or consent that can reasonably be inferred from the conduct and the business and other relationships of the person. Neither the Act nor the ACMA pages we reviewed gives a special rule for business cards, so the general tests apply.",
        "ACMA describes inferred consent as arising where the recipient has knowingly and directly given their address and it is reasonable to believe they would expect marketing from your business. A conversation about a quote followed by a card is closer to that test than a card dropped in a fishbowl for a prize draw.",
      ],
    },
    {
      h2: "Published addresses and the B2B exception",
      body: [
        "Schedule 2 item 4 says that consent may not be inferred from the mere fact that an address has been published. An exception applies where the address is conspicuously published, it is reasonable to assume the person agreed to the publication, there is no statement that they do not want unsolicited commercial messages, and the message is relevant to the person's work-related role.",
        "ACMA's statement of expectations goes further and says not to send messages based solely on the fact that the address has been published, because there are multiple other conditions. A card handed to you is a direct gift of the address rather than publication, but it tells you little about what the person expects to receive. Treat the exception as narrow and test every campaign against it.",
      ],
    },
    {
      h2: "Common event situations",
      body: [
        "The table below applies the general tests. It is our reading and not a ruling from ACMA, so keep records that would let you explain the position to a regulator.",
      ],
      table: {
        caption: "Event leads and consent",
        head: ["Situation", "Position", "Safer step"],
        rows: [
          ["Prospect asks for a quote and hands you a card", "Likely able to reply to that request; marketing beyond it is not clear", "Reply to the request only and ask about newsletters on the form"],
          ["Card dropped in a prize draw bowl", "Weak; the entry was for a draw", "Add an unticked marketing box to the entry form"],
          ["Badge scan by lead retrieval app", "Depends on the terms the person saw and who the organiser said would receive data", "Check the organiser's consent wording before relying on it"],
          ["Someone signs your event sheet that says 'send me news'", "Express consent, if the wording is clear", "Record date, event and wording"],
          ["You collect a stack of cards and email them all next week", "Not safe as a blanket step", "Segment and send only where there is a record"],
        ],
      },
    },
    {
      h2: "Badge scans and organiser lists",
      body: [
        "When an organiser shares an attendee list with exhibitors, the question is what the attendee agreed to when they registered. ACMA expects consent terms to say what the consent is for, who will use it, how long it will be used and how it can be withdrawn, and says that consent given for one purpose should not be bundled with others.",
        "If the registration terms do not clearly name exhibitors as senders of marketing, you cannot assume the consent reaches you. ACMA also says you remain responsible for consent on any list you buy or use, and that you should have oversight of the records kept by third parties.",
      ],
    },
    {
      h2: "A follow-up process that holds up",
      body: [
        "Ask for consent in person or on a form at the event, because an email asking for consent is itself a marketing message. A QR code on the stand that opens a sign-up form with an unticked box works well and creates a dated record.",
        "After the event, answer specific requests from people who asked, such as sending the brochure or a quote. Keep the marketing list for the people who ticked the box. For phone follow-up, see the Do Not Call Register page, since a personal mobile number on a card may be registered.",
        "ACMA's statement says consent to receive telemarketing that is more than three months old becomes stale unless the person agreed to a longer period in clear terms. The Act sets no equivalent period for email, but the same logic suggests refreshing leads you have not used for a year.",
      ],
    },
  ],
  checklistHeading: "Before your next trade show",
  checklist: [
    "Add a sign-up form or QR code with an unticked marketing box and clear wording.",
    "Tell staff to note on each card what the person asked for, the date and the event.",
    "Agree what a card alone allows you to do, and write it down.",
    "Separate cards from people who asked for something from cards in a prize draw.",
    "Read the organiser's registration terms before using any attendee or scan list.",
    "Do not email a request for consent; ask in person or through the form.",
    "Load into your marketing tool only the contacts with a consent record.",
    "Put your business name, contact details and an unsubscribe link in every marketing email.",
    "Check personal mobile numbers against the Do Not Call Register before phoning.",
    "Diarise a review of unused leads after three months.",
  ],
  faqs: [
    { q: "Is handing over a business card an invitation to market?", a: "It can support a reply about what was discussed, but it does not by itself settle that the person expects marketing. The Act's test is consent reasonably inferred from conduct and relationships, and you carry the burden of showing it." },
    { q: "Can I email people whose work address is on their company website?", a: "Only in the narrow case set out in Schedule 2 item 4: conspicuous publication, no statement against unsolicited messages, and a message relevant to the person's role. ACMA says publication alone is not consent." },
    { q: "What about a prize draw entry?", a: "An entry form for a draw is consent to be told about the draw. If you want marketing, add a separate unticked box. ACMA warns against bundled consent, where one request covers several purposes." },
    { q: "Does the Spam Act cover B2B marketing?", a: "Yes. ACMA's statement of expectations says that for e-marketing consent must be obtained before messages are sent, including to businesses." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, consumer consent expectations for businesses", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
    { label: "ACMA, Do Not Call Register", url: "https://www.acma.gov.au/do-not-call-register" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/do-not-call-register-for-small-business", "/questions/can-i-use-customer-emails-for-marketing", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
