import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "acma-spam-complaint-what-happens-next",
  label: "ACMA spam complaint: what happens next",
  title: "ACMA Spam Complaint: What Happens Next",
  metaDescription: "A business that hears from ACMA about a spam complaint should act at once. How an enquiry usually runs, what to gather and how to respond under the Spam Act.",
  h1: "You have heard from ACMA about a spam complaint: what happens next",
  intro: [
    "If the Australian Communications and Media Authority (ACMA) writes to your business about a spam complaint, the first thing to know is that an enquiry is not a finding. ACMA receives reports from the public and from industry, looks at patterns, and decides which matters deserve a closer look. Hearing from it means someone, or some data, pointed at your messages.",
    "This page sets out how such an enquiry tends to run, what to collect before you reply and how to respond in a way that helps rather than hurts. It is general information, not legal advice. The Spam Act 2003 is the law that applies, and ACMA is the regulator that enforces it.",
  ],
  sections: [
    {
      h2: "How a complaint reaches ACMA",
      body: [
        "People can report unwanted messages to ACMA, and ACMA can also act on its own monitoring. A single report seldom triggers action by itself. What draws attention is volume, repeat reports about the same sender, or a message that looks to have no unsubscribe option or no clear sender.",
        "The Act sets three tests that every commercial message must meet. Section 16 asks whether the recipient consented, section 17 asks whether the sender is accurately identified, and section 18 asks whether there is a functional unsubscribe facility. An enquiry will usually be framed around one or more of those three.",
      ],
    },
    {
      h2: "What an enquiry usually looks like",
      body: [
        "ACMA's published guidance describes a graduated approach. Many matters end with education and a request to fix the problem. More serious or repeated conduct can lead to a formal warning, an infringement notice, an enforceable undertaking or court action seeking a civil penalty. The next page in this family covers those tools in detail.",
        "An early letter often asks you to explain how you collected the addresses, show the consent records for named recipients, and describe your unsubscribe process. Read the letter closely, note any date it asks you to respond by, and treat that date as firm.",
      ],
    },
    {
      h2: "What to gather before you reply",
      body: [
        "Because you carry the burden of showing consent, start with evidence. For each recipient named, find the form or page where they gave their address, the date, and the wording they saw. If the list came from a third party, ask the supplier for their proof straight away, because you stay responsible for the messages you send.",
        "Then collect copies of the messages themselves, your unsubscribe logs, and any policy you follow for honouring requests. If something went wrong, such as an unsubscribe link that failed for a week, say so plainly and show what you changed.",
      ],
    },
    {
      h2: "How to respond",
      body: [
        "Reply on time, in writing, and keep it factual. Answer the questions asked, attach records, and avoid arguing about whether the complainant should have objected. If you find a real fault, stop sending to the affected group while you correct it, and tell ACMA that you have done so.",
        "Fixing the cause is worth more than defending the past. Examples include removing contacts with no consent record, adding a working unsubscribe link, and putting your business name and contact details in the message. Keep a dated record of each change, because it shows ACMA that the problem is closed.",
      ],
    },
    {
      h2: "Getting help and staying out of trouble",
      body: [
        "If the matter looks serious, such as an infringement notice or a request to attend an interview, speak to a lawyer who knows communications law before you reply. For routine enquiries a calm, documented answer is often enough.",
        "Afterwards, run a short review of every place you collect contact details and every message template you use. A business that can show a clean process is far better placed if a second enquiry ever arrives.",
      ],
    },
  ],
  checklistHeading: "Steps to take once ACMA has contacted you",
  checklist: [
    "Read the letter in full and note the response date and the contact officer.",
    "Pause sends to any group named in the enquiry until you know the facts.",
    "Pull the consent record for each recipient that ACMA names.",
    "Ask any list supplier or agency for their proof of consent in writing.",
    "Save copies of the messages, including the sender name and unsubscribe link.",
    "Export your unsubscribe log and check each request was honoured in time.",
    "Write a short, factual reply and attach the records.",
    "List every fix you make, with the date, and report them in your reply.",
    "Get legal advice if the matter involves a notice, an interview or a possible penalty.",
    "Review your forms, templates and suppression process within the month.",
  ],
  faqs: [
    { q: "Does a letter from ACMA mean I have broken the law?", a: "Not necessarily. An enquiry asks questions and tests your records. It becomes a finding only after ACMA has considered your answers and the evidence." },
    { q: "Do I have to reply?", a: "You should. Ignoring an enquiry removes your chance to explain, and ACMA has stronger tools available for matters that are not resolved. Check any deadline in the letter and reply by it." },
    { q: "Can I stop the complainant from reporting again?", a: "No, and you should not contact them to argue the point. Make sure they are on your suppression list so they receive nothing further." },
    { q: "Will ACMA publish the outcome?", a: "ACMA publishes some enforcement outcomes on its website, such as formal actions. It decides what to publish, so ask your lawyer if that is a concern." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "Scamwatch, report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/spam-act/spam-act-penalties-and-acma-enforcement", "/spam-act/express-vs-inferred-consent", "/spam-act/unsubscribe-requirements-five-working-days", "/spam-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
