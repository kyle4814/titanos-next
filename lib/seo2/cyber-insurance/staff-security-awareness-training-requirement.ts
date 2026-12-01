import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "staff-security-awareness-training-requirement",
  label: "Staff training requirement",
  title: "Security Awareness Training for Cyber Insurance",
  metaDescription: "What staff security awareness training cyber insurers expect, what counts as training, how to run phishing simulations and the records worth keeping.",
  h1: "Staff security awareness training and cyber insurance",
  intro: [
    "Cyber insurance forms often ask whether staff receive security awareness training, how often, and whether you run phishing simulations. People are the entry point for most small business incidents, because a convincing email only needs one person to click, approve or reply. Training is the control that addresses the most common way in, and it is one of the cheapest to put in place.",
    "This page explains what counts as training, what ASD recommends staff are taught, how to run simple phishing tests without upsetting anyone, and the records that make your answer provable. General information, not insurance or legal advice.",
  ],
  sections: [
    {
      h2: "What counts as training",
      body: [
        "Forms vary, but a defensible answer has four parts: a defined set of topics, a way of delivering them to every person who has a business login, a refresh at a regular interval, and a record of who completed it. A talk at induction with no record usually does not meet that.",
        "ASD's small business handbook lists what staff should have an awareness of: common threats such as business email compromise and ransomware, protective measures including strong passwords, multi-factor authentication and software updates, how to spot scams and phishing attacks, business-specific policies such as reporting suspicious emails and validating invoices before paying, and what to do in an emergency. It adds that training should be refreshed periodically, for example through a formal course or internal training.",
      ],
    },
    {
      h2: "The topics worth the time",
      body: [
        "A small team does better with a short list taught well than a long course skimmed. Prioritise by how your business actually loses money or data. For most Australian small businesses that is invoice and bank detail fraud, mailbox takeover through a fake login page, and unexpected attachments.",
      ],
      bullets: [
        "Payment changes: always confirm a changed bank account by calling the supplier on a number you already hold, not one in the email. ASD advises verifying payment requests through a trusted channel.",
        "Fake sign-in pages: type the address yourself or use a bookmark, and never approve a multi-factor prompt you did not start.",
        "Attachments and links: what a normal invoice or shared file looks like from your suppliers, and who to ask when unsure.",
        "Reporting: a named person and an easy way to report, with a clear message that reporting a mistake quickly is welcomed, not punished.",
        "Devices and data: locking screens, not sending customer information through personal accounts, and what to do with a lost phone.",
      ],
    },
    {
      h2: "Phishing simulations done sensibly",
      body: [
        "A phishing simulation sends staff a safe, fake phishing email and records who clicks or reports it. ASD's handbook includes running simple drills periodically, such as a phishing simulation, in its advice on testing an incident response plan. Used well, a simulation measures whether training worked and gives staff practice in reporting.",
        "Used badly it embarrasses people and teaches them to hide mistakes. Tell staff the programme exists, focus on how many report the message instead of naming who clicked, and give immediate feedback on the page the click leads to. Run it a few times a year and vary the lures, including a fake invoice, a shared document request and a delivery notice. Several email and security platforms include simulation tools, and some managed IT providers run them as part of a monthly service.",
      ],
    },
    {
      h2: "The records insurers and investigators look for",
      body: [
        "If you answer yes, be ready to show it. A training log needs the date, the topics, the method, who attended or completed it and any test results. For a simulation, keep the number sent, the number who reported it and the follow-up. A spreadsheet is fine.",
        "Include new starters and contractors with business email accounts. The most common gap is the person who joined after the last session and never received any training. Add training to the onboarding checklist and set access so that accounts are not issued until it is done.",
      ],
    },
    {
      h2: "Training is not a substitute for controls",
      body: [
        "Even well-trained people make mistakes, so insurers pair the training question with questions about multi-factor authentication, backups and patching. Training lowers the number of attempts that succeed, and technical controls limit the damage when one does. Aim to have both and to describe them accurately.",
        "Training also supports your privacy obligations. If you hold personal information, the Australian Privacy Principles require reasonable steps to protect it, and staff awareness is one of those steps. It does not replace the need to assess and notify an eligible data breach if one occurs.",
      ],
    },
  ],
  checklistHeading: "Build a training programme you can prove",
  checklist: [
    "List everyone with a business login, including part-timers, contractors and owners.",
    "Choose five or six topics based on how your business could lose money or data.",
    "Deliver the training in a short session or course, and make it part of onboarding.",
    "Name one person staff report suspicious messages to, and publish how.",
    "Set a rule that bank detail changes are confirmed by a call to a known number.",
    "Run a simple phishing simulation two to four times a year and share the results as a team.",
    "Keep a log with date, topics, method, attendees and results.",
    "Refresh the training at least once a year and after any real incident.",
    "Chase anyone who has not completed it and record the date they did.",
    "Answer the form from the log, and say what you do not do yet.",
  ],
  faqs: [
    { q: "How often should staff be trained?", a: "ASD says training should be refreshed periodically without fixing a date. A common small business pattern is training at induction, a refresh each year and short reminders in between, plus a session after any real incident." },
    { q: "Is a phishing simulation required for cyber insurance?", a: "Not always. Some forms ask about simulations specifically and others only ask about training. Read your form, and if you are not running one, say so and consider starting with a simple test." },
    { q: "Does training have to be a paid course?", a: "No. Internal training based on ASD's free small business guidance can be enough if it is delivered to everyone, covers the right topics and is recorded. Ask your broker if your insurer sets any minimum." },
    { q: "What if a staff member falls for a real phishing email?", a: "Ask them to report it straight away, change the password, check for new mail rules and sign-ins, and follow your incident response plan. Prompt reporting limits the harm and also supports any later notification decision." },
  ],
  sources: [
    { label: "ASD small business cyber security handbook, people, training and incident readiness", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/people-training-and-incident-readiness" },
    { label: "ASD small business cyber security handbook, implement and test incident response plans", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/implement-and-test-cyber-security-incident-response-plans" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988 (Australian Privacy Principle 11, security of personal information)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/incident-response-plan-requirement", "/cyber-insurance/multi-factor-authentication-requirement", "/templates/staff-cyber-security-training-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
