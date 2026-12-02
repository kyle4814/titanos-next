import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "express-vs-inferred-consent",
  label: "Express vs inferred consent",
  title: "Spam Act Consent: Express vs Inferred Explained",
  metaDescription: "Under the Spam Act 2003 you need consent before sending marketing email or SMS. What express and inferred consent mean, and the records ACMA expects.",
  h1: "Spam Act consent: when you have it and when you only think you do",
  intro: [
    "Under the Spam Act 2003 you must have the recipient's consent before you send a commercial electronic message, such as marketing email or SMS. Consent is either express, where the person knowingly agreed to receive messages from you, or inferred from an existing relationship and conduct. The burden is on you: the Australian Communications and Media Authority (ACMA) says it is up to you to prove you have consent.",
    "This page sets out what each kind of consent requires, where inferred consent runs out, and what to keep on file. It applies to messages sent to or from Australia, and the regulator is ACMA, not the Privacy Commissioner.",
  ],
  sections: [
    {
      h2: "The rule in section 16",
      body: [
        "Section 16 of the Act prohibits sending unsolicited commercial electronic messages. A message is unsolicited when the recipient has not consented. Sections 17 and 18 add two conditions even for messages you may send: the sender must be accurately identified, and the message must carry a functional unsubscribe facility. Consent does not excuse missing either.",
        "A commercial electronic message is broader than a newsletter. A message that offers, advertises or promotes goods or services, or directs the reader to a place where they can be bought, counts, including text messages and some social media messages sent to an address.",
      ],
    },
    {
      h2: "Express consent",
      body: [
        "ACMA describes express consent as the person knowing and accepting that they will receive marketing messages from you. It can be given by filling in a form, ticking a box on a website, over the phone or face to face. ACMA calls it best practice.",
        "Three details matter. A pre-ticked box is weak evidence that the person knowingly agreed, so leave the box unticked. You cannot send an email asking for consent, because that email is itself a marketing message. And you must keep a record of who consented, when and how, because you carry the burden of proof.",
      ],
    },
    {
      h2: "Inferred consent and where it ends",
      body: [
        "ACMA says you may infer consent where the recipient has knowingly and directly given you their address and it is reasonable to believe they would expect marketing from your business. In practice this means a provable, ongoing relationship such as a subscription, an account or a membership, with marketing that directly relates to it.",
        "ACMA's own example is a bank telling a savings customer about a better savings account, which is fine, compared with the bank selling that customer insurance, which is not covered. ACMA also says inferred consent does not cover messages sent after someone has just bought something from you. A single purchase is not an ongoing relationship.",
      ],
      table: {
        caption: "Common situations and how ACMA's guidance applies",
        head: ["Situation", "Consent position"],
        rows: [
          ["Customer ticked a marketing box on your checkout", "Express consent, keep the record"],
          ["Member of your gym gets an email about a new class", "Likely inferred, directly related to the membership"],
          ["Someone bought once and you add them to your newsletter", "Not covered by inferred consent on that basis alone"],
          ["You bought a list of business emails", "No consent unless each person gave it; you stay responsible"],
        ],
      },
    },
    {
      h2: "Lists, agents and exceptions",
      body: [
        "If an agency sends on your behalf, you must still have consent for each recipient, and the message must identify you as the authorising business. If you buy or rent a list you remain responsible for the consent behind every address, so ask the seller for proof and be ready to walk away without it.",
        "Designated commercial messages, such as those from government bodies, registered charities, political parties and educational institutions sending to their own students or members, are exempt from the consent and unsubscribe rules but not from identifying the sender. Check Schedule 1 of the Act before assuming you qualify.",
      ],
    },
    {
      h2: "Keeping proof",
      body: [
        "Store the consent record where you can find it in an enforcement enquiry: the person's address, the date, the source form or page and the wording they saw. If you migrate to a new email platform, migrate the records with the contacts. A list with no provenance is a list you may not be able to defend.",
      ],
    },
  ],
  checklistHeading: "Check your consent position in 30 minutes",
  checklist: [
    "List every place you collect an email address or mobile number, from checkout and booking forms to events and business cards.",
    "Make sure each form has a clear, unticked statement that the person agrees to receive marketing.",
    "Store the date, source and wording for each new subscriber.",
    "Separate customers who consented from contacts you have only inferred consent for.",
    "Stop marketing to contacts whose only link is a single past purchase or an enquiry.",
    "Remove any bought or scraped list from your sending tool.",
    "Confirm every marketing message names your business and gives contact details.",
    "Test that your unsubscribe link works without a login and honour requests within five working days.",
    "Ask any agency that sends for you to show consent records.",
    "Diarise a yearly review of the list and the forms.",
  ],
  faqs: [
    { q: "Do I need consent to email another business?", a: "Yes. The Spam Act does not exempt business to business marketing. A work address that is conspicuously published may support inferred consent if the message relates to the person's role and the page does not say no marketing, but the safest route is to ask first by a method that is not a marketing email." },
    { q: "Can I email a customer to ask whether they want marketing?", a: "No. ACMA says you cannot send an electronic message to ask for consent because that message is itself marketing. Ask in person, by phone, on a form or on a web page." },
    { q: "How long does consent last?", a: "The Act sets no fixed expiry, but consent from many years ago, from a relationship that has ended, becomes hard to defend. Refresh old lists by asking on a fresh form or through a service message that is not marketing." },
    { q: "Who enforces the Spam Act?", a: "ACMA enforces it. It can issue warnings, infringement notices and formal directions, and seek civil penalties through the Federal Court." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/questions/can-i-use-customer-emails-for-marketing", "/spam-act", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
