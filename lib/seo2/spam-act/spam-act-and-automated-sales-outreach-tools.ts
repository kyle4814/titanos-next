import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-automated-sales-outreach-tools",
  label: "Automated sales outreach tools",
  title: "Spam Act and Cold Email Tools: Who Is Responsible",
  metaDescription: "Cold email tools and sequences do not move responsibility under the Spam Act 2003. Who is liable, what consent you need and how to run sequences lawfully.",
  h1: "Cold email tools and automated sequences: who is responsible under the Spam Act",
  intro: [
    "You are. A tool that sends your sequence is only the mechanism. The Spam Act 2003 addresses a person who sends, or causes to be sent, an unsolicited commercial electronic message, so a business that loads addresses into a sequencing tool and starts it is the one the Act reaches. The vendor's terms may say the same thing, and the vendor can suspend your account on top of any regulator action.",
    "This page covers how the Act applies to automated sequences, what consent you need before enrolment, how to handle follow ups and replies, and the settings that keep a campaign inside the rules. It is general information, not legal advice, and the Australian Communications and Media Authority (ACMA) enforces the Act.",
  ],
  sections: [
    {
      h2: "Automation does not change the rule",
      body: [
        "Section 16 prohibits sending unsolicited commercial electronic messages with an Australian link. Section 17 requires accurate sender information and section 18 requires a functional unsubscribe facility. A message sent by software on your instruction is still your message, whether it is the first in a sequence or the fifth.",
        "Scale raises the stakes. One badly judged email reaches one person. A sequence enrolled with a thousand addresses repeats the same breach a thousand times, and each message can be counted separately in an investigation.",
      ],
    },
    {
      h2: "Consent before enrolment",
      body: [
        "Consent has to exist before the first message goes out. For cold outreach, the most defensible basis is a conspicuously published work address, no statement refusing unsolicited messages, and a message relevant to the role of the holder, as set out in Schedule 2. ACMA's guidance says the sender must be able to prove it.",
        "Data brokers, enrichment services and scraping tools do not supply consent. An address found by software, or guessed from a name pattern, falls under the address harvesting rules, and a list obtained that way is unsafe whatever the vendor says about its quality.",
      ],
      table: {
        caption: "Where responsibility sits in an automated sequence",
        head: ["Party", "Responsibility"],
        rows: [
          ["Business that enrols the addresses", "Consent, content, sender details, opt outs"],
          ["Tool vendor", "Its own terms and account rules, not your consent"],
          ["Data provider", "Quality of its data, not your consent"],
          ["Agency running the tool for you", "Acts on your instruction, you remain responsible"],
        ],
      },
    },
    {
      h2: "Sequence design",
      body: [
        "Each message in a sequence is a separate commercial electronic message. Each must name your business, give contact details and carry a working unsubscribe facility. A sequence that drops the opt out in follow up number three has a defect from that point on.",
        "Opt outs must be honoured within five working days, and an automated sequence should stop the moment a person unsubscribes or replies asking to stop. Test that the stop logic works across every campaign and every inbox, not only the one where the request arrived.",
      ],
    },
    {
      h2: "Replies and follow ups",
      body: [
        "A reply that shows interest may support further contact on that topic, but a reply that says no, or asks you to stop, withdraws any consent. A silent person has not consented to a longer sequence. Keep the number of touches modest, and stop on any negative signal.",
        "Personalisation fields that pull in wrong names or companies do more than embarrass you. Inaccurate sender details or misleading content can create separate problems under the Act and consumer law.",
      ],
    },
    {
      h2: "Vendors, agencies and your records",
      body: [
        "Ask any agency running outreach for you to show the source and consent evidence for every address before they send. Keep your own suppression list outside the tool so a change of vendor does not reset opt outs. Record the basis for each contact in the tool so you can retrieve it when asked.",
      ],
    },
  ],
  checklistHeading: "Run an automated sequence lawfully",
  checklist: [
    "Confirm a consent basis for each address before it is enrolled.",
    "Exclude scraped, guessed and bought addresses from every sequence.",
    "Record the source page, date and relevance note against each contact.",
    "Include your business name and contact details in every step.",
    "Put a working unsubscribe in every message in the sequence.",
    "Stop the sequence on unsubscribe, a stop reply or any negative response.",
    "Honour opt outs within five working days across all campaigns and inboxes.",
    "Keep a suppression list outside the sending tool.",
    "Limit the number of touches and review them for accuracy.",
    "Ask agencies to show consent evidence before they send.",
  ],
  faqs: [
    { q: "Is the tool vendor liable for my emails?", a: "The Act addresses the person who sends or causes a message to be sent. Your instruction to the tool makes you responsible, and the vendor's terms may add account consequences." },
    { q: "Can I use enriched data from a provider?", a: "A provider's data does not supply consent. You still need a consent basis for each address and must be able to prove it." },
    { q: "Is each follow up a separate message?", a: "Yes. Each commercial message needs sender details and a working unsubscribe facility." },
    { q: "What if someone replies stop to step two?", a: "Treat it as an opt out. Remove them from every sequence and action it within five working days." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, Spam Act overview", url: "https://www.acma.gov.au/spam" },
  ],
  related: ["/spam-act", "/spam-act/purchased-lists-and-address-harvesting", "/spam-act/unsubscribe-requirements-five-working-days", "/spam-act/spam-act-penalties-and-acma-enforcement", "/book"],
  updated: "2026-12-01",
};

export default entry;
