import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "social-engineering-and-invoice-fraud-cover",
  label: "Invoice fraud cover",
  title: "Social Engineering and Invoice Fraud Cover Explained",
  metaDescription: "Why funds transfer fraud is often a separate, lower sublimit in cyber policies, what a call-back verification condition means, and how to keep proof of it.",
  h1: "Social engineering and invoice fraud cover: the verification condition decides the claim",
  intro: [
    "If a criminal convinces your bookkeeper to pay a fake invoice, or to change a supplier's bank details, most standard cyber policies do not treat it as a hacking event, because nobody broke into your systems. Cover for it exists, but it usually sits in a separate extension for social engineering or funds transfer fraud, with a lower sublimit and a condition about how the payment was checked.",
    "This page covers what that extension typically says, what a call-back verification condition expects you to have done, and what to do if your process falls short. General information only. The policy wording is the contract, and your broker can confirm how it applies to your business.",
  ],
  sections: [
    {
      h2: "Why invoice fraud sits outside the core cover",
      body: [
        "Cyber policies are built around loss of data and systems. Invoice fraud is closer to a crime or fidelity loss: a person with authority was deceived into sending money. Insurers therefore often exclude it from the main insuring clauses and offer it back as an add-on, a crime policy or a stated sublimit.",
        "The Australian Signals Directorate describes the common patterns. Invoice fraud happens when a criminal compromises a supplier's email account and edits bank details on a genuine invoice. Employee impersonation happens when someone poses as a chief executive or finance officer and asks for a payment. Company impersonation uses a lookalike domain to order goods and have them delivered elsewhere. Check your wording for each pattern, since a clause covering fake invoices may not cover redirected goods.",
      ],
    },
    {
      h2: "Reading the verification condition",
      body: [
        "The condition usually says cover applies only if, before paying, you verified the request by a method independent of the message that made it. The typical form is a call-back: you ring the supplier or executive on a number you already held, not one in the email, before changing bank details or releasing a payment.",
        "ASD's guidance on business email compromise recommends the same discipline: a clear, consistent process to verify requests involving payments, account changes and sensitive information, and warning signs such as an unexpected change of bank details, urgent payment demands, unusual requests from a person of authority and an address that does not quite match the supplier's name. If the policy requires a call-back and your process was a reply email asking if the details are right, the insurer can say the condition was not met.",
      ],
    },
    {
      h2: "What counts as a record of verification",
      body: [
        "After a fraud the first question is what you did before paying. A call-back that left no trace is hard to prove. Record the date, the number you rang, who answered and who authorised the payment, in the accounting system or a simple log next to the payment approval.",
        "Keep the original supplier details held before the change and the date they were last confirmed. Many frauds succeed on the second or third invoice, after the criminal has watched a real payment cycle.",
      ],
    },
    {
      h2: "Limits, excess and who is covered",
      body: [
        "Social engineering cover commonly carries a sublimit well below the main limit, its own excess and sometimes an exclusion for losses caused by a person inside the business who acted dishonestly, which is a different risk. Check whether the cover applies to payments made by staff only, or also to those made by a contractor or accountant on your behalf, since many small businesses use an external bookkeeper.",
        "Also check whether the loss is measured as the money sent, or net of any amount your bank recovers. The first thing to do after a fraud is to contact your bank, and ASD lists that as the first recovery step, followed by reporting to ASD.",
      ],
    },
    {
      h2: "How disclosure and honesty apply",
      body: [
        "If the proposal form asks whether you verify payment changes by a second channel, your answer is a statement made to the insurer. Under the Insurance Contracts Act 1984, a statement about an existing state of affairs is treated as a representation, not a warranty (section 24), and for a business policy the duty of disclosure in section 21 applies. An answer that was wrong when given can reduce what the insurer pays on a claim under section 28. Answer for what the business actually does, not for what the policy would like to hear.",
      ],
    },
  ],
  checklistHeading: "Make your payment checks claim-ready",
  checklist: [
    "Find the social engineering or funds transfer fraud clause and write down its sublimit and excess.",
    "Copy the exact verification condition into your payment procedure.",
    "Require a call-back on a number already on file before any change of bank details.",
    "Never use a phone number, link or reply address supplied in the message you are checking.",
    "Require two people to approve a first payment to a new account.",
    "Log the date, number rung, person spoken to and approver for each change.",
    "Brief any external bookkeeper on the same rule in writing.",
    "Switch on multi-factor authentication for mailboxes that handle invoices.",
    "Know the bank's fraud line and the insurer's claims line before you need them.",
    "Test the process once a year with a mock request.",
  ],
  faqs: [
    { q: "Is invoice fraud covered by a standard cyber policy?", a: "Often only through a separate extension or sublimit for social engineering or funds transfer fraud. The core insuring clauses usually respond to loss of data or systems, so check the extension and its conditions." },
    { q: "What if the fraudster used my real supplier's hacked email?", a: "That is the typical invoice fraud pattern ASD describes. A call-back to a number you already held would normally have exposed it, which is why insurers write that step into the condition." },
    { q: "Can the bank get the money back?", a: "Sometimes, and speed matters. Contact your bank immediately, as ASD advises. Banks cannot promise a recall, so your policy sublimit and your records still matter." },
    { q: "Does staff training satisfy the condition?", a: "No. Training helps, but the condition usually refers to a specific verification step performed before payment. Keep a log showing the step was done each time." },
  ],
  sources: [
    { label: "ASD, protecting against business email compromise", url: "https://www.cyber.gov.au/publication/protecting-against-business-email-compromise" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD guidance on implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/multi-factor-authentication-requirement", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
