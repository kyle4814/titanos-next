import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-pre-ticked-newsletter-sign-up-boxes",
  label: "Pre-ticked newsletter boxes",
  title: "Pre-Ticked Newsletter Boxes and the Spam Act",
  metaDescription: "Are pre-ticked newsletter boxes valid consent under the Spam Act 2003? Why default opt-in is weak evidence, and how to design a sign-up form that stands up.",
  h1: "Pre-ticked newsletter boxes: does default opt-in count as consent?",
  intro: [
    "Many sign-up forms arrive with the newsletter box already ticked. It lifts subscriber numbers, but it creates a problem you may not see until a complaint arrives: you carry the burden of showing the person knowingly agreed, and a box they never touched does not show that.",
    "This page explains how the Spam Act 2003 and ACMA's guidance treat default opt-in, and how to design a form that holds up. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What consent has to be",
      body: [
        "Section 16 allows commercial messages only with consent, and Schedule 2 defines consent as express, or inferred from conduct and the relationship. ACMA describes express consent as the person knowing and accepting that they will receive marketing from you. The word that matters is knowing.",
        "A person who leaves a pre-ticked box alone may not have noticed it. Silence or inaction is not a clear sign that they accepted.",
      ],
    },
    {
      h2: "What ACMA's guidance points to",
      body: [
        "ACMA's guidance for senders advises against relying on pre-ticked boxes and points towards a positive step by the person, such as ticking a box themselves. It also says you carry the burden of showing that consent existed.",
        "No guidance can tell you that a particular pre-ticked form will pass, so the cautious design is the one that gives you clear evidence on file.",
      ],
    },
    {
      h2: "Why default opt-in is weak evidence",
      body: [
        "If a recipient complains and you produce a log showing the box was pre-ticked, the regulator may ask how you know they read it. You cannot show that a person who never clicked had agreed. A box they ticked themselves, with a timestamp, answers the question directly.",
        "Pre-ticked defaults also muddy purpose. A person who signed up for a receipt did not necessarily want a weekly newsletter.",
      ],
    },
    {
      h2: "Designing a form that stands up",
      body: [
        "Use an unticked box next to a plain sentence that says what the person will receive and from whom. Keep it separate from other terms. Make the newsletter optional, so nobody loses a service by leaving it blank. Include your business name, so the sender is clear.",
        "Record the address, date and time, the page address and the wording shown. If you use a confirmation step after sign-up, treat it carefully: asking a person to confirm is a message in its own right, so it should be limited to confirming and carry no promotion.",
      ],
    },
    {
      h2: "Cleaning up an existing list",
      body: [
        "Check old forms. If you collected people through a pre-ticked box, identify them in your system. Where they have engaged with you in other ways, there may be a basis for inferred consent, but ACMA says this needs an existing relationship that makes marketing reasonable to expect. For the rest, ask again through a form, a phone call or a point of sale, and remove those who do not answer.",
        "A smaller list built on clear consent usually performs better than a large list built on defaults, because the people on it chose to be there. Fewer complaints and fewer bounces also protect your sending reputation with mailbox providers.",
      ],
    },
  ],
  checklistHeading: "Sign-up form audit",
  checklist: [
    "Find every form that collects an email address on your site and in store.",
    "Check whether any marketing box is ticked by default.",
    "Change defaults to unticked on every form.",
    "Write a plain sentence naming what people will receive and who sends it.",
    "Keep newsletter consent separate from terms and the purchase itself.",
    "Let people complete the form without ticking the box.",
    "Record the address, timestamp, page and wording for every sign-up.",
    "Tag old contacts who joined via a pre-ticked box in your list.",
    "Ask those contacts again by a method that is not a marketing email.",
    "Review your forms every year.",
  ],
  faqs: [
    { q: "Is a pre-ticked box illegal?", a: "The Act does not mention pre-ticked boxes by name. The difficulty is proving the person knowingly consented, and the burden of proof is on you." },
    { q: "Can I use a double opt-in?", a: "A confirmation step can strengthen your records. The confirmation message should only confirm the sign-up and carry no promotion." },
    { q: "What about boxes that say untick if you do not wish to receive offers?", a: "Those rely on the person doing nothing to agree, which is the same weakness as a pre-ticked box. A positive action by the person is safer." },
    { q: "Do I need to delete old contacts?", a: "Remove contacts you cannot defend, or ask them again properly. Keep those with a clear consent record or a genuine relationship." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act/express-vs-inferred-consent", "/spam-act/spam-act-and-competition-entries-and-prize-draws", "/questions/can-i-use-customer-emails-for-marketing", "/spam-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
