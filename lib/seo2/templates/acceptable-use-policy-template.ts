import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "acceptable-use-policy-template",
  label: "Acceptable use policy template",
  title: "Acceptable Use Policy Template for Small Business (AU)",
  metaDescription: "A plain acceptable use policy template for Australian small business: devices, accounts, personal use, AI tools and how to disclose monitoring to staff.",
  h1: "An acceptable use policy template for Australian small business",
  intro: [
    "An acceptable use policy is a short document that tells staff what they may and may not do with the business's devices, accounts, networks and data. For a small business, two pages is plenty. It works when it names the real tools you use, says what happens if a rule is broken and is signed by each person on the day they start.",
    "This template sets out the clauses worth including, the wording to aim for and the legal points that apply in Australia, including how to tell staff that activity may be monitored. It is a starting structure for you to adapt to your own tools, not a legal opinion.",
  ],
  sections: [
    {
      h2: "What the policy is for",
      body: [
        "The Australian Signals Directorate (ASD) lists business-specific policies among the things staff need to be taught, with examples such as how to report a suspicious email and how to validate an invoice before paying it. An acceptable use policy is where those business-specific rules live in writing, so a new starter does not have to guess.",
        "It also supports your privacy duties. If the Privacy Act 1988 binds your business, APP 11.1 requires reasonable steps to protect personal information from misuse, interference and loss, and from unauthorised access, modification or disclosure. APP 11.3 says those steps include organisational measures. A signed policy that staff actually follow is one of the simplest organisational measures you can show.",
      ],
    },
    {
      h2: "Clauses to include, with wording to aim for",
      body: [
        "Write each clause as an instruction a person can follow, not a principle. Short sentences in the second person read better than legal phrasing.",
      ],
      table: {
        caption: "Acceptable use clauses with sample wording",
        head: ["Clause", "Sample wording", "Why it is there"],
        rows: [
          ["Accounts", "You get your own login. You never share it, and you never use someone else's.", "ASD says shared accounts make it harder to track activity and raise risk."],
          ["Business devices", "Business laptops and phones are for work and for limited personal use that does not put data at risk. Do not install software that IT has not approved.", "Unapproved software is a common way for malware to arrive."],
          ["Personal use", "Brief personal use is fine if it does not slow work, break the law or involve customer data.", "Setting a clear line avoids arguments later."],
          ["Customer data", "Keep customer information only in the approved systems. Do not copy it to personal email, personal cloud storage or a USB drive.", "ASD advises against removable media for moving files."],
          ["AI tools", "Use only the AI tools on the approved list. Never paste customer names, health details or financial records into any other tool.", "ASD publishes separate guidance on using AI securely in a business."],
          ["Reporting", "If you click something suspicious or lose a device, tell the named contact straight away. Honest reports are never punished.", "Early reports shorten the time before a problem is assessed."],
        ],
      },
    },
    {
      h2: "Telling staff about monitoring",
      body: [
        "If you log web use, read email on business accounts, record call volumes, track vehicles or review file access, say so in the policy. Telling people is fair, and in some places it is required. The ACT has a Workplace Privacy Act 2011, and New South Wales has a Workplace Surveillance Act 2005, and both deal with notice before an employer monitors staff. Other states and territories have surveillance device laws that restrict listening to or recording private conversations, so check the rules where your staff work before you switch any monitoring on.",
        "The Privacy Act has an employee records exemption in section 7B(3), covering an employer's act or practice that is directly related to a current or former employment relationship and an employee record. Do not treat that as permission to monitor freely. Whether a particular log counts as an employee record, and whether other laws apply, is a question for a lawyer. A plain statement of what is monitored, why and who can see it is a safer habit either way.",
      ],
    },
    {
      h2: "Making it stick",
      body: [
        "Give the policy to every starter before they get access, collect a signature or a recorded acknowledgement and re-issue it when it changes. Pair it with a short conversation, because a page nobody discusses is rarely remembered. Review it yearly, and after any incident, so the wording keeps matching how people really work.",
      ],
    },
  ],
  checklistHeading: "Policy writing checklist",
  checklist: [
    "List the systems staff actually use: email, accounting, booking, file storage, phones and any AI tool.",
    "Name one person who owns the policy and one person staff report problems to.",
    "Write a clause on accounts that bans shared logins and says who may hold administrator rights.",
    "Write a clause on personal use that names what is allowed and what is not.",
    "State where customer data may be kept and where it must never be copied.",
    "Add an approved software and AI tools list, and say how a staff member requests a new tool.",
    "Describe any monitoring in plain words, and check state or territory workplace surveillance rules first.",
    "Say what happens after a breach of the policy, from a conversation up to formal action, in line with your employment advice.",
    "Collect a signature or recorded acknowledgement from every person before they get access.",
    "Review the policy each year and after any incident, and record the version and date.",
  ],
  faqs: [
    {
      q: "How long should an acceptable use policy be?",
      a: "One to two pages is enough for most small businesses. Cover accounts, devices, personal use, customer data, approved tools, monitoring and reporting, and keep each rule short enough to follow without reading the whole document twice.",
    },
    {
      q: "Do I have to tell staff I monitor their email?",
      a: "Telling staff is good practice and in some places it is a legal requirement. The ACT and New South Wales have specific workplace surveillance laws, so check the rules for where your staff work and get legal advice before relying on any exemption.",
    },
    {
      q: "Can I stop staff using their own accounts for work?",
      a: "Yes. ASD recommends a dedicated work account to separate business and personal activity, which also makes it easier to remove access when someone leaves. Put that rule in the policy and provide the work accounts.",
    },
    {
      q: "Is a signed policy enough to meet the Privacy Act?",
      a: "No. It is one organisational measure among several. APP 11 asks for reasonable security steps, including technical measures such as multi-factor authentication and updates, so the policy should sit alongside those controls.",
    },
  ],
  sources: [
    { label: "ASD: People, training and incident readiness, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/people-training-and-incident-readiness" },
    { label: "ASD: Securing accounts and identities, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
    { label: "ASD: Using AI securely in your business (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/using-ai-securely-in-your-business" },
    { label: "Privacy Act 1988, Schedule 1 APP 11 and section 7B(3) (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Workplace Privacy Act 2011 (ACT legislation register)", url: "https://www.legislation.act.gov.au/a/2011-4/" },
  ],
  related: ["/templates/password-and-mfa-policy-template", "/templates/byod-policy-template", "/templates/staff-cyber-security-training-checklist", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
