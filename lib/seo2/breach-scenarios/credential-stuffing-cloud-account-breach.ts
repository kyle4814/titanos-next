import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "credential-stuffing-cloud-account-breach",
  label: "Credential stuffing on cloud accounts",
  title: "Credential Stuffing Breach: Reused Passwords and Logs",
  metaDescription: "Attackers logged into your cloud accounts with passwords stolen elsewhere. Which logs to check, how to scope the access and when it is a notifiable breach.",
  h1: "Attackers used reused passwords to get into your cloud accounts",
  intro: [
    "Credential stuffing is the automated trying of email and password pairs, leaked from other services, against your logins. Nobody has to break into your systems: they sign in as a real user. If your staff reuse passwords and a cloud account has no second factor, a successful sign-in looks normal in the logs unless you know what to look for.",
    "A successful stuffing attack is unauthorised access, so you must assess whether personal information was reached. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Recognise the pattern",
      body: [
        "Signs include a burst of failed sign-ins across many accounts from a small set of addresses, followed by a few successes; sign-ins from unexpected countries or hosting providers; and users reporting multi-factor prompts they did not request.",
        "Check which accounts succeeded. Those are your starting point, and each one's permissions define how far the attacker could go.",
      ],
    },
    {
      h2: "Contain the accounts",
      body: [
        "Force a password reset on the affected accounts and revoke all sessions and app tokens. Turn on multi-factor authentication for any account without it. Prefer authenticator apps or hardware keys over text messages where you can.",
        "Reset the same password anywhere else it was used, and ask staff to check whether personal accounts shared the password. A password manager makes unique passwords practical.",
      ],
    },
    {
      h2: "Which logs to check",
      body: [
        "Each platform keeps a different record. Collect them early, because many keep data for only a short period.",
      ],
      bullets: [
        "Identity provider or sign-in logs: time, address, location, device and result of each login.",
        "Email audit logs: mailbox access, rule creation, forwarding and message downloads.",
        "File storage logs: file views, downloads, sharing link creation and bulk exports.",
        "Accounting, CRM and payroll audit trails: record exports, report runs and changed bank details.",
        "Admin logs: new users, role changes and API keys created.",
      ],
    },
    {
      h2: "Scope and decide",
      body: [
        "For each compromised account, list what it could open and what the logs show it did. A sign-in with no data viewed is different from a bulk export. If the logs cannot show what happened, the cautious position is to assume access to everything the account could reach.",
        "Then apply the serious harm test from the Privacy Act. If harm is likely and cannot be removed, notify the affected people and the Office of the Australian Information Commissioner (OAIC). Our [notifiable data breach explainer](/questions/what-is-a-notifiable-data-breach) sets out the steps and the 30 day assessment period. The notification duty binds APP entities, which generally means businesses with annual turnover above AU$3 million, health service providers and a few other groups. Smaller businesses outside it can still use the same test as a sound way to decide whether to tell their customers.",
      ],
    },
    {
      h2: "Make the next attempt fail",
      body: [
        "Multi-factor authentication stops most stuffing attempts even when the password is known. Add sign-in alerts, block legacy protocols, and review who needs access. The ASD Essential Eight treats MFA as a core control, covered in our [multi-factor authentication page](/essential-eight/controls/multi-factor-authentication).",
      ],
    },
  ],
  checklistHeading: "Credential stuffing response checklist",
  checklist: [
    "Identify which accounts had successful suspicious sign-ins.",
    "Force password resets and revoke sessions and tokens on those accounts.",
    "Turn on MFA for every account that lacks it.",
    "Export sign-in, email, file and admin logs before retention expires.",
    "Check for new forwarding rules, sharing links and API keys.",
    "List what each compromised account could access.",
    "Establish from the logs what was viewed or downloaded.",
    "Apply the serious harm test and record the reasons.",
    "Notify affected people and the OAIC if the breach is notifiable.",
    "Roll out a password manager and sign-in alerts.",
  ],
  faqs: [
    { q: "Was our system hacked if the attacker had the right password?", a: "Your own systems may not have been broken, but the access was still unauthorised. If personal information was reached, it can be an eligible data breach regardless of how the attacker got the password." },
    { q: "Will a strong password protect us?", a: "A strong password helps only if it is unique. Credential stuffing relies on reuse across services, so a long password used in two places is still exposed. MFA is the control that blunts it." },
    { q: "What if we have no logs?", a: "Record that in your assessment. Without logs you may have to assume the account's whole reach was accessed. Turning on audit logging and keeping it longer is a priority fix." },
    { q: "Where do I report it?", a: "Report through ReportCyber. Notify the OAIC and affected individuals if the breach is notifiable." },
  ],
  sources: [
    { label: "ACSC, multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "ACSC, report and recover: ReportCyber", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/essential-eight/controls/multi-factor-authentication", "/templates/password-and-mfa-policy-template", "/data-breach/phishing-mailbox-takeover-breach", "/questions/how-do-i-know-if-my-email-has-been-hacked", "/scan"],
  updated: "2026-12-01",
};

export default entry;
