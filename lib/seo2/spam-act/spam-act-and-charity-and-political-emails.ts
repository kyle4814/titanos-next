import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-charity-and-political-emails",
  label: "Charity and political emails",
  title: "Spam Act: Charity, Political and Designated Emails",
  metaDescription: "Schedule 1 of the Spam Act 2003 exempts designated commercial electronic messages. Who qualifies, what they must still do and where charities get caught out.",
  h1: "Charity and political emails: the designated message exemptions in Schedule 1",
  intro: [
    "Some senders get a partial exemption. Schedule 1 of the Spam Act 2003 lists designated commercial electronic messages, which are not subject to the consent rule or the unsubscribe rule. They include factual messages, and messages authorised by a government body, a registered political party or a registered charity, or by an educational institution writing to its students, where the message relates to goods or services the body supplies. They must still identify the sender accurately.",
    "The exemption is narrower than many organisations assume. This page explains who qualifies, what the exemption leaves in place, and where an unregistered group, or a message that promotes someone else's goods or services, falls outside it. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What Schedule 1 does",
      body: [
        "Section 16 prohibits unsolicited commercial electronic messages. Schedule 1 identifies messages that are treated as designated, and for those the consent requirement in section 16 and the unsubscribe requirement in section 18 do not apply. The sender identification requirement in section 17 still applies, so a charity must name itself and give accurate contact details.",
        "The Schedule is specific. It describes the sender and the content together, and a message must meet both. ACMA's guidance for businesses points readers to the Schedule instead of paraphrasing it, so check the current text on the Federal Register of Legislation before relying on it.",
      ],
    },
    {
      h2: "The categories",
      body: [
        "Clause 3 of Schedule 1 covers messages authorised by a government body, a registered political party or a registered charity. The message must relate to goods or services, and the body must be the supplier or prospective supplier of them. Registered charity means an entity registered with the Australian Charities and Not-for-profits Commission. Religious organisations are not listed as a separate category. Clause 4 covers an educational institution writing to current or former students, or members of their households, about goods or services the institution supplies.",
        "Clause 2 separately covers messages that consist only of factual information, with the sender's name, logo and contact details, where the message would not be commercial without those details. Those rules are technical, so test your message against the wording.",
      ],
      table: {
        caption: "Designated message categories and what still applies",
        head: ["Sender", "Consent rule", "Sender identification"],
        rows: [
          ["Government body, message about goods or services it supplies", "Not required", "Required"],
          ["Registered political party, message about goods or services it supplies", "Not required", "Required"],
          ["Registered charity, message about goods or services it supplies", "Not required", "Required"],
          ["Educational institution, message to students or their households about its services", "Not required", "Required"],
          ["Unregistered charity, club or political group", "Ordinary consent rules apply", "Required"],
        ],
      },
    },
    {
      h2: "Where organisations get caught out",
      body: [
        "A registered charity that emails supporters about goods or services it supplies, such as its programs, events or its own merchandise, is within the designated category. A message that promotes a for profit sponsor's offer or a commercial partner's product is not, because the charity is not the supplier of those goods or services. A pure donation appeal needs a closer look at whether it relates to goods or services at all, so read clause 3 against the message.",
        "Registration also matters. An organisation that describes itself as a charity but is not registered as one, or a political group that is not a registered party, does not qualify. Sports clubs and community groups are not automatically exempt, so they follow the ordinary rules unless they fit a category.",
      ],
    },
    {
      h2: "Good practice even where exempt",
      body: [
        "An exemption from the unsubscribe rule does not stop people being annoyed, and a complaint can still reach ACMA about sender details. Most organisations include an opt out anyway and honour requests, because it protects supporter trust and keeps the list clean.",
        "Privacy law is separate. The Privacy Act and the Australian Privacy Principles can apply to a charity that falls within them, including rules about direct marketing, so an exemption under the Spam Act is not an exemption from privacy obligations.",
      ],
    },
    {
      h2: "Fundraising and third party senders",
      body: [
        "A fundraising agency that sends for a charity acts on its behalf. The message should name the charity as the authorising body, and the charity remains responsible for what is sent in its name. A message that promotes the agency's own commercial services is not designated.",
      ],
    },
  ],
  checklistHeading: "Check whether your messages are designated",
  checklist: [
    "Identify your organisation type and confirm any charity or party registration.",
    "Read Schedule 1 on the Federal Register of Legislation against each message type.",
    "Separate messages about your own goods and services from sponsor and partner promotions.",
    "Apply the ordinary consent rules to any message that does not fit the Schedule.",
    "Name your organisation and give accurate contact details in every message.",
    "Offer an opt out and honour requests promptly.",
    "Keep a suppression list across all systems.",
    "Name the charity as the authorising body in messages an agency sends.",
    "Review privacy obligations separately from the Spam Act.",
  ],
  faqs: [
    { q: "Are all charities exempt from the Spam Act?", a: "No. The exemption covers messages from registered charities, registered political parties, government bodies and educational institutions about goods or services they supply. Other commercial messages follow the ordinary rules." },
    { q: "Do political emails need an unsubscribe link?", a: "Designated political messages are not subject to the unsubscribe rule, but they must identify the sender. Many parties include an opt out as good practice." },
    { q: "Does a school fall under Schedule 1?", a: "An educational institution is covered for messages to students and their households about its services, under the conditions in the Schedule." },
    { q: "Does the exemption cover the Privacy Act?", a: "No. Privacy law applies separately where it covers your organisation." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, privacy for organisations", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/sender-identification-requirements", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
