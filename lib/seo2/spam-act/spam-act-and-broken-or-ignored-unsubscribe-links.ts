import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-broken-or-ignored-unsubscribe-links",
  label: "Broken or ignored unsubscribe links",
  title: "Broken or Ignored Unsubscribe Links: Fix It Fast",
  metaDescription: "An unsubscribe link that fails, or a request that is ignored, breaches the Spam Act 2003. How to find the fault, fix it quickly and record what you did.",
  h1: "Broken or ignored unsubscribe links: fixing the failure quickly",
  intro: [
    "An unsubscribe link that does not load, an address that bounces or a request that is quietly ignored is one of the quickest ways to draw an ACMA complaint. It is also one of the easiest problems to fix, because the cause is usually technical and the remedy is within your control.",
    "This page covers what the Spam Act 2003 requires, how to find the fault, and what to do in the first day. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What section 18 requires",
      body: [
        "Section 18 requires every commercial electronic message to include a functional unsubscribe facility. ACMA's guidance adds practical detail: the facility should work for at least 30 days after the message is sent, it should be free or cost no more than a usual message, and it should be easy to find and use.",
        "A request must be honoured within five working days, according to ACMA's guidance. After that point you must not send further commercial messages to that address.",
      ],
    },
    {
      h2: "Common ways it breaks",
      body: [
        "The usual causes are plain. A link points to a page that was moved or deleted. A reply address is retired. A form requires a login the recipient does not have. A new email platform has a separate list, so a request made on the old one never reaches the new one. A web form accepts the request but nothing updates the sending tool.",
        "Another cause is people. A staff member receives an unsubscribe reply in their personal inbox and does not pass it on.",
      ],
    },
    {
      h2: "Finding the fault",
      body: [
        "Send a test message to an inbox you control and use the link as a recipient would, on a phone and a computer. Note every step. Then check the suppression list to confirm the test address was removed and that the next scheduled send skips it.",
        "Search your complaint and reply inboxes for the last few weeks of unsubscribe requests, and compare them with the list. Any address that asked to stop and received another message shows how large the problem is.",
      ],
    },
    {
      h2: "The first day",
      body: [
        "Pause sends from the affected system. Fix the link or the process. Process every outstanding request and send nothing further to those addresses. Do not send an apology marketing email to the people affected, because that adds to the problem.",
        "If you have already heard from ACMA, include the fault, the fix and the date in your reply. A prompt, documented repair is a strong fact in your favour.",
      ],
    },
    {
      h2: "Stopping it recurring",
      body: [
        "Add an unsubscribe test to your pre-send routine for every new template. Choose one place where requests are recorded, and make every tool read from it. Keep an audit trail of dates, so you can answer a question about any single address.",
        "Check agencies and platforms that send for you, because the Act holds you responsible for messages you authorise.",
        "Set a calendar reminder to repeat the test every quarter and after every platform change, such as a new domain, a new template library or a migration. Most unsubscribe failures appear straight after a change, so a short test then catches the fault before a recipient does.",
      ],
    },
  ],
  checklistHeading: "Unsubscribe repair checklist",
  checklist: [
    "Pause scheduled sends from the affected system.",
    "Open the unsubscribe link yourself on a phone and a computer.",
    "Confirm it needs no login and costs the recipient nothing.",
    "Check the test address lands on the suppression list.",
    "Review the last month of replies for unsubscribe requests.",
    "Process every outstanding request and remove those addresses from all tools.",
    "Confirm your next send excludes every suppressed address.",
    "Note the cause, the fix and the date in a short written record.",
    "Test every new template's unsubscribe link before launch.",
    "Ask agencies and platforms to confirm they read your master suppression list.",
  ],
  faqs: [
    { q: "How long do I have to honour an unsubscribe request?", a: "ACMA's guidance says five working days. Do it sooner where your system allows." },
    { q: "Can I ask people to log in to unsubscribe?", a: "No. ACMA says the facility should be simple to use, and a login requirement is a barrier." },
    { q: "Does the link need to work after the campaign ends?", a: "ACMA's guidance says it should be functional for at least 30 days after the message is sent." },
    { q: "What if the failure was the platform's fault?", a: "You authorised the message, so you remain responsible. Fix the issue and consider raising it with the vendor." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "Scamwatch, report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/spam-act/unsubscribe-requirements-five-working-days", "/spam-act/acma-spam-complaint-what-happens-next", "/spam-act/sender-identification-requirements", "/spam-act", "/book"],
  updated: "2026-12-01",
};

export default entry;
