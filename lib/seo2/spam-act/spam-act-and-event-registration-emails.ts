import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-event-registration-emails",
  label: "Event registration emails",
  title: "Spam Act and Webinar or Event Registration Emails",
  metaDescription: "Registrants give you an email address to attend. What you may send next under the Spam Act 2003, and when a follow up becomes marketing that needs consent.",
  h1: "Emailing webinar and event registrants: what the Spam Act allows",
  intro: [
    "Someone who registers for your event gives you their address so you can run the event. That supports emails about the event itself, such as confirmation, reminders and joining details. It does not automatically support marketing for your other products. Under the Spam Act 2003 a follow up that promotes goods or services is a commercial electronic message, and you need consent for it.",
    "This page covers the line between event administration and marketing, how to collect consent on the registration form, and what to do with attendee and no show lists. It is general information, not legal advice. The Australian Communications and Media Authority (ACMA) enforces the Act.",
  ],
  sections: [
    {
      h2: "Event messages versus marketing",
      body: [
        "Section 6 of the Act defines a commercial electronic message by its purpose. A reminder that the webinar starts at ten, with the link to join, is about an event the person signed up to. It carries no sales purpose, so it is generally not a commercial message. An email the next morning offering a paid package is promotional.",
        "Mixed messages are where trouble starts. If a post event email thanks attendees and then pitches your service, ACMA looks at whether promotion is one of the message's purposes. If it is, the consent and unsubscribe rules apply to the whole message.",
      ],
    },
    {
      h2: "What registration does and does not give you",
      body: [
        "Registering shows the person knowingly gave you their address for a purpose. ACMA says consent is express when a person knowingly agrees to receive messages from you, and it can be inferred from a relationship where marketing is reasonably expected. A single registration for a free session is thin evidence of an ongoing relationship.",
        "The safer path is express consent on the form: a clear, unticked option stating the person would like to hear about your services. Keep the registration separate from the opt in so people can attend without agreeing to marketing.",
      ],
      table: {
        caption: "Event emails and consent",
        head: ["Message", "Position"],
        rows: [
          ["Registration confirmation and joining link", "Event administration, not marketing"],
          ["Reminder one hour before", "Event administration"],
          ["Thank you with a recording link, no offer", "Probably not commercial"],
          ["Follow up offering a paid service", "Commercial, needs consent"],
          ["Invitation to your next event", "Commercial if it promotes, needs consent"],
        ],
      },
    },
    {
      h2: "Attendees, no shows and partner events",
      body: [
        "Attending gives you more of a relationship than registering, but the reasoning is the same: consent to marketing needs to be knowing or reasonably inferred. A no show has even less. Treat them as people who gave you an address for one purpose.",
        "Joint events add a second question. If a sponsor asks for the attendee list, the sponsor needs its own consent from each person. Passing a list to a partner without the person's agreement to that sharing leaves both businesses exposed, and the sharing page in this family explains the position in detail.",
      ],
    },
    {
      h2: "Your platform and your forms",
      body: [
        "Webinar and ticketing platforms often add every registrant to a marketing list by default. Check the settings. A tool that subscribes people automatically has not collected consent on your behalf, and you remain responsible for what it sends in your name.",
        "Put the consent wording next to the field it relates to, name your business, and say what you will send. Record the date, the form version and the wording the person saw at the time.",
      ],
    },
    {
      h2: "Sender details and unsubscribe",
      body: [
        "Every commercial follow up must identify your business accurately and include a working unsubscribe facility, actioned within five working days. An opt out from marketing should not stop event administration emails for an event the person still plans to attend, so treat them as two separate streams in your tool.",
      ],
    },
  ],
  checklistHeading: "Set up your event emails properly",
  checklist: [
    "List every email you send around an event and mark each as administration or marketing.",
    "Add a separate, unticked marketing opt in to the registration form.",
    "Switch off any platform default that adds registrants to a marketing list.",
    "Keep the pitch out of reminder and joining emails.",
    "Record the date, form version and consent wording for each registrant.",
    "Treat attendees and no shows as separate segments when you follow up.",
    "Do not pass attendee lists to sponsors without agreement from each person.",
    "Include your business name, contact details and unsubscribe in marketing emails.",
    "Keep event administration and marketing as two streams so an opt out is handled correctly.",
  ],
  faqs: [
    { q: "Can I send a recording link to everyone who registered?", a: "A recording link with no promotion is generally an event message the person expects. Adding an offer turns it into a commercial message that needs consent." },
    { q: "Is ticking a registration box enough?", a: "An unticked, clearly worded option that the person ticks themselves is good evidence of express consent. A pre-ticked box is weak." },
    { q: "Can sponsors email my attendees?", a: "Only with consent that covers the sponsor. Each sender needs its own consent for the people it messages." },
    { q: "Do reminders need an unsubscribe link?", a: "A reminder with no commercial purpose is generally not a commercial electronic message. Many senders still include a preferences link as good practice." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, Spam Act overview", url: "https://www.acma.gov.au/spam" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/transactional-vs-marketing-messages", "/spam-act/business-cards-and-trade-show-leads", "/book"],
  updated: "2026-12-01",
};

export default entry;
