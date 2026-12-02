import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-renewal-questions-and-preparation",
  label: "Renewal preparation",
  title: "Cyber Insurance Renewal: Questions and Preparation",
  metaDescription: "What a cyber insurance renewal form asks, which evidence to gather before it arrives, and how to keep your answers accurate year on year as things change.",
  h1: "Cyber insurance renewal: the questions and how to prepare",
  intro: [
    "A renewal is not a rubber stamp. Insurers often send a shorter or updated form, ask about changes since last year, and may adjust terms, the excess or sublimits. Owners who prepare early find it easier to answer accurately and to compare the renewal offer against the market.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. Your policy wording and your broker are the authority on your own renewal.",
  ],
  sections: [
    {
      h2: "What a renewal form usually asks",
      body: [
        "Most renewals repeat the core control questions: multi-factor authentication, backups, patching, endpoint protection, training and an incident response plan. They also ask about any incident or claim in the last period, changes in revenue, new services or systems, new acquisitions, and any new overseas operations.",
        "Treat each answer as fresh. A yes from last year is only true today if the setting is still on. Staff join, systems change and an old exception can quietly become the norm.",
      ],
    },
    {
      h2: "Why accuracy matters more at renewal",
      body: [
        "The duty of disclosure under the Insurance Contracts Act 1984 applies to renewals as well as new policies. The insurer relies on what you tell it, and a wrong answer may affect a later claim. The Act also requires insurers to explain the duty to you, so read the notice they give you.",
        "Keep a note of what changed in the year. A new accounting tool, a move to a different cloud platform or a bring-your-own-device policy can all change the answer to a control question.",
      ],
    },
    {
      h2: "Evidence to gather",
      body: [
        "Collect evidence once and keep it in a folder with a date. Useful items include the admin console view that shows MFA enforcement, a recent backup restore test, a patching report, a list of staff who completed training, and the current version of your incident response plan.",
        "If you had a security event in the year, write a short account of what happened, the cause, the cost and what you changed. A clear account reads better to an insurer than silence.",
      ],
    },
    {
      h2: "Reviewing the renewal offer",
      body: [
        "Compare the new schedule with last year's. Check the limit, sublimits, excess, waiting period, retroactive date and exclusions line by line. A lower premium can come with a lower limit or a new exclusion. If the insurer has added a condition, such as a control that must be in place by a date, put it in your calendar.",
        "You are entitled to ask your broker to approach other insurers. Start early enough that a decline or a changed offer does not leave a gap in cover.",
      ],
    },
    {
      h2: "Do not let cover lapse",
      body: [
        "Many cyber policies are written on a claims made basis, so a gap in cover can matter for incidents discovered later. Ask your broker how continuity works for your policy and whether changing insurer resets the retroactive date. Our page on [waiting periods and retroactive dates](/cyber-insurance/cyber-insurance-waiting-periods-and-retroactive-dates) explains the terms.",
        "A short debrief once a year helps. Sit down for an hour with the renewal form, the evidence folder and last year's policy, and list what changed, what slipped and what you fixed. Fold that list into your plan for the coming year, so the next renewal is a review of work already done rather than a scramble to remember it.",
      ],
    },
  ],
  checklistHeading: "Prepare for renewal",
  checklist: [
    "Diarise the renewal date at least 60 days ahead.",
    "Re-check MFA enforcement on email, remote access and admin accounts.",
    "Run and record a backup restore test.",
    "Export a patching or update report from your devices.",
    "Update the staff training record.",
    "Review and date your incident response plan.",
    "Write down changes to systems, revenue, services and suppliers.",
    "Summarise any incident or near miss and the fix.",
    "Compare the renewal schedule with last year, line by line.",
    "Ask your broker for alternatives if terms worsen.",
  ],
  faqs: [
    { q: "Do I have to complete a full form every year?", a: "It depends on the insurer. Some send a short confirmation, others a full form. Treat every version as a statement you are responsible for." },
    { q: "What if something changed since last year?", a: "Tell the insurer or broker. Changes in systems, revenue or controls can be relevant, and saying so early is safer than leaving it out." },
    { q: "Can my premium rise even without a claim?", a: "Yes. Premiums and terms can change because of your risk, the insurer's view of the market or other factors. Ask your broker to explain any change." },
    { q: "Does TITANOS handle renewals?", a: "No. TITANOS does not sell insurance or give financial product advice. We can help you gather the security evidence a form asks for." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "OAIC, data breach preparation and response", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/cyber-insurance/incident-response-plan-requirement", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
