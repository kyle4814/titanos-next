import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "multi-factor-authentication",
  label: "Multi-factor authentication",
  title: "Essential Eight: Multi-Factor Authentication Explained",
  metaDescription: "What the Essential Eight multi-factor authentication control asks at each maturity level, where small businesses fall short and how to check your own accounts.",
  h1: "Essential Eight multi-factor authentication: what each maturity level asks",
  intro: [
    "Multi-factor authentication (MFA) is one of the eight mitigation strategies in the Australian Signals Directorate's Essential Eight. At the first maturity level it asks that MFA protects the online services holding your sensitive data, including your email and cloud accounts, plus customer-facing services that hold customer data. By the third level it asks for phishing-resistant methods almost everywhere, and for the sign-in events to be logged centrally.",
    "This page reads the control as ASD wrote it in the published maturity model, translates each level into the accounts a small business really has, and gives a checklist to find the gaps. It is one control of eight, so read it alongside the [other controls](/essential-eight/controls) and your own [self-assessment](/templates/essential-eight-self-assessment-checklist).",
  ],
  sections: [
    {
      h2: "What counts as multi-factor authentication",
      body: [
        "ASD defines MFA by its factors: something the user has and something the user knows, or something the user has that is unlocked by something they know or are, such as a phone passkey unlocked by a fingerprint. A password plus an emailed code is not two factors in the sense the model intends, because the code travels through an account that the password alone may already protect.",
        "Text message codes and authenticator app prompts meet the basic definition, which is why they satisfy the first maturity level. They can still be phished by a fake sign-in page that relays the code in real time, and that weakness is the reason the higher levels move to phishing-resistant methods.",
      ],
    },
    {
      h2: "What each maturity level asks",
      body: [
        "The model grades the control by the capability of the attacker you are defending against. Level one assumes opportunistic attackers using stolen or guessed credentials. Level two assumes attackers willing to invest more effort, and level three assumes attackers who can steal session tokens and defeat weak MFA.",
      ],
      table: {
        caption: "Multi-factor authentication requirements by maturity level, summarised from the ASD model",
        head: ["Level", "Who must use MFA", "Quality of MFA"],
        rows: [
          ["One", "Users of your online services that hold sensitive data, third-party services holding your sensitive data, and customer-facing services holding sensitive customer data", "Two factors as defined; phishing-resistant not yet required"],
          ["Two", "Level one, plus privileged and unprivileged users of systems", "Phishing-resistant for online services and systems; customers offered a phishing-resistant option; MFA events logged centrally"],
          ["Three", "Level two, plus users of data repositories", "Phishing-resistant for online services, customer services and systems"],
        ],
      },
    },
    {
      h2: "Where small businesses fall short",
      body: [
        "The usual gap is not the main email account, which most owners have protected. It is the long tail: the accounting package, the bank's business portal, the website admin login, the domain registrar, the shared mailbox that three staff use, and the supplier portal that holds client records. The model counts third-party services that hold your sensitive data, so a cloud tool you rent is in scope even though you do not run it.",
        "Shared accounts are the second gap. A login used by several people cannot be tied to one person's phone, so teams either switch MFA off or pass codes around in chat. Give each person their own account and use the tool's role permissions instead.",
        "The third gap is recovery. An attacker who cannot beat MFA will often target the reset path, so check which phone number and backup email can reset each critical account, and that nobody who has left the business is still listed.",
      ],
    },
    {
      h2: "Moving up from text codes",
      body: [
        "Phishing-resistant methods bind the sign-in to the real website, so a fake page cannot reuse them. The common forms are passkeys on a phone or laptop and hardware security keys. Microsoft 365 and Google Workspace both support them, and most business banking portals now offer at least an app-based option.",
        "A staged approach works for a small team. First, turn on MFA everywhere it is missing, using an authenticator app rather than text where the service allows it. Second, move administrators and anyone who handles payments or client records to passkeys or hardware keys. Third, set the service to require the stronger method and remove the weaker ones.",
      ],
    },
    {
      h2: "Evidence you should be able to show",
      body: [
        "An assessor, an insurer or a client will ask how you know, and a screenshot of one account is not evidence for all of them. Keep a short register: each online service, who has access, which MFA method it uses and the date you last checked. Export the sign-in method report from your identity provider where one exists.",
        "If a service cannot do MFA at all, note it as an exception with the compensating control, such as restricting it to one named person on a managed device, and record a date to replace it.",
      ],
    },
  ],
  checklistHeading: "Check your multi-factor authentication in 45 minutes",
  checklist: [
    "List every online service that holds client, staff or financial data, including those you only rent.",
    "Mark which of them have MFA switched on for every user, not just the owner.",
    "Turn on MFA for email first, then the accounting package, banking portal, website admin and domain registrar.",
    "Replace any shared logins with one account per person.",
    "Choose an authenticator app or passkey over text messages wherever the service offers it.",
    "Move administrators and anyone approving payments to passkeys or hardware keys.",
    "Check the recovery phone number and backup email on each critical account.",
    "Remove access for staff and contractors who have left.",
    "Record each service, its MFA method and the check date in a one-page register.",
    "Diarise a quarterly review and a re-check whenever someone joins or leaves.",
  ],
  faqs: [
    { q: "Is a text message code good enough for the Essential Eight?", a: "A text message code meets the basic two-factor definition and so meets maturity level one. At level two the model asks for phishing-resistant MFA for online services and systems, which a text code is not, so plan to move to passkeys, hardware keys or number-matching authenticator methods your service describes as phishing-resistant." },
    { q: "Do I need MFA on accounts that only hold non-sensitive data?", a: "Level one asks for MFA on third-party services holding non-sensitive data only where it is available. It is a lower priority than services holding client or financial data, but switching it on takes minutes and removes an easy way into your wider accounts." },
    { q: "Does a sole trader need MFA at all?", a: "The Essential Eight is guidance, not law, and it applies to a sole trader as much as to a larger firm. If you hold personal information, the Privacy Act security obligation in Australian Privacy Principle 11 expects reasonable steps, and MFA is one of the cheapest steps with the largest effect." },
    { q: "How do I roll MFA out to staff who resist it?", a: "Start with the accounts that can move money or expose client records, explain that the goal is protecting their own logins, and use an authenticator app or passkey so there is no text message cost or phone signal problem. Set a firm date and switch the requirement on in the service rather than relying on each person to opt in." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, requirements for each level", url: MODEL },
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD guidance on implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "OAIC, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/essential-eight/controls", "/templates/essential-eight-self-assessment-checklist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
