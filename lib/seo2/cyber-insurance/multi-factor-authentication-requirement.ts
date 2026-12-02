import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "multi-factor-authentication-requirement",
  label: "MFA requirement",
  title: "Cyber Insurance MFA Requirement: Answer It Truthfully",
  metaDescription: "Why cyber insurance proposal forms ask about multi-factor authentication, which accounts they mean, and how to answer honestly without risking a claim.",
  h1: "The cyber insurance MFA question: what insurers mean and how to answer",
  intro: [
    "Almost every cyber insurance proposal form asks whether you use multi-factor authentication (MFA), and the answer is often a condition of cover or of the price. Insurers ask because stolen or guessed passwords are the way into most small business email compromises, and a second factor stops most of those attempts. The question is rarely just yes or no, so the way you read it matters.",
    "This page explains the usual structure of the question, which accounts insurers are normally asking about, and what happens if you answer yes when the true answer is mostly. General information, not insurance or legal advice. Read your own form and policy wording, and ask your broker about anything unclear.",
  ],
  sections: [
    {
      h2: "What the question usually covers",
      body: [
        "Forms differ, but the MFA question is usually split. One part asks about email, particularly cloud email such as Microsoft 365 or Google Workspace, because email takeover is the start of invoice fraud. Another asks about remote access, such as a VPN or remote desktop. A third asks about administrator and privileged accounts. Some also ask about backup consoles, because attackers delete backups before encrypting data.",
        "Read each sub-question separately. A business can truthfully say yes to email and no to remote access, and a form that offers only one box is asking you to confirm every case it lists. If the wording says all users, partial coverage is not a yes.",
      ],
    },
    {
      h2: "Why a rushed yes is risky",
      body: [
        "An insurer relies on your proposal to price and accept the risk. If a statement you made turns out to be untrue, the insurer may seek to reduce or refuse a claim, and the duty of disclosure under the Insurance Contracts Act 1984 sits with you as the applicant. The Act says a person must disclose matters they know, or a reasonable person would know, are relevant to the insurer's decision.",
        "The practical failure is the owner who ticks yes because MFA is on for them, while two staff and a shared mailbox have never enrolled. After an incident, the investigation looks at the actual account that was compromised.",
      ],
    },
    {
      h2: "What a defensible yes looks like",
      body: [
        "Check the setting, not your memory. In Microsoft 365 and Google Workspace the admin console shows how many users have enrolled and whether MFA is enforced by policy. Take a dated screenshot or export. For other systems, write down who has MFA, which method they use and the date you checked.",
        "The Australian Signals Directorate's Essential Eight maturity model is a useful benchmark for what good looks like, because it names the accounts: online services holding sensitive data, third-party services, customer-facing services, and at higher levels privileged users and all users of systems. Our page on the [Essential Eight MFA control](/essential-eight/controls/multi-factor-authentication) walks through it.",
      ],
    },
    {
      h2: "If the honest answer is not yet",
      body: [
        "A no is not the end. Brokers see many partial answers, and a plan with a short date often keeps cover available, sometimes with a condition that MFA is in place within a stated number of days. Tell the broker the true position and the date you will finish, and ask for any condition in writing.",
        "Do the quick wins first: switch MFA on for email, then the accounting package and banking portal, then administrator logins. These need no purchase, only an hour of settings and a short briefing to staff.",
      ],
    },
    {
      h2: "Keep the evidence for a claim",
      body: [
        "Keep the proposal, the date you answered and the evidence behind each answer in one folder. If you make a claim, you will be asked about the account that was compromised, and the insurer may ask for sign-in logs. Cloud email providers keep these for a limited period, so export them early after an incident.",
      ],
    },
  ],
  checklistHeading: "Prepare to answer the MFA question",
  checklist: [
    "Read the exact wording of every MFA sub-question on the proposal form.",
    "Check the admin console for email and note how many users have MFA enforced.",
    "Enrol every user who is missing, including part-timers and shared mailbox owners.",
    "Turn on MFA for remote access and for every administrator account.",
    "Check whether your backup console and accounting package support MFA and switch it on.",
    "Take dated screenshots or exports as evidence.",
    "Write down any gap and the date you will close it.",
    "Tell your broker about partial coverage rather than rounding up to yes.",
    "File the proposal and the evidence together.",
    "Recheck the position before every renewal.",
  ],
  faqs: [
    { q: "Does text message MFA satisfy a cyber insurer?", a: "Most forms accept any second factor, but wording varies and some insurers prefer an authenticator app or a hardware key because text codes can be intercepted or phished. Check the definition in your form or ask your broker." },
    { q: "What if one staff member cannot use MFA?", a: "Do not answer yes for all users. Tell your broker about the exception, restrict that account's access and set a date to fix it. A disclosed exception is easier to defend than a statement discovered to be wrong after an incident." },
    { q: "Is MFA the only control insurers ask about?", a: "No. Forms commonly also ask about backups that are kept offline or immutable and tested, patching, endpoint protection, staff training and an incident response plan. MFA gets attention because it is cheap and effective." },
    { q: "Does having cyber insurance meet my Privacy Act obligations?", a: "No. Insurance may pay costs after an incident, but the Privacy Act requires reasonable steps to protect personal information and to notify eligible breaches regardless of whether you are insured." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD guidance on implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/cyber-insurance", "/essential-eight/controls/multi-factor-authentication", "/templates/incident-response-plan-template", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
