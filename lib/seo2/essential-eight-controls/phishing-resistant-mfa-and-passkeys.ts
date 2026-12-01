import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";
const MFA = "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication";

const entry: Seo2Entry = {
  slug: "phishing-resistant-mfa-and-passkeys",
  label: "Phishing-resistant MFA and passkeys",
  title: "Phishing-Resistant MFA and Passkeys for Small Firms",
  metaDescription: "What ASD counts as phishing-resistant multi-factor authentication, where passkeys fit, and a staged rollout a small Australian business can finish in weeks.",
  h1: "Phishing-resistant MFA and passkeys: what ASD counts and how a small firm rolls it out",
  intro: [
    "Phishing-resistant multi-factor authentication is a sign-in method that cannot be handed to a fake website by a fooled user. ASD's guidance describes FIDO2 security keys, smart cards and passkeys built on the same standard as the main examples, and it treats text message codes, emailed codes and one-time codes typed from an app as weaker because a real-time fake page can relay them.",
    "The Essential Eight maturity model, in its November 2023 edition, asks for this stronger method from maturity level two for online services and systems. This page explains the definition, where passkeys sit, and a rollout order for a firm with no security staff. The basics of the control are on the [multi-factor authentication](/essential-eight/controls/multi-factor-authentication) page.",
  ],
  sections: [
    {
      h2: "Why a code can still be phished",
      body: [
        "A typical attack sends a staff member to a copy of the Microsoft or Google sign-in page. The person types the password and the six digit code, and the fake page passes both to the real service in seconds. The attacker is then signed in, and often keeps a session token that lets them stay in.",
        "Phishing-resistant methods close this gap by tying the sign-in to the genuine web address. A passkey or security key will not answer a request from a look-alike domain, so there is nothing for the person to hand over by mistake.",
      ],
    },
    {
      h2: "What ASD counts and what it does not",
      body: [
        "ASD's guidance on implementing multi-factor authentication sorts methods by how well they resist phishing. The list below is a summary, so check the current guidance because the examples are revised from time to time.",
      ],
      bullets: [
        "Counted as phishing-resistant: FIDO2 security keys, smart cards, and passkeys that use the FIDO standard, including those held on a phone or laptop.",
        "Not phishing-resistant: SMS and voice codes, emailed codes, time-based codes from an app, and push approvals that only ask the user to tap yes.",
        "Better than nothing: any second factor beats a password alone, which is why the first maturity level accepts the weaker group.",
      ],
    },
    {
      h2: "Where passkeys fit",
      body: [
        "A passkey is a FIDO credential stored on a device and unlocked by a fingerprint, face or device PIN. Synced passkeys follow the person across devices through their phone or password manager account, while device-bound passkeys and hardware keys stay on one device. Which kind you choose is a risk decision for the administrators and payment approvers in your business, and a simpler convenience decision for everyone else.",
        "Microsoft 365 and Google Workspace both support passkeys and security keys. Check that your accounting package, banking portal and domain registrar offer them too. If a service offers only codes, keep codes on and note the gap in your register.",
      ],
    },
    {
      h2: "A rollout order that suits a small team",
      body: [
        "Start with the people whose accounts can do the most damage: owners, administrators, whoever approves payments and whoever holds client records. Give each a hardware key or enrol a passkey on a managed phone. Buy two keys per person so that losing one is an inconvenience rather than a lockout.",
        "Then move the wider team. Switch on a passkey option for everyone, let people enrol for a few weeks, then set the service to require the strong method and remove the weaker ones. Removing the weaker methods matters, because an attacker who can still choose SMS at the prompt is not stopped by a passkey that sits beside it.",
        "Plan for the reset path. Write down how a person who loses a device proves who they are, who approves it and how the old credential is revoked. Attackers often go after the helpdesk or recovery step, so keep that process in writing and require a second person to approve resets for administrators.",
      ],
    },
    {
      h2: "What to record as evidence",
      body: [
        "Keep a register of each service, who must use MFA, the method required and the date you last checked. Take an export of the sign-in method report from your identity provider where one exists. The assessment process guide explains that assessors look for consistent implementation, so a report covering every user carries more weight than one screenshot.",
      ],
    },
  ],
  checklistHeading: "Roll out phishing-resistant MFA in six stages",
  checklist: [
    "List the services that hold client, financial or administrator access, ranked by damage if taken over.",
    "Check which of them support passkeys or security keys.",
    "Buy two hardware keys for each administrator and payment approver.",
    "Enrol those people first and test a sign-in on each device they use.",
    "Open passkey enrolment to all staff with a short instruction sheet and a deadline.",
    "Set each service to require the strong method and remove SMS and emailed codes.",
    "Write the recovery process, including who approves an administrator reset.",
    "Store spare keys and recovery codes offline with two named custodians.",
    "Record the method per service and the date checked in a one-page register.",
    "Revisit the register every quarter and when staff join or leave.",
  ],
  faqs: [
    { q: "Is a passkey the same as a password?", a: "No. A password is a secret the person types and can be tricked into giving away. A passkey is a cryptographic credential that stays on the device and only works for the genuine website, so it cannot be read out or typed into a fake page." },
    { q: "Do I need a hardware key for every employee?", a: "Not usually. The strongest case for hardware keys is administrators and people who approve payments. For most staff a passkey on a managed phone or laptop meets the phishing-resistant definition without extra purchases." },
    { q: "What happens if someone loses their phone?", a: "Plan for it before it happens. Keep a second enrolled method such as a spare key, have a written recovery process that verifies the person, and revoke the lost device straight away. Without this, the recovery step becomes the weak point." },
    { q: "Does this apply if I am below maturity level two?", a: "It is not required at level one, but it is a sensible target for your most powerful accounts now. Starting with administrators means you are partly there when you move to level two." },
  ],
  sources: [
    { label: "ASD, Implementing multi-factor authentication", url: MFA },
    { label: "ASD Essential Eight maturity model, multi-factor authentication requirements", url: MODEL },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
    { label: "ASD Small Business Cyber Security Handbook, securing accounts and identities", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/multi-factor-authentication", "/essential-eight/controls/separate-admin-accounts-setup", "/templates/password-and-mfa-policy-template", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
