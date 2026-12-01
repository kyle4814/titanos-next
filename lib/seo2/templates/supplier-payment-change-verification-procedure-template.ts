import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "supplier-payment-change-verification-procedure-template",
  label: "Supplier payment change verification",
  title: "Supplier Payment Change Verification Procedure Template",
  metaDescription: "A call-back verification procedure template for supplier bank detail changes: who checks, how, what to record and the mistakes that defeat a copied rule.",
  h1: "A supplier payment change verification procedure template",
  intro: [
    "A supplier payment change verification procedure is a written rule that no bank detail changes until someone has confirmed the request by a separate, trusted route, usually a call to a number you already hold. It is one of the most effective controls against fake invoice and business email compromise fraud, because it does not depend on spotting a clever email.",
    "This template sets out the sections and the reasoning. It is a starting structure, general information and not legal advice.",
  ],
  sections: [
    {
      h2: "The idea behind call-back verification",
      body: [
        "Fraudsters who take over or imitate a supplier's mailbox send a polite message saying the bank account has changed. The message looks right because it may come from the real mailbox. Checking the email itself cannot fix that.",
        "The control is to leave the channel the request came in on. Phone the supplier on a number from your own records, from a previous contract or from their official website, and confirm the new details before changing anything. The Australian Government's Scamwatch lists changed bank details among the common signs of invoice and payment redirection scams.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Keep it to one page so that the person in accounts can follow it under pressure.",
      ],
      bullets: [
        "Trigger: any request to add or change bank details, for a supplier, a contractor or an employee.",
        "Who may receive requests and who may verify: separate people where the business is large enough.",
        "Verification method: call a number already on file, speak to a known contact and confirm the BSB, account number and account name.",
        "Evidence: a record of the date, the person called, the number used and the person who made the change.",
        "Hold period: an optional wait before the first payment to new details, and a small test payment for large amounts.",
        "Exceptions: none for urgency. State this plainly.",
        "Escalation: who to tell if the call does not match the email.",
      ],
    },
    {
      h2: "What counts as a trusted number",
      body: [
        "The number must come from somewhere the requester cannot edit. That excludes the signature of the email asking for the change and any number in an attached letter.",
      ],
      table: {
        caption: "Where to get the number for a call-back check",
        head: ["Source", "Trusted", "Reason"],
        rows: [
          ["Your supplier file from before the request", "Yes", "Set up before any attacker was involved"],
          ["The supplier's official website, typed in by you", "Yes", "Independent of the message"],
          ["A signed contract on your records", "Yes", "Predates the request"],
          ["The email signature or attachment that asks for the change", "No", "The sender controls it"],
          ["A number supplied in a reply to your query", "No", "May be the same attacker"],
        ],
      },
    },
    {
      h2: "Mistakes that make a copied procedure fail",
      body: [
        "The rule fails when it has an urgency exception. Fraud relies on urgency, so a rule that bends for a rushed director invites the exact request it was written for.",
        "It fails when the same person receives, verifies and pays. Where staff numbers allow, separate the roles so a single compromised or pressured person cannot complete the change.",
        "It also fails when the check confirms only that the supplier exists. Ask the contact to confirm the specific account name and number, not just that they sent something.",
        "Last, staff need cover. A procedure that depends on one person fails the day they are on leave, and the fallback is usually to skip the call.",
      ],
    },
  ],
  checklistHeading: "Verification steps for every change",
  checklist: [
    "Log the request with the date, the supplier and the channel it arrived on.",
    "Do not change any details on the strength of the request alone.",
    "Find the supplier's phone number from your own file or their official website.",
    "Call and speak to a known contact, not a number given in the request.",
    "Read back the BSB, account number and account name and ask the contact to confirm them.",
    "Record the person you spoke to, the number called and the time.",
    "Have a second person approve the change in the accounts system.",
    "Hold or test the first payment to the new details where the amount is large.",
    "Report any mismatch to the owner and to ReportCyber, and stop the payment.",
  ],
  faqs: [
    {
      q: "Is an email reply from the supplier enough to confirm?",
      a: "No. If their mailbox was taken over, the reply comes from the attacker. Use a phone call to a number you already trust.",
    },
    {
      q: "What if the supplier is overseas?",
      a: "The same rule applies. Use a number from your own records or their official site and confirm the details in a call or a video meeting with a known contact.",
    },
    {
      q: "Does this apply to staff bank detail changes too?",
      a: "Yes. Requests to change payroll details are a known target. Verify in person or by calling a known number.",
    },
    {
      q: "Where do we report an attempted payment redirection?",
      a: "Report to ReportCyber, and to Scamwatch if it was a scam attempt. Tell your bank at once if money has been sent.",
    },
  ],
  sources: [
    { label: "ACCC Scamwatch: Business email compromise and false billing scams (scamwatch.gov.au)", url: "https://www.scamwatch.gov.au/types-of-scams/attempts-to-gain-your-personal-information/business-email-compromise-scams" },
    { label: "ASD: Report cyber crime and incidents, ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "ASD: Cyber security guidance for small business (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-and-medium-business" },
  ],
  related: ["/templates/business-email-compromise-response-checklist", "/templates/phishing-report-and-triage-procedure-template", "/templates/staff-cyber-security-training-checklist", "/templates/supplier-security-questionnaire", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
