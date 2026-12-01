import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-customer-review-request-emails",
  label: "Spam Act and review request emails",
  title: "Spam Act and Customer Review Request Emails",
  metaDescription: "Is an email asking for a review after a sale marketing under the Spam Act 2003? How to judge your review request, when consent applies and what to include.",
  h1: "Review request emails after a sale: marketing or service message?",
  intro: [
    "Asking a customer for a review is one of the most common emails a small business sends. Under the Spam Act 2003 the question is whether that email is a commercial electronic message. If it is, you need consent, a clear sender and a working unsubscribe link. If it is not, the Act's rules mostly fall away.",
    "There is no blanket answer, because the test looks at the purpose and content of each message. This page explains the test in plain language. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The test in section 6",
      body: [
        "Section 6 of the Act says a message is commercial if one of its purposes is to offer, advertise or promote goods or services, or to promote the supplier. A message with several purposes can still count, even when promotion is not the main one.",
        "A bare request to rate a recent purchase that contains no offer and no promotion is more likely to be seen as a service message. The more selling you add, the more it looks like marketing.",
      ],
    },
    {
      h2: "What pushes a review request into marketing",
      body: [
        "Several features change the picture. A discount on the next purchase for leaving a review, a banner for a new product range, a link to your shop and a line about a seasonal sale are all promotion. ACMA's guidance on mixed messages makes the same point for other kinds of email: promotional content can turn a service message into a commercial one.",
        "A review request sent months after the sale, or repeated several times, can also read as a general contact attempt rather than a follow up on the transaction.",
      ],
    },
    {
      h2: "If the message is commercial",
      body: [
        "Then section 16 applies, and the customer must have consented. ACMA says inferred consent does not usually stretch to a one-off buyer. If your checkout has an unticked box that the customer ticked to receive marketing, you have express consent. If it does not, think carefully before adding review prompts that promote anything.",
        "Sections 17 and 18 apply too, so name your business with contact details and include an unsubscribe link that works.",
      ],
    },
    {
      h2: "A safer review request",
      body: [
        "Keep the message short, tied to a specific order, and focused on the review. Name the product or service, say when it was supplied, and link only to the review page. Leave out offers and cross-selling. Send it once, and one reminder at most, soon after the sale.",
        "Even when you believe the message is not commercial, including your business name and a way to stop further requests is good practice, and it costs you nothing.",
      ],
    },
    {
      h2: "Third-party review platforms",
      body: [
        "If a platform sends the request for you, you remain the business that authorised it. Check what content the platform adds, such as promotion for its own services, and check how it handles opt-outs. Ask whether it keeps a record of who it has sent to and when.",
        "Reviews also touch other laws, such as consumer protection rules on fake or incentivised reviews, which are outside this page. Check the sources of the regulators concerned.",
        "Keep a simple record of which customers received a request and on which date, so you can answer a question about any one of them and stop the sequence once a customer replies or opts out.",
      ],
    },
  ],
  checklistHeading: "Review request emails, step by step",
  checklist: [
    "Decide whether your review email has any promotional purpose at all.",
    "Remove offers, banners and cross-selling from the review request.",
    "Link the request to a specific order and send it soon after supply.",
    "Name your business and give a working contact address.",
    "Add an unsubscribe or opt-out line even if you think the message is not commercial.",
    "Check who ticked a marketing box before including promotion.",
    "Limit the sequence to one request and at most one reminder.",
    "Review what any third-party platform adds to your email.",
    "Honour any request to stop within five working days.",
    "Keep a dated copy of the template and the send logs.",
  ],
  faqs: [
    { q: "Is a review request always marketing?", a: "No. The test is the purpose and content of the message. A plain request about a recent order with no promotion is less likely to be commercial." },
    { q: "Can I offer a discount for a review?", a: "A discount is a promotion, which makes the message commercial, so you would need consent and the Act's other requirements. Consumer law also has rules on incentivised reviews." },
    { q: "Do I need an unsubscribe link in a review request?", a: "If the message is commercial, yes. If you are unsure, include one, because it protects you either way." },
    { q: "What if a customer replies angrily?", a: "Stop sending to them and add them to your suppression list. Do not argue, and keep a record of the exchange." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act/transactional-vs-marketing-messages", "/spam-act/express-vs-inferred-consent", "/questions/can-i-use-customer-emails-for-marketing", "/spam-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
