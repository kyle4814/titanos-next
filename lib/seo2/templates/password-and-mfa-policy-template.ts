import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "password-and-mfa-policy-template",
  label: "Password and MFA policy template",
  title: "Password and MFA Policy Template for Small Business",
  metaDescription: "A password and multi-factor authentication policy template for Australian small business, built on ASD and NIST guidance: length, managers, MFA and exceptions.",
  h1: "A password and MFA policy template for Australian small business",
  intro: [
    "A good password policy today is shorter and simpler than the ones written ten years ago. Ask for long passwords, ban reuse, give people a password manager, switch on multi-factor authentication (MFA) wherever it exists and stop forcing regular changes and special-character rules. Both the Australian Signals Directorate (ASD) and the United States National Institute of Standards and Technology (NIST) point the same way.",
    "This template turns that guidance into clauses you can paste into your own policy, with the reasoning behind each so you can defend it to staff, insurers and clients. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Length beats complexity",
      body: [
        "ASD's small business handbook asks businesses to use a strong, unique password for every account where a passkey is not available, to make passwords as long as practical, and to use at least 15 characters where MFA cannot be used. ASD's personal handbook describes a good password as a random mix of unrelated words, which is easy to type and hard to guess.",
        "NIST Special Publication 800-63B, revision 4, is written for United States government digital services, but it is a useful benchmark. It requires a minimum of 15 characters when a password is the only factor and a minimum of eight when it is one part of MFA. It says services should allow at least 64 characters, should not impose composition rules such as mixing character types and should not require periodic changes, except when there is evidence of compromise. It also says passwords should be checked against a blocklist of common and breached values.",
        "The practical result is a policy that says: long, unique, never reused, changed only when you have a reason.",
      ],
    },
    {
      h2: "Password managers and shared accounts",
      body: [
        "Nobody can remember dozens of unique 15-character passwords, so the policy should provide a password manager and require its use. ASD notes that the manager itself needs a long unique master password plus MFA, since weak protection on the manager is like leaving the safe's code beside the door.",
        "Avoid shared logins where you can. Where a shared account is unavoidable, such as a social media page or a supplier portal, ASD advises keeping a record of who has access, reducing that access where possible and changing the login details when staff leave or change roles.",
      ],
    },
    {
      h2: "Which MFA to require",
      body: [
        "Not all second factors are equal. ASD lists these methods for small business and notes that an SMS or email code is the least secure because those accounts are easy to compromise.",
      ],
      table: {
        caption: "MFA methods from the ASD small business handbook and how to treat them in your policy",
        head: ["Method", "ASD's description", "Policy position"],
        rows: [
          ["Passkey", "More secure than a password and helps stop you logging in to a fake website", "Preferred wherever the service offers it"],
          ["Security key", "A physical token without a screen, plugged in or wireless", "Required for administrators if budget allows"],
          ["Authenticator app", "Generates a random one-time code", "The standard choice for everyone else"],
          ["Biometrics", "Face or fingerprint to unlock a device or app", "Fine for device unlock, as a second step"],
          ["SMS or email code", "The least secure option", "Allowed only where nothing better exists"],
        ],
      },
    },
    {
      h2: "Handling exceptions",
      body: [
        "Some systems cannot do MFA: an old accounting package, a printer login, a supplier portal. Do not leave this as an unwritten gap. Require each exception to be recorded with the system, the reason, the compensating step, such as a 15 character unique password stored in the manager, and a review date. ASD says to start with high-risk accounts: email, banking, cloud storage, accounting software and social media. Those get no exceptions without owner approval.",
      ],
    },
  ],
  checklistHeading: "Policy rollout checklist",
  checklist: [
    "Choose a business password manager and give every staff member a licence.",
    "Set the rule: at least 15 characters, unique to each account, generated or stored in the manager.",
    "Remove forced expiry and special-character rules from your systems where the setting allows it.",
    "Require MFA on email, banking, cloud storage, accounting software and social media first.",
    "Set a preferred order of MFA methods: passkey, security key, authenticator app, then SMS or email code.",
    "Protect the password manager with a long master password and MFA of its own.",
    "List every shared account, who has it and who owns it, and change the login when someone leaves.",
    "Keep an exceptions register for systems that cannot use MFA, each with a reason and a review date.",
    "Tell staff to change a password at once if they suspect it is compromised, and who to tell.",
    "Check MFA coverage each quarter and record the result.",
  ],
  faqs: [
    {
      q: "How long should a business password be?",
      a: "ASD says use at least 15 characters where MFA cannot be used, and make passwords as long as practical otherwise. NIST also sets 15 characters as the minimum for a password used alone, and eight where it is part of MFA.",
    },
    {
      q: "Should staff change passwords every 90 days?",
      a: "Current NIST guidance says not to require periodic changes, because forced rotation leads to predictable patterns. Change a password when there is evidence it has been compromised, and when staff leave or change roles in the case of shared logins.",
    },
    {
      q: "Is SMS two-factor better than nothing?",
      a: "Yes, it still stops a stolen password working on its own, but ASD lists it as the least secure method. Move to an authenticator app or passkey when the service allows it.",
    },
    {
      q: "Do these rules apply to a sole trader?",
      a: "The advice applies to any business. The Privacy Act may not bind a business with turnover of AU$3 million or less, but ASD's handbook is written for small business and the same habits protect your own accounts and your customers.",
    },
  ],
  sources: [
    { label: "ASD: Securing accounts and identities, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
    { label: "ASD: Use unique and strong passwords, personal cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/personal-cyber-security-handbook/use-unique-and-strong-passwords-where-the-use-of-passkeys-is-unavailable" },
    { label: "NIST SP 800-63B-4: Digital Identity Guidelines, Authentication and Authenticator Management", url: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
  ],
  related: ["/templates/acceptable-use-policy-template", "/essential-eight/controls/multi-factor-authentication", "/cyber-insurance/multi-factor-authentication-requirement", "/templates/new-starter-and-leaver-access-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
