import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "privacy-complaint-handling-procedure-template",
  label: "Privacy complaint handling procedure",
  title: "Privacy Complaint Handling Procedure Template (APP 1)",
  metaDescription: "A privacy complaint handling procedure template for Australian small business: what APP 1 requires, the sections to write and the mistakes that make it fail.",
  h1: "A privacy complaint handling procedure template for Australian small business",
  intro: [
    "A privacy complaint handling procedure is a short internal document that says how your business receives, records, investigates and answers a complaint that you have breached the Australian Privacy Principles. APP 1.2 requires an APP entity to take reasonable steps to implement practices, procedures and systems that let it deal with inquiries or complaints about its compliance. This page gives you the structure to write one.",
    "The structure below is a starting point, not a finished document. It is general information, not legal advice, and your own procedure has to describe what your staff really do.",
  ],
  sections: [
    {
      h2: "What the Privacy Act asks for",
      body: [
        "Two parts of APP 1 matter here. APP 1.2 is the duty to have practices, procedures and systems that can handle complaints. APP 1.4(e) says your privacy policy must tell people how they may complain about a breach of the APPs and how you will deal with the complaint. The procedure is the working version of what the policy promises, so the two should say the same thing.",
        "The OAIC's APP guidelines on APP 1 describe complaint handling as part of open and transparent management of personal information. The Act does not set a fixed number of days for an organisation to resolve a complaint, so your procedure should set its own targets and then meet them. The OAIC generally expects a person to complain to the business first, and it can take a complaint further if the response is not adequate or arrives too late.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Keep the document to two or three pages. Each section below answers one question a staff member will ask when a complaint lands on their desk.",
      ],
      table: {
        caption: "Sections of a privacy complaint procedure",
        head: ["Section", "What it records", "Question it answers"],
        rows: [
          ["Purpose and scope", "Which entity and which complaints the document covers", "Is this a privacy complaint at all?"],
          ["How to complain", "The email, form or phone number published in your privacy policy", "Where do complaints arrive?"],
          ["Owner", "One named role with authority to investigate", "Who is in charge?"],
          ["Acknowledge", "Your target time to confirm receipt in writing", "What do we say first?"],
          ["Investigate", "Facts gathered, systems checked, staff interviewed", "What actually happened?"],
          ["Decide and respond", "A written outcome with reasons and any fix offered", "What do we tell them?"],
          ["Escalate", "Pointer to the OAIC and, where it applies, an external dispute scheme", "What if they are unhappy?"],
          ["Record and review", "A register entry and a lessons note", "What do we change?"],
        ],
      },
    },
    {
      h2: "Linking complaints to breach and correction duties",
      body: [
        "A complaint is often the first sign of something bigger. If the complaint suggests that personal information was accessed or disclosed without authority, the owner should start the assessment required by section 26WH of the Privacy Act, which has a 30 day limit from when you become aware of grounds to suspect an eligible data breach. Say in the procedure who makes that call.",
        "If the complaint is really a request to see or fix personal information, move it to your access and correction procedure so the APP 12 and 13 handling is followed. Staff should not have to decide which duty applies on their own, so give them a simple rule for passing the matter on.",
      ],
    },
    {
      h2: "Mistakes that make a copied template fail",
      body: [
        "The most common failure is a procedure that names a person who left the business two years ago. The second is a document that promises a response time nobody tracks. The third is a privacy policy that lists one complaint address while staff send complaints to a different inbox.",
      ],
      bullets: [
        "Copying another firm's document without changing the names, systems or contact points.",
        "Treating a complaint as a customer service issue and never recording it in a register.",
        "Asking the complainant to prove the breach before you will look into it.",
        "Replying with a standard sentence instead of the findings and the reasons.",
        "Never testing the procedure with a practice complaint.",
      ],
    },
  ],
  checklistHeading: "Complaint procedure checklist",
  checklist: [
    "Read the complaint section of your published privacy policy and note every promise it makes.",
    "Name one role as complaint owner and one backup, by job title.",
    "Set a target to acknowledge in writing and a target to give a final answer, then write both down.",
    "Create a simple register with date received, summary, owner, outcome and date closed.",
    "Write the rule that sends suspected breaches to your breach assessment process.",
    "Write the rule that sends access and correction requests to the APP 12 and 13 procedure.",
    "Add the OAIC as the escalation point in your response template.",
    "Train front-line staff to recognise a complaint and forward it the same day.",
    "Run one practice complaint and fix whatever slowed it down.",
    "Review the register every quarter and record what changed.",
  ],
  faqs: [
    {
      q: "Do I need a written procedure if I am a small business?",
      a: "If the Privacy Act applies to you, APP 1.2 requires reasonable practices, procedures and systems for complaints. A short written procedure is the simplest way to show you have them.",
    },
    {
      q: "How long do I have to respond to a privacy complaint?",
      a: "The Act does not set a number of days for an organisation, so set a target you can meet and publish it. A fast acknowledgement and a clear final answer matter more than a long document.",
    },
    {
      q: "Can the complainant go to the OAIC?",
      a: "Yes. The OAIC can investigate privacy complaints, and it generally expects the person to have raised it with you first. Your response letter should mention this option.",
    },
    {
      q: "Should a complaint ever be handled by the person complained about?",
      a: "Avoid it where you can. Give the owner enough independence to look at the facts, and bring in an outside adviser when the complaint involves the owner of the business.",
    },
  ],
  sources: [
    { label: "OAIC: APP guidelines, Chapter 1, APP 1 open and transparent management of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" },
    { label: "Privacy Act 1988, Schedule 1 (APP 1) and section 26WH (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Make a privacy complaint", url: "https://www.oaic.gov.au/privacy/privacy-complaints" },
  ],
  related: ["/templates/privacy-policy-checklist", "/templates/collection-notice-template", "/templates/data-breach-response-plan-template", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
