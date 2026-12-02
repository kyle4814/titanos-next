import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-linkedin-or-social-direct-messages",
  label: "LinkedIn and social direct messages",
  title: "Spam Act and LinkedIn or Social Direct Messages",
  metaDescription: "Do LinkedIn and social media direct messages count as electronic messages under the Spam Act? What the definition covers and how to message people lawfully.",
  h1: "Do LinkedIn and social media direct messages fall under the Spam Act?",
  intro: [
    "Often yes. The Spam Act 2003 is not limited to email. It covers electronic messages sent to an email account, an instant messaging account, a phone account or a similar account, so a direct message that lands in someone's inbox on a social platform can be a commercial electronic message if it offers, advertises or promotes goods or services. When it is, you need consent, a clear sender and an unsubscribe facility.",
    "This page explains how to judge a given message, where the platform's own rules fit in, and a practical way to approach people without creating a compliance problem. It is general information, not legal advice, and the regulator is the Australian Communications and Media Authority (ACMA).",
  ],
  sections: [
    {
      h2: "What the definition covers",
      body: [
        "The Act defines an electronic message by how it is sent and where it arrives, not by the brand of the service. Section 5 deals with electronic messages and section 6 with commercial electronic messages. A message that has a commercial purpose and goes to an account of the kinds listed in the Act can qualify, and ACMA's guidance says the rules apply to email, SMS, MMS and instant messaging.",
        "That means a private direct message promoting your services to a named person is within scope. A public post, a comment under your own post or an advertisement shown by the platform is a different matter, because it is not addressed to a particular person's account.",
      ],
    },
    {
      h2: "Messages that are probably in scope and probably not",
      body: [
        "Look at who the message goes to and why. A cold direct message that pitches a service to someone who has never dealt with you is the clearest case of an unsolicited commercial electronic message. A reply to a question the person asked you is not unsolicited, and a message that only continues an existing conversation they began is usually fine.",
      ],
      table: {
        caption: "Social direct messages and the Spam Act",
        head: ["Message", "Likely position"],
        rows: [
          ["Cold direct message pitching your services", "Commercial, needs consent"],
          ["Reply to an enquiry the person sent you", "Responding to their request"],
          ["Connection request note with no offer", "Probably not commercial"],
          ["Connection request note promoting a package", "Commercial, needs consent"],
          ["Public comment or post on your own page", "Not addressed to an account"],
        ],
      },
    },
    {
      h2: "Getting consent on a platform",
      body: [
        "Express consent means the person knowingly agreed to receive marketing messages from you. Accepting a connection request does not by itself amount to that, because the person agreed to connect, not to be sold to. Inferred consent can arise from an existing relationship, such as a customer who has dealt with you directly, where marketing is directly related to that relationship.",
        "A work profile that openly shows a business contact point can support inferred consent in the way a published work email can, provided the message is relevant to the person's role and nothing on the profile refuses unsolicited approaches. Schedule 2 of the Act sets out these inference rules.",
      ],
    },
    {
      h2: "Sender details and unsubscribe still apply",
      body: [
        "If a social direct message is commercial and consented to, section 17 requires accurate sender information and section 18 requires a functional unsubscribe facility. The unsubscribe has to work in a way the recipient can use, for example by replying with a plain word such as stop, and you must honour it within five working days.",
        "Platform tools such as a block or a mute are not your unsubscribe facility. Keep your own record of who has opted out so a later campaign from the same team does not message them again.",
      ],
    },
    {
      h2: "Platform rules are a separate layer",
      body: [
        "Each platform sets its own terms on automated messaging, bulk invitations and scraping. A breach can cost you an account without any regulator being involved, and the Act's rules apply on top. Passing one set of rules does not mean you have passed the other.",
        "Automated tools that send messages for you do not shift responsibility. The person who sends or causes the message to be sent is the one the Act addresses, which includes the business that instructs the tool.",
      ],
    },
  ],
  checklistHeading: "A safer way to approach people on social platforms",
  checklist: [
    "Decide whether each message promotes something. If it does, treat it as commercial.",
    "Check you have express consent or a relationship that supports inferred consent.",
    "Keep connection request notes free of offers unless consent exists.",
    "Put your business name and a way to contact you in the message.",
    "Add a plain opt out line and act on any reply within five working days.",
    "Record who you messaged, when, and the basis for consent.",
    "Do not use bulk or automated tools that break the platform's terms.",
    "Keep a suppression list outside the platform and check it before each campaign.",
    "Send people who ask for more to a page or form where they can opt in properly.",
  ],
  faqs: [
    { q: "Does accepting my connection request give consent?", a: "Not for marketing on its own. It shows the person agreed to connect. Consent to marketing needs to be knowing, or inferred from a relationship and the nature of the profile and message." },
    { q: "Are direct messages on Instagram or Facebook covered?", a: "The same test applies: a commercial message addressed to a person's messaging account can be within the Act, whichever platform carries it." },
    { q: "Do I need an unsubscribe in a short direct message?", a: "Yes, if the message is commercial. A short, clear opt out line such as a reply word is enough if it works." },
    { q: "Who enforces this?", a: "ACMA enforces the Spam Act. It can issue warnings and infringement notices and take court action for civil penalties." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, Spam Act overview", url: "https://www.acma.gov.au/spam" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/sender-identification-requirements", "/spam-act/unsubscribe-requirements-five-working-days", "/book"],
  updated: "2026-12-01",
};

export default entry;
