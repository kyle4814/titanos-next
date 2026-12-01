import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "unsubscribe-requirements-five-working-days",
  label: "Unsubscribe requirements",
  title: "Spam Act Unsubscribe Rules and the 5 Working Days",
  metaDescription: "What the unsubscribe facility in a marketing email or SMS must do under the Spam Act 2003: no login, no fee, 5 business days to act, and working for 30 days.",
  h1: "Spam Act unsubscribe rules: what the facility must do and how fast",
  intro: [
    "Every commercial email or text you send from or to Australia needs a working way to opt out. Section 18 of the Spam Act 2003 says the message must carry a clear and conspicuous unsubscribe statement, with an address that can receive the reply. The Australian Communications and Media Authority (ACMA) adds that you must honour the request within 5 working days, and the Act builds that deadline into the rules on consent.",
    "This page sets out each requirement, where the 5 day figure actually comes from, and the mistakes ACMA has penalised businesses for. It covers the unsubscribe mechanics only. Consent, sender details and SMS specifics have their own pages.",
  ],
  sections: [
    {
      h2: "What section 18 requires in the message",
      body: [
        "A commercial electronic message must include a statement that the recipient can use an electronic address set out in the message to unsubscribe, or a statement to similar effect. The statement must be presented in a clear and conspicuous manner, so a grey link in tiny type below a block of legal text is a weak position.",
        "The address must be reasonably likely to be capable of receiving the recipient's unsubscribe message, and a reasonable number of similar messages from other recipients, at all times for at least 30 days after you send. The address must also be legitimately obtained. In practice that means a campaign you stop paying for, or an inbox you close after a week, can put you in breach for the whole 30 days.",
        "Section 18 does not apply to designated commercial messages, such as certain messages from government bodies, registered charities, registered political parties and educational institutions to their own students, or messages that are no more than factual information. It also yields to the terms of a contract between you and the account holder. Read Schedule 1 before relying on one.",
      ],
    },
    {
      h2: "Where the 5 working days comes from",
      body: [
        "ACMA's guidance says a request must be honoured within 5 working days. The legal mechanism is in clause 6 of Schedule 2. When someone who had consented tells you they want no further commercial messages, their withdrawal of consent takes effect at the end of 5 business days from the day the message was sent. After that, any further marketing message to that address is unsolicited under section 16.",
        "A business day excludes Saturdays, Sundays and public holidays in the place the message was sent to. If your tool processes opt-outs weekly or monthly in a batch, you have a built-in breach window. ACMA also asks for requests to be actioned as quickly as practicable.",
        "The request counts however it arrives. A reply saying \"take me off your list\" is a message to similar effect, so route those to the same suppression list as the link click.",
      ],
    },
    {
      h2: "What the facility must not require",
      body: [
        "Regulation 7 of the Spam Regulations 2021 sets conditions on the address used to unsubscribe. Using it must not require the recipient to use a premium service, and it must not cost more than the usual cost of that kind of address. It must not require a fee to you or a related person.",
        "The same regulation says the recipient must not be required to give personal information other than the address the message was sent to, or to log in to an existing account or create a new one. A preference centre that asks for a password, or a form that asks for a name and postcode, fails that test.",
      ],
      table: {
        caption: "Common unsubscribe designs and how they measure against the rules",
        head: ["Design", "Position"],
        rows: [
          ["One click on a link that confirms the opt-out", "Meets the rules"],
          ["Reply to the email with unsubscribe in the subject line", "Meets the rules if the inbox is monitored for at least 30 days"],
          ["Link that opens a login page", "Fails regulation 7"],
          ["Form asking for name, phone number or reason", "Fails regulation 7 if it is required to proceed"],
          ["Reply STOP to an SMS sent from a number", "Meets the rules at standard message cost"],
          ["Link that only opts out of one newsletter", "Risky unless a clear opt out of everything is also offered"],
        ],
      },
    },
    {
      h2: "Mistakes ACMA has penalised",
      body: [
        "In June 2023 the Commonwealth Bank paid a record 3.55 million dollar penalty. ACMA found it sent more than 61 million marketing emails that required customers to log in to unsubscribe, and more than 5,000 to people who had already asked to opt out.",
        "In March 2026 Lululemon paid 702,900 dollars after more than 370,000 order and shipping emails carried sales material without an unsubscribe option. ACMA's point was that a message containing any promotional content is commercial whatever else it does, and that keeping service messages free of sales links is the simplest fix.",
        "ACMA also lists re-subscribe messages as a breach risk, because a message that tries to win back someone who withdrew consent is itself marketing.",
      ],
    },
    {
      h2: "Wording that works",
      body: [
        "ACMA's own examples are plain. For email: \"To stop receiving messages from us, simply reply to this email with 'unsubscribe' in the subject line\", or a button reading unsubscribe. For SMS: \"Reply STOP\" or \"Unsub:\" followed by a free-call number. Copy that tells the reader exactly what will happen is easier to defend than clever phrasing.",
      ],
    },
  ],
  checklistHeading: "Test your unsubscribe process this week",
  checklist: [
    "Send yourself one of each campaign and click the unsubscribe link on a phone.",
    "Confirm the link works without a login, a password or any form fields beyond the address.",
    "Check the unsubscribe statement is visible without scrolling through legal text.",
    "Time how long your tool takes to suppress an address and set the maximum at 5 business days.",
    "Route replies such as stop, remove me and unsubscribe from every inbox to the suppression list.",
    "Keep the unsubscribe inbox or link live for at least 30 days after every send.",
    "Offer a clear option to stop all marketing, not only one list.",
    "Remove sales links and offers from order, shipping and invoice emails, or add an unsubscribe to them.",
    "Check that automated welcome and win-back sequences honour suppression.",
    "Record each opt-out with its date and the date you actioned it.",
  ],
  faqs: [
    { q: "Is it 5 working days or 5 business days?", a: "They mean the same thing here. ACMA's guidance says 5 working days and the Act says 5 business days, excluding Saturdays, Sundays and public holidays in the place the message was sent to. Aim to action requests immediately, and treat 5 business days as the outer limit." },
    { q: "Do transactional emails need an unsubscribe link?", a: "Not if they are purely factual, such as a receipt that contains only the information needed. If a service email also carries promotions or links to sales pages, ACMA treats it as commercial and it needs an unsubscribe option." },
    { q: "Can I ask why someone is leaving?", a: "You can offer an optional question after the opt-out is complete. You cannot make an answer, a login or any personal information a condition of unsubscribing." },
    { q: "Does a person need to unsubscribe separately from each list?", a: "ACMA expects a straightforward option to stop all marketing. If you offer list by list choices, make it very clear what each option does and include a universal opt out as well." },
  ],
  sources: [
    { label: "Spam Act 2003, section 18 and Schedule 2 clause 6", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Spam Regulations 2021, regulation 7", url: "https://www.legislation.gov.au/F2021L00285/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, telemarketing and e-marketing common issues and mistakes", url: "https://www.acma.gov.au/telemarketing-and-e-marketing-common-issues-and-mistakes" },
    { label: "ACMA, Commonwealth Bank penalised $3.55 million for spam breaches", url: "https://www.acma.gov.au/articles/2023-06/commonwealth-bank-penalised-355-million-spam-breaches" },
    { label: "ACMA, Lululemon penalised $702K for spam breaches", url: "https://www.acma.gov.au/articles/2026-03/lululemon-penalised-702k-spam-breaches" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/sender-identification-requirements", "/spam-act/sms-marketing-and-the-spam-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
