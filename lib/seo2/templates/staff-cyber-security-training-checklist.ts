import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "staff-cyber-security-training-checklist",
  label: "Staff cyber security training checklist",
  title: "Staff Cyber Security Training Checklist for Small Business",
  metaDescription: "A practical staff cyber security training checklist for Australian small business: what to teach, when, how to prove it happened and the Privacy Act link.",
  h1: "A staff cyber security training checklist for Australian small business",
  intro: [
    "Good staff training for a small business is short, specific to the jobs people actually do, repeated through the year and recorded. A one-hour session on joining, a ten-minute refresher each quarter and a clear way to report a mistake cover most of what matters. The Australian Signals Directorate (ASD) puts it simply in its small business handbook: train staff to spot scams and phishing emails, and always verify payment requests through a trusted channel.",
    "This checklist sets out what to teach, how to schedule it and what record to keep. It is a plan you can adapt, not a certified course. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why training sits inside your privacy duties",
      body: [
        "If your business is bound by the Privacy Act 1988, APP 11.1 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, modification or disclosure. APP 11.3 adds that those steps include technical and organisational measures. Training and written procedures are organisational measures, so a dated training record is useful evidence of reasonable steps.",
        "Staff are also where most breaches become visible. The Notifiable Data Breaches scheme in Part IIIC of the Act starts a 30 day assessment clock when an entity is aware of reasonable grounds to suspect an eligible data breach. If a staff member sits on a suspicious email for a week, that week is lost. Training is what turns noticing into reporting.",
        "Small businesses with annual turnover of AU$3 million or less are often outside the Act, but exceptions apply, such as health service providers. Clients, insurers and tenders may still ask whether staff are trained.",
      ],
    },
    {
      h2: "What to teach, topic by topic",
      body: [
        "Keep each topic to one page of rules and one real example from your own workflow. A cleaner needs different content from a bookkeeper.",
      ],
      table: {
        caption: "Training topics with the point to land and the check that it worked",
        head: ["Topic", "What staff should be able to do", "How to check"],
        rows: [
          ["Phishing and fake invoices", "Spot a mismatch in sender, link or urgency and verify a changed bank detail by calling a known number.", "A simulated email or a spoken scenario in a team meeting"],
          ["Passwords, passkeys and multi-factor authentication", "Use a password manager or passkeys, never share a login and approve only prompts they started.", "Spot check that MFA is on for each person"],
          ["Handling customer data", "Collect only what the form needs, avoid copying records to personal email or phones and lock screens.", "Ask where the last customer file was saved"],
          ["Using AI tools", "Know which tools are approved and never paste customer details into an unapproved one.", "Written approved tools list read and signed"],
          ["Devices and updates", "Install updates promptly, report a lost laptop or phone the same day and keep work off shared home devices.", "Update report from your management tool"],
          ["Reporting a mistake", "Tell the named person straight away with no blame for an honest report.", "Everyone can name the contact without looking"],
        ],
      },
    },
    {
      h2: "Schedule and format",
      body: [
        "Run induction training in the first week, before a new starter has access to customer data. Follow with a short refresher each quarter and an extra one when a new tool or scam pattern appears. ASD offers an educational pack for small businesses with posters, guides and its Exercise in a Box resources, which are free and can be adapted rather than written from scratch.",
        "Work to the format people will really use: a printed one-page rules sheet near the front desk, a five-minute item at the weekly meeting and a single channel for questions. Training that lives in a long document nobody opens does not change behaviour.",
      ],
    },
    {
      h2: "Records and leavers",
      body: [
        "Record the date, topic, who attended and the version of the rules sheet. When someone leaves, remove their access on the last day, retrieve devices and reset shared passwords. Unauthorised access by a former employee to personal information is unauthorised access under the Act, so offboarding is part of your security, not paperwork.",
      ],
    },
  ],
  checklistHeading: "Training checklist",
  checklist: [
    "Name one person who owns training and one contact for reporting a mistake, and put both on the rules sheet.",
    "Write a one-page rules sheet covering passwords, multi-factor authentication, payment verification and where customer data may be kept.",
    "Run induction training in a new starter's first week, before they get access to customer data.",
    "Teach the payment rule: any changed bank detail is confirmed by calling a number you already hold.",
    "Show real examples of phishing and fake invoice emails taken from your own inbox, with details removed.",
    "Publish a short list of approved software and AI tools, and say what must never be pasted into any other tool.",
    "Hold a ten minute refresher each quarter and log the date, topic and attendees.",
    "Test understanding with a short scenario or a simulated email, then teach from the result without blame.",
    "Run an offboarding checklist on each leaver's last day covering accounts, devices and shared passwords.",
    "Review the whole programme each year against any incidents or near misses.",
  ],
  faqs: [
    {
      q: "How long should staff cyber security training take?",
      a: "Induction can take under an hour, and refreshers ten to fifteen minutes each quarter. Brevity is fine as long as the content is specific to the work people do and the training is repeated and recorded.",
    },
    {
      q: "Do I have to train staff under the Privacy Act?",
      a: "The Act does not set a training rule by name. APP 11.3 says reasonable security steps include organisational measures, and training is a common one, so it helps show you took reasonable steps.",
    },
    {
      q: "Are phishing simulations a good idea?",
      a: "They can help, if you use the results to teach and never to punish. A person who is afraid of blame will hide the next real mistake, which is the opposite of what you want.",
    },
    {
      q: "Where can I find free training material?",
      a: "ASD publishes an educational pack for small businesses with a checklist, guides, posters and Exercise in a Box resources on cyber.gov.au. Adapt the content to your own tools and processes.",
    },
  ],
  sources: [
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "ASD: Educational pack for small businesses (cyber.gov.au)", url: "https://www.cyber.gov.au/guidance/educational-packs-for-small-businesses" },
    { label: "Privacy Act 1988, Schedule 1, APP 11, and Part IIIC notifiable data breaches (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Data breach preparation and response", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/templates/incident-response-plan-template", "/templates/essential-eight-self-assessment-checklist", "/guides/invoice-fraud-email-scams-australia", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
