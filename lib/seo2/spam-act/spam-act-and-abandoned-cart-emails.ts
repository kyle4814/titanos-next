import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-abandoned-cart-emails",
  label: "Spam Act and abandoned cart emails",
  title: "Spam Act and Abandoned Cart Emails",
  metaDescription: "Do abandoned cart reminders need consent under the Spam Act 2003? How online stores should think about checkout consent, content, sender details and opt-out.",
  h1: "Abandoned cart emails and the Spam Act: what online stores should check",
  intro: [
    "An abandoned cart email reminds a shopper about items they left behind. It is useful, and it is also a message sent because of something the shopper did a minute ago. Whether the Spam Act 2003 treats it as marketing depends on its purpose and on what you collected at checkout.",
    "We cannot point to an ACMA ruling that deals with abandoned cart emails by name, so this page applies the Act and ACMA's general guidance. That is the honest position. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Is a cart reminder a commercial message?",
      body: [
        "Under section 6, a message is commercial if one of its purposes is to offer, advertise or promote goods or services. A reminder that urges the shopper to complete a purchase, shows the products and offers a discount code is aimed at selling. Most store owners would struggle to argue it has no promotional purpose.",
        "A purely functional note, such as telling a customer that their saved basket will expire, sits nearer the line. The more selling it contains, the less likely it is to be treated as a service message.",
      ],
    },
    {
      h2: "Where consent comes from",
      body: [
        "Section 16 requires consent before you send a commercial message. ACMA describes express consent as the person knowingly agreeing to receive marketing from you. A checkout where the shopper types an address to buy something has not, on that fact alone, agreed to marketing reminders.",
        "Shoppers who abandon the cart often have not completed a purchase at all, so there is no customer relationship to rely on for inferred consent. The clean answer is a clear, unticked box near the email field that says the shopper agrees to receive cart reminders and offers.",
      ],
    },
    {
      h2: "Timing and capture",
      body: [
        "Some stores capture an address as soon as it is typed, before the shopper has finished the form. If the shopper never saw a consent statement, you have nothing to show for it. Place the consent statement next to the field, and record what the shopper saw and when.",
        "Keep the sequence short. One reminder within a day or so is easier to defend as a follow up than a drip of five messages across a fortnight.",
      ],
    },
    {
      h2: "Sender details and opt-out",
      body: [
        "Sections 17 and 18 apply to commercial reminders. Name the store, give a working contact address and include an unsubscribe facility that works. An unsubscribe from a cart reminder should also stop other marketing, or you should say clearly what it stops.",
        "Check how your platform handles requests. Honour them within five working days, as ACMA's guidance states, and make sure the reminder automation reads the same suppression list as your newsletter.",
      ],
    },
    {
      h2: "Privacy as well",
      body: [
        "Capturing an address before purchase also raises privacy questions about collection and notice. The OAIC explains when the Privacy Act applies to small business. Tell shoppers what you collect and why in a collection notice linked from the checkout.",
        "Keep the data you hold for reminders to a minimum, such as the address and the basket contents, and delete it once the reminder window has passed. Holding less personal information for a shorter time reduces the harm if something goes wrong, and it makes your answers simpler if a shopper asks what you hold about them.",
      ],
    },
  ],
  checklistHeading: "Cart reminder checks for an online store",
  checklist: [
    "Read your cart reminder and list every promotional element in it.",
    "Add an unticked consent box beside the email field at checkout.",
    "Write the consent statement so it names cart reminders and offers.",
    "Do not capture an address for reminders before the shopper has seen the statement.",
    "Store the time, page and wording for each consent.",
    "Limit the sequence to a short, defined number of messages.",
    "Include your business name, address and an unsubscribe link in each message.",
    "Connect the reminder tool to your master suppression list.",
    "Test the unsubscribe link from a real inbox.",
    "Link a collection notice from the checkout page.",
  ],
  faqs: [
    { q: "Can I send a reminder to someone who bought from me before?", a: "Inferred consent is possible only where there is an ongoing relationship and the message directly relates to it. ACMA says a single past purchase is usually not enough." },
    { q: "Does a transactional email cover cart reminders?", a: "Probably not once the reminder carries offers or encourages a sale. Our page on transactional and marketing messages explains the line." },
    { q: "Do I need an unsubscribe link on a reminder?", a: "Yes if it is a commercial message. Include one in any reminder that promotes products." },
    { q: "Does the platform I use take the responsibility?", a: "No. You remain the business that authorised the message, so check what the platform sends and keep your own records." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act/transactional-vs-marketing-messages", "/spam-act/express-vs-inferred-consent", "/spam-act/spam-act-and-pre-ticked-newsletter-sign-up-boxes", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
