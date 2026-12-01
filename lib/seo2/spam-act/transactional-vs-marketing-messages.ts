import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "transactional-vs-marketing-messages",
  label: "Transactional vs marketing messages",
  title: "Transactional vs Marketing Messages Under the Spam Act",
  metaDescription: "When an invoice, receipt or service email counts as marketing under the Spam Act 2003, how mixed messages are treated, and how to keep the two streams apart.",
  h1: "Service email or marketing email? Where the Spam Act draws the line",
  intro: [
    "A message is a marketing message under the Spam Act 2003 if one of its purposes is to promote goods, services or a supplier, even when most of it is a bill or a receipt. A purely factual service message is exempt from the consent and unsubscribe rules, but a banner advertisement or a promotional link inside it can turn the whole message into a commercial one.",
    "This page walks through the statutory test, the narrow factual exemption, and the mistakes the Australian Communications and Media Authority (ACMA) has called out, so you can decide how invoices, receipts, booking confirmations and shipping emails should be built.",
  ],
  sections: [
    {
      h2: "The test is purpose, judged on the whole message",
      body: [
        "Section 6 defines a commercial electronic message by asking whether, having regard to three things, one of its purposes is to offer, advertise or promote goods, services, land, or a supplier of them. The three things are the content, the way it is presented, and the content that can be found through links, phone numbers or contact details in the message.",
        "The words 'one of the purposes' do the work. A message does not need to be mainly promotional. ACMA says that if an electronic message contains any promotional or sales content it is commercial, regardless of whether the main content is factual, and that a link to commercial content makes the entire message commercial.",
      ],
    },
    {
      h2: "The factual information exemption",
      body: [
        "Schedule 1, item 2 exempts a message from the consent rule and the unsubscribe rule if it consists of no more than factual information, with or without directly related comment, plus a short list of allowed extras. The extras are your name, logo and contact details, the author's details, and the sender information the Act already requires. A second condition says the message must not have been commercial if those extras were removed.",
        "Even an exempt message must still identify who authorised it. The exemption is narrow by design. It covers an appointment time, a delivery status or an amount owing. It does not cover a sentence suggesting the customer might also like something else.",
      ],
    },
    {
      h2: "Where service messages go wrong",
      body: [
        "ACMA's quarterly reports list the examples it sees most often. Each of the following is likely to be commercial:",
      ],
      bullets: [
        "A bill or invoice carrying a banner advertisement, or a link that goes straight to an advert, including an app promotion.",
        "A shipping confirmation that also advertises other products, which ACMA says sometimes wrongly claims to be a service message and has no unsubscribe option.",
        "A follow-up email to an existing customer that promotes additional products or services.",
        "A message sent to meet another legal duty, such as an account confirmation, that includes promotional material.",
        "Automated welcome journeys, which ACMA says are not exempt because they often contain commercial content.",
      ],
    },
    {
      h2: "Receipts, invoices and the marketing list",
      body: [
        "Collecting an email address to send a receipt is not consent to market. ACMA says that adding someone to a list because they gave their address for a paperless receipt does not meet the consent requirements, because a single purchase is not a provable, ongoing relationship. The same reasoning appears in ACMA's statement of expectations, which says not to infer consent from a one-off purchase, including where the address was collected to send a receipt or tax invoice.",
        "The practical answer is two separate permissions. The receipt goes out because the customer bought something. The newsletter goes out only if the customer ticked a clear, unticked box that says so.",
      ],
      table: {
        caption: "How common messages are likely to be treated",
        head: ["Message", "Likely status", "What to do"],
        rows: [
          ["Invoice with amount, due date and payment link", "Factual, exempt from consent and unsubscribe", "Keep it plain; the payment link should go to a payment page only"],
          ["Invoice with a banner for a new service", "Commercial", "Remove the banner or get consent and add an unsubscribe"],
          ["Order confirmation with 'you might also like'", "Commercial", "Send recommendations in a separate marketing email"],
          ["Appointment reminder with a discount code", "Commercial", "Send the reminder alone"],
          ["Logo and business name in the footer", "Generally not commercial", "Check that the logo link goes to a neutral page"],
        ],
      },
    },
    {
      h2: "Building two streams",
      body: [
        "ACMA's advice is simple: keep service and factual messages separate from messages that have, or link to, promotional content. Most email tools let you set up a transactional stream with its own templates and sending domain, and a marketing stream that carries consent checks and an unsubscribe footer.",
        "Mixed messages are not forbidden. They simply have to meet the full rules, which means consent for the recipient, accurate sender details and a working unsubscribe. If a customer unsubscribes from marketing, the factual messages can still reach them, which is a good reason to keep the streams apart.",
        "A related trap is the message that asks permission. ACMA says you cannot send an electronic message to ask for consent, because that message is itself a marketing message.",
      ],
    },
  ],
  checklistHeading: "Audit your service messages in one afternoon",
  checklist: [
    "List every automated email and SMS your systems send, from invoices to reminders and password resets.",
    "Mark each one factual or commercial, using the purpose test and not its main subject.",
    "Strip banners, cross-sells and promotional links out of every factual message.",
    "Check where each link goes, including links hidden behind the logo.",
    "Move any promotion to a separate marketing template with an unsubscribe footer.",
    "Confirm that every marketing recipient has a consent record.",
    "Stop adding customers to marketing lists when they give an address for a receipt.",
    "Review welcome sequences for sales content and consent.",
    "Ask software vendors what their default templates add to receipts and confirmations.",
    "Repeat the audit when you change your email or accounting software.",
  ],
  faqs: [
    { q: "Is an invoice with a logo a marketing message?", a: "Not generally. ACMA says logos or branding in an otherwise factual message would not generally be considered commercial, but you should check that a link attached to the logo does not lead to sales material." },
    { q: "Do I need an unsubscribe link on a receipt?", a: "Not if the message is purely factual under Schedule 1, item 2. If it also promotes anything, it is commercial and needs consent, sender details and a working unsubscribe." },
    { q: "Can a customer unsubscribe from receipts?", a: "The unsubscribe rule covers commercial messages, so an exempt factual message such as a tax invoice is outside it. Offering a preference page that separates the two is still sensible." },
    { q: "What if my software adds ads I did not write?", a: "You authorised the sending, so you carry the responsibility. Check the template settings, remove the promotional blocks or choose a plan that lets you disable them." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, action on scams, spam and telemarketing, April to June 2024", url: "https://www.acma.gov.au/publications/2024-08/report/action-scams-spam-and-telemarketing-april-june-2024" },
    { label: "ACMA, action on scams, spam and telemarketing, October to December 2024", url: "https://www.acma.gov.au/publications/2025-02/report/action-scams-spam-and-telemarketing-october-december-2024" },
    { label: "ACMA, action on scams, spam and telemarketing, July to September 2023", url: "https://www.acma.gov.au/publications/2023-12/report/action-scams-spam-and-telemarketing-july-september-2023" },
    { label: "ACMA, telemarketing and e-marketing common issues and mistakes", url: "https://www.acma.gov.au/telemarketing-and-e-marketing-common-issues-and-mistakes" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/spam-act-penalties-and-acma-enforcement", "/questions/can-i-use-customer-emails-for-marketing", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
