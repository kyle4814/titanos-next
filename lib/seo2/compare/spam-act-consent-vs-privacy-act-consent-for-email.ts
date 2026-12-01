import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-consent-vs-privacy-act-consent-for-email",
  label: "Spam Act or Privacy Act consent for email",
  title: "Spam Act vs Privacy Act Consent for Email Marketing",
  metaDescription: "The Spam Act sets consent rules for sending commercial email and the Privacy Act for how you use the personal information behind it. See which applies to what.",
  h1: "Spam Act consent or Privacy Act consent: which applies to your email?",
  intro: [
    "Both can apply to the same email. The Spam Act 2003 governs whether you may send a commercial electronic message to an address at all. The Privacy Act 1988 governs what you do with the personal information behind that address, including collecting it and using it for direct marketing. Meeting one does not satisfy the other, so a marketing list needs to clear both.",
    "This page sets the two side by side and explains the rule behind each difference. General information, not legal advice. Take advice on your own circumstances.",
  ],
  sections: [
    {
      h2: "Two different questions",
      body: [
        "The Spam Act asks: may this message be sent to this address? Under section 16, a commercial electronic message with an Australian link must not be sent unless the recipient consented. Section 17 requires accurate sender information and section 18 requires a functional unsubscribe facility. Consent can be express, or inferred from an existing relationship or conduct, and the Act's Schedule 2 sets out what counts.",
        "The Privacy Act asks: may you use this person's personal information for direct marketing, and have you been open about it? Australian Privacy Principle 7 deals with direct marketing, and APP 5 with telling people what you collect and why. APP 7 applies to organisations covered by the Act, which leaves out many small businesses unless an exception applies.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Read each row as a separate test, because a message can pass one and fail the other."],
      table: {
        caption: "Spam Act and Privacy Act obligations for marketing email compared",
        head: ["Question", "Spam Act 2003", "Privacy Act 1988"],
        rows: [
          ["What it regulates", "Sending commercial electronic messages.", "Collecting, using and disclosing personal information."],
          ["Who it covers", "Any sender of a commercial message with an Australian link, including small businesses.", "APP entities, which generally excludes small businesses under the AU$3 million turnover line unless an exception applies."],
          ["Consent concept", "Express or inferred consent to receive the message.", "Consent is one basis for using information for marketing, alongside reasonable expectation and the opt-out rules in APP 7."],
          ["Opt-out", "Unsubscribe facility in every message, honoured within five working days.", "An easy way to request no more direct marketing."],
          ["Regulator", "ACMA.", "OAIC."],
          ["What it does not cover", "How you store the list or who you share it with.", "Whether the message is commercial or whether the sender identified itself."],
        ],
      },
    },
    {
      h2: "How they combine in practice",
      body: [
        "Take a shop that collects an email address at the till. The Spam Act question is whether the customer consented to marketing, which an unticked box and a clear sign at the counter can support. The Privacy Act question, if the shop is covered, is whether the customer was told at collection how the address would be used. A contact obtained from a business card can be fine under the Spam Act when the circumstances show inferred consent, yet still need a privacy notice.",
        "A purchased list is a problem under both. Consent for one party's marketing is not consent for yours, and the Spam Act restricts address harvesting and the use of harvested lists. See [purchased lists](/spam-act/purchased-lists-and-address-harvesting) and the page on [the Spam Act and Privacy Act together](/spam-act/spam-act-vs-privacy-act-direct-marketing).",
      ],
    },
    {
      h2: "Pick by business type",
      body: ["Apply the Spam Act in every case, then ask whether the Privacy Act also applies to you."],
      bullets: [
        "A sole trader below the small business threshold: the Spam Act applies fully. The Privacy Act may not, but a privacy notice is still sound practice and may become required if an exception applies.",
        "A business holding health information, or one trading in personal information: assume the Privacy Act applies, whatever your turnover.",
        "A business over AU$3 million turnover: both apply, so build one consent record that satisfies both.",
        "A business emailing other businesses: the Spam Act still applies to commercial messages sent to work addresses. See [business-to-business email](/spam-act/business-to-business-email-and-the-spam-act).",
        "A business using an email platform overseas: both laws can still apply if the message has an Australian link or you are covered by the Act.",
      ],
    },
  ],
  checklistHeading: "One consent process that satisfies both",
  checklist: [
    "Decide where each address came from and write the source next to it.",
    "Collect consent for marketing with a clear, unticked choice and plain wording.",
    "Tell people at collection what you will use their address for and where your privacy policy is.",
    "Identify your business accurately in every message.",
    "Put a working unsubscribe link in every message and honour it within five working days.",
    "Record the date and the way consent was given.",
    "Do not use bought lists or harvested addresses.",
    "Review the list and the wording each year, and when you change tools.",
  ],
  faqs: [
    {
      q: "If I have Spam Act consent, am I covered by the Privacy Act?",
      a: "Not automatically. Spam Act consent covers sending. The Privacy Act, where it applies, also governs collection, notice and use of the information.",
    },
    {
      q: "Does a small business need to follow both?",
      a: "The Spam Act applies to small businesses. The Privacy Act generally exempts those under AU$3 million turnover, with exceptions. Check where you stand with our [small business exemption page](/compare/small-business-exemption-vs-app-entity).",
    },
    {
      q: "Are transactional emails covered?",
      a: "Purely transactional messages are treated differently from marketing messages under the Spam Act. See [transactional or marketing](/spam-act/transactional-vs-marketing-messages).",
    },
    {
      q: "Who do I complain to, or who enforces these?",
      a: "ACMA handles Spam Act matters and the OAIC handles privacy complaints.",
    },
  ],
  sources: [
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Privacy Act 1988 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ACMA: Avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/spam-act/spam-act-vs-privacy-act-direct-marketing", "/spam-act/express-vs-inferred-consent", "/compare/small-business-exemption-vs-app-entity", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
