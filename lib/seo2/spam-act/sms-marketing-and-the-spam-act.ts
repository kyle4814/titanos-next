import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "sms-marketing-and-the-spam-act",
  label: "SMS marketing",
  title: "SMS Marketing and the Spam Act: Sender IDs and STOP",
  metaDescription: "Marketing texts are covered by the Spam Act 2003. How consent, reply STOP, alphanumeric sender IDs and the SMS Sender ID Register work for Australian firms.",
  h1: "SMS marketing under the Spam Act: consent, sender IDs and how people opt out",
  intro: [
    "A marketing text message is a commercial electronic message, so the Spam Act 2003 applies to it exactly as it does to email. You need consent before you send, the message must say who you are, and it must give a working way to opt out. The rules are the same, but three practical details trip up text campaigns: the opt out when the message comes from a name instead of a number, the records that prove consent, and the new SMS Sender ID Register.",
    "This page deals with those SMS specifics. It does not cover voice calls, which fall under the Do Not Call Register Act 2006 and a separate telemarketing standard.",
  ],
  sections: [
    {
      h2: "Why a text is covered",
      body: [
        "The Act defines an electronic message as one sent using an internet carriage service or another listed carriage service to an address connected with an email, instant messaging or telephone account. A mobile number is the example the Act itself gives of an electronic address. A message is commercial where its content, presentation or the content behind its links shows that one of its purposes is to offer, advertise or promote goods or services.",
        "That purpose test is applied to the whole message. A booking reminder with a line promoting a new service is a commercial message. ACMA's consent statement says that where a message has more than one purpose and one of them is to sell, it must comply.",
      ],
    },
    {
      h2: "Consent records for text campaigns",
      body: [
        "You must hold consent before the first message and the burden of proving it is on you. ACMA says records should include the method by which consent was obtained, the terms that applied and the date and time. For texts, that usually means capturing the mobile number, the exact wording of the checkbox or script, the page or form it came from and a timestamp.",
        "Typing a number into a booking form is not agreement to marketing. ACMA's statement lists several practices that fall short: pre-checked boxes, bundled consent covering several purposes in one tick, and treating a one-off purchase or a receipt as consent. It also suggests double opt-in, where the person confirms by replying to a confirmation text.",
        "If a third party collects numbers for you, you cannot assume they hold the records. ACMA expects oversight so that records are kept and can be produced when it asks.",
      ],
    },
    {
      h2: "Opting out of a text",
      body: [
        "Section 18 and regulation 7 of the Spam Regulations 2021 apply to texts. The reply cannot require a premium service, cannot cost more than a normal message and cannot require a fee, a login or personal information. ACMA's example wording is \"Reply STOP\" or \"Unsub:\" followed by a free-call number.",
        "The facility must be capable of receiving opt outs for at least 30 days after each send, and a reply of stop takes effect for consent purposes after 5 business days. Better practice is to honour it at once and send one confirmation that the number has been removed, and keep it free of any promotion.",
      ],
    },
    {
      h2: "Alphanumeric sender IDs and the register",
      body: [
        "A sender ID is the short name that appears instead of a number, such as a shortened business name. ACMA warns that people generally cannot reply to a sender ID, so an instruction to reply STOP to one does not work and breaks the law. If you send from a name, put a link or a free-call number in the message instead, or send from a number that can receive replies.",
        "Separately, the ACMA SMS Sender ID Register has been open to businesses since 30 November 2025. Businesses register sender IDs through their telco, and from 1 July 2026 ACMA says telcos must over-stamp unregistered sender IDs with the word Unverified. A registered ID needs a clear and legitimate reason, such as matching your business name or trademark. Organisations with no ABN can register only through a certified telco.",
        "The register is an anti-scam measure. It does not replace the Spam Act and a registered ID does not give you consent.",
      ],
      table: {
        caption: "Opt-out wording by sender type",
        head: ["Sender", "Workable opt out", "Problem"],
        rows: [
          ["Mobile number or short code", "Reply STOP", "None if replies are monitored"],
          ["Alphanumeric sender ID", "Link to an opt-out page or a free-call number", "Reply STOP usually cannot be received"],
          ["Sender ID plus a reply number", "Reply STOP to the number given", "Number must be capable of receiving"],
        ],
      },
    },
    {
      h2: "Agencies, platforms and shared numbers",
      body: [
        "If an SMS platform sends for you, your business is still the authoriser and must be identified in the text. A message of 160 characters is short, so put the business name first and the opt out last. Outsourcing the sending does not outsource your liability.",
      ],
    },
  ],
  checklistHeading: "Before you send the next campaign",
  checklist: [
    "Export the consent record for every number, with source, wording and timestamp.",
    "Remove numbers collected only through bookings, receipts or one-off purchases.",
    "Name your business at the start of the message.",
    "Add an opt out that works for your sender type.",
    "Do not tell people to reply STOP if you send from a sender ID.",
    "Check that opt outs are suppressed within 5 business days, or immediately.",
    "Ask your telco whether your sender ID is registered on the SMS Sender ID Register.",
    "Keep service texts free of promotions, or treat them as marketing.",
    "Ask any agency that collects numbers for you to supply its consent records.",
  ],
  faqs: [
    { q: "Do I need consent to text another business?", a: "Yes. ACMA's statement is clear that for e-marketing consent must be obtained before messages are sent, including to businesses. See the page on business to business email for how published work numbers and addresses are treated." },
    { q: "Is a message from a sender ID covered by the Spam Act?", a: "Yes. The sender ID is only a display name. The message is still a commercial electronic message if one purpose is to promote goods or services, and the same consent, identification and opt out rules apply." },
    { q: "Does registering my sender ID make my marketing legal?", a: "No. The register verifies that you are entitled to use the name and helps stop scam messages being sent in your name. The Spam Act duties on consent and opt out are unaffected." },
    { q: "Can I text a customer about their order?", a: "A purely factual order update is not commercial. If the same text also promotes an offer or links to a sales page, ACMA treats it as commercial and it needs consent and an opt out." },
  ],
  sources: [
    { label: "Spam Act 2003, sections 5, 6, 16, 17 and 18", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Spam Regulations 2021, regulation 7", url: "https://www.legislation.gov.au/F2021L00285/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, consent statement of expectations for telemarketing and e-marketing", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
    { label: "ACMA, telemarketing and e-marketing common issues and mistakes", url: "https://www.acma.gov.au/telemarketing-and-e-marketing-common-issues-and-mistakes" },
    { label: "ACMA, registering sender IDs", url: "https://www.acma.gov.au/registering-sender-ids" },
    { label: "ACMA, SMS Sender ID Register rules for telcos", url: "https://www.acma.gov.au/sms-sender-id-register-rules-telcos" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/unsubscribe-requirements-five-working-days", "/spam-act/business-to-business-email-and-the-spam-act", "/book"],
  updated: "2026-12-01",
};

export default entry;
