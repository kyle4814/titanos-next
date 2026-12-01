import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "access-and-correction-request-procedure-template",
  label: "Access and correction request procedure",
  title: "Access and Correction Request Procedure Template (APP 12)",
  metaDescription: "A procedure template for handling access and correction requests under APP 12 and 13, with the 30 day timeframe, refusal notices and common copying mistakes.",
  h1: "An access and correction request procedure template for Australian small business",
  intro: [
    "An access and correction procedure sets out how your business responds when a person asks to see the personal information you hold about them, or asks you to fix it. APP 12 covers access and APP 13 covers correction. This page gives you a section by section structure and explains the 30 day timeframe, which applies differently to agencies and to private organisations.",
    "It is a starting structure, not a finished policy. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What APP 12 and APP 13 require",
      body: [
        "Under APP 12.1 an entity that holds personal information about an individual must, on request, give the individual access to it, unless an exception applies. APP 12.4 sets the response time. An agency must respond within 30 days after the request is made. An organisation must respond within a reasonable period after the request, and the OAIC's guidance treats 30 days as a sensible outer limit for a straightforward request.",
        "APP 13.1 requires reasonable steps to correct personal information that is inaccurate, out of date, incomplete, irrelevant or misleading, either because you are satisfied it is wrong or because the individual asks. APP 13.2 lets the individual ask you to tell other entities you previously disclosed it to, and you must take reasonable steps to do so unless that is impracticable or unlawful.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Write the procedure for the person who opens the inbox on a busy morning. One page for access and one for correction is usually enough.",
      ],
      table: {
        caption: "Sections of an access and correction procedure",
        head: ["Section", "What it records", "Why it is there"],
        rows: [
          ["Receive", "Where requests arrive and who logs them", "Starts the clock on a known date"],
          ["Verify identity", "Proportionate proof the requester is the person", "Stops disclosure to the wrong person"],
          ["Locate", "Systems, mailboxes and paper files to search", "Prevents a partial answer"],
          ["Assess", "Exceptions that may apply and who decides", "Refusal needs a reason"],
          ["Respond", "Method of access and any charge", "APP 12.5 and 12.8"],
          ["Refuse or limit", "Written notice with reasons and complaint path", "APP 12.9 and 13.3"],
          ["Correct", "Edit, annotate or decline, and notify others if asked", "APP 13.1 to 13.4"],
          ["Close and record", "Outcome, date and any lessons", "Evidence for a later complaint"],
        ],
      },
    },
    {
      h2: "Refusals, charges and notices",
      body: [
        "If you refuse access in whole or part, APP 12.9 requires a written notice setting out the reasons, unless that would be unreasonable, and the mechanisms available to complain. APP 12.5 asks you to consider whether another way of giving access, such as through an intermediary, would meet both sides' needs.",
        "An organisation may charge for giving access, but under APP 12.8 the charge must not be excessive and must not apply to making the request. An agency cannot charge. Decide your charging position in advance and write it into the procedure so staff do not invent one.",
        "For correction, if you refuse, APP 13.3 requires a written notice with reasons and the complaint path, and APP 13.4 lets the individual ask you to associate a statement with the record that the information is inaccurate. Say who prepares that statement and where it is stored.",
      ],
    },
    {
      h2: "Mistakes that make a copied template fail",
      body: [
        "Many copied procedures start the 30 days from the day someone reads the email instead of the day it arrived. Others forget that backups, shared drives and supplier systems also hold the person's information.",
      ],
      bullets: [
        "Demanding a reason for the request. The APPs do not require one.",
        "Searching only the main customer system and missing email and paper files.",
        "Asking for more identity proof than the request justifies.",
        "Refusing without a written notice that gives reasons and the complaint path.",
        "Correcting the main record but not the copies held by suppliers you disclosed it to.",
      ],
    },
  ],
  checklistHeading: "Request handling checklist",
  checklist: [
    "Log the request with the date and time it was received.",
    "Confirm in writing that you have it and state the date you aim to respond by.",
    "Verify identity in a way that matches the sensitivity of the information.",
    "Search every system, mailbox, shared drive and paper file that may hold the information.",
    "Check whether any APP 12.3 exception applies and record who decided.",
    "Provide access in the form requested where it is reasonable to do so.",
    "Apply any charge that you decided in advance, and make sure it is not excessive.",
    "For a correction, update the record and tell other entities if the individual asks.",
    "If you refuse, send a written notice with reasons and how to complain.",
    "Close the entry in the register with the outcome and the date.",
  ],
  faqs: [
    {
      q: "Is the 30 day timeframe a rule for every business?",
      a: "It is a fixed rule for agencies. For organisations, APP 12.4 says a reasonable period after the request, and the OAIC's guidance treats 30 days as a sensible limit in a simple case.",
    },
    {
      q: "Do I have to give access to everything?",
      a: "No. APP 12.3 lists exceptions, for example where access would pose a serious threat to life or health or unreasonably affect another person's privacy. Record which exception you relied on.",
    },
    {
      q: "Can I charge for a correction?",
      a: "No. APP 13.5 says you must not charge for making a correction request or for correcting the information.",
    },
    {
      q: "What if the person disputes my decision?",
      a: "Your refusal notice must tell them how to complain. They can complain to you and then to the OAIC.",
    },
  ],
  sources: [
    { label: "OAIC: APP guidelines, Chapter 12, APP 12 access to personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-12-app-12-access-to-personal-information" },
    { label: "OAIC: APP guidelines, Chapter 13, APP 13 correction of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-13-app-13-correction-of-personal-information" },
    { label: "Privacy Act 1988, Schedule 1 (APP 12 and APP 13) (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/templates/privacy-policy-checklist", "/templates/data-retention-and-destruction-schedule-template", "/templates/collection-notice-template", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
