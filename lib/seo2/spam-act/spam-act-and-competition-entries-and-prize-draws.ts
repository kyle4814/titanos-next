import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-competition-entries-and-prize-draws",
  label: "Spam Act, competitions and prize draws",
  title: "Spam Act, Competition Entries and Prize Draws",
  metaDescription: "Can you market to people who enter your competition? Bundled consent, entry forms and prize draw lists explained under the Spam Act 2003 and ACMA guidance.",
  h1: "Competition entries and prize draws: can you market to entrants?",
  intro: [
    "Competitions are a cheap way to collect addresses, and many small businesses assume that anyone who enters has agreed to be marketed to. Under the Spam Act 2003 that assumption is risky. Entering a draw is agreeing to be in the draw, and consent to marketing has to be something the person knowingly gave.",
    "This page covers how entry forms should be built, why bundled consent is a problem, and what to do with a list you already have. It is general information, not legal advice. Competition and gaming laws are separate from the Spam Act and sit outside this page.",
  ],
  sections: [
    {
      h2: "What the Act requires",
      body: [
        "Section 16 prohibits unsolicited commercial electronic messages, which means you need the recipient's consent before you send marketing. Schedule 2 explains that consent can be express, or inferred from conduct and the existing relationship. An entry to a one-off competition is a thin base for inference.",
        "ACMA's guidance says express consent means the person knowingly agreed. If the entrant did not know their details would be used for marketing, you cannot say they agreed.",
      ],
    },
    {
      h2: "The bundled consent problem",
      body: [
        "Bundled consent is when agreement to marketing is hidden inside something else, such as terms and conditions or the act of entering. ACMA's guidance points towards consent that is clear and specific, which is hard to show when it is tucked into a long block of terms.",
        "Making marketing a condition of entry, with no way to say no, also weakens the argument that the person freely agreed. The safest design offers a separate, unticked box that the entrant can leave blank without losing their place in the draw.",
      ],
    },
    {
      h2: "Building a compliant entry form",
      body: [
        "Keep the entry fields and the marketing choice apart. Ask for what you need to run the draw, then offer a plain sentence beside an unticked box, such as an invitation to receive offers from your business by email. Record the time, the page and the wording.",
        "State who will run the draw and who the sender is, because section 17 requires accurate identification of the business sending later messages. If a partner brand is involved, say so, and do not share the list without telling entrants.",
      ],
    },
    {
      h2: "Using entrants after the draw",
      body: [
        "If the entrant ticked the marketing box, you may send marketing that matches what they agreed to. If they did not, you may contact them about the draw itself, such as notifying a winner, because that message is not promotion. Do not slip an offer into the winner notice.",
        "Every message you do send must carry a working unsubscribe facility under section 18, and you must honour requests within five working days according to ACMA's guidance.",
      ],
    },
    {
      h2: "Lists from competitions you already ran",
      body: [
        "Go back through old draws and look at the form each entrant saw. Contacts who agreed through a clear statement can stay. Contacts who were bundled in cannot be relied on, and ACMA places the burden of proof on you. Remove them or ask again by a method that is not a marketing email.",
        "Going forward, decide before each draw whether you want marketing permission at all. If the competition is only a way to promote a single product, a short entry form that asks for nothing more than the draw needs is simpler, cheaper to defend and leaves you with a smaller but cleaner list.",
      ],
    },
  ],
  checklistHeading: "Competition form checklist",
  checklist: [
    "Separate the entry fields from the marketing choice on the form.",
    "Use an unticked box with a plain statement about email offers.",
    "Let entrants enter the draw without ticking the marketing box.",
    "Do not hide marketing consent in the terms and conditions.",
    "Name your business and any partner that may send offers.",
    "Record the date, page and wording each entrant saw.",
    "Limit winner notices to the draw and keep promotion out of them.",
    "Include an unsubscribe link in any marketing message you send.",
    "Audit old entry lists and remove contacts with no consent record.",
    "Do not share or sell the list without clear agreement from entrants.",
  ],
  faqs: [
    { q: "Does entering a competition count as consent to marketing?", a: "Not by itself. ACMA looks for knowing agreement to receive marketing, so the form needs a clear statement and a real choice." },
    { q: "Can I email the winner?", a: "Yes, to tell them they have won. Keep the message limited to the draw and avoid promoting your products in it." },
    { q: "Can I pass entrants to a sponsor?", a: "Only where the entrants clearly agreed to hear from that sponsor. Otherwise you may be creating messages that need consent you do not have." },
    { q: "Do competition rules affect this?", a: "State and territory competition laws apply separately. This page is about the Spam Act only." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act/express-vs-inferred-consent", "/spam-act/purchased-lists-and-address-harvesting", "/spam-act/spam-act-and-pre-ticked-newsletter-sign-up-boxes", "/spam-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
