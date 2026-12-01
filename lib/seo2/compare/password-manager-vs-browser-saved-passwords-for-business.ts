import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "password-manager-vs-browser-saved-passwords-for-business",
  label: "Password manager or browser passwords",
  title: "Password Manager vs Browser Saved Passwords for Business",
  metaDescription: "Should staff save passwords in the browser or use a business password manager? Compare control, sharing, offboarding and recovery, and pick by team size.",
  h1: "Password manager or browser-saved passwords: what suits staff accounts?",
  intro: [
    "For a business, a managed password manager is the better fit once more than a handful of people share systems. Browser-saved passwords are convenient and free, but they sit with each person's profile, so the business has little say over how they are stored, shared or removed when someone leaves. Neither option helps if the account has no multi-factor authentication, which is the bigger protection.",
    "This page compares the two on control, sharing, offboarding and recovery, explains the rule behind each difference, and gives a pick by team size. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the guidance says",
      body: [
        "ASD's small business guidance on securing accounts and identities points to unique passphrases for each account, multi-factor authentication wherever it is offered, and a way for staff to manage many credentials without reusing them. Reuse is the habit that turns one leaked password into many compromised accounts.",
        "The Privacy Act adds a reason to care. APP 11 asks for reasonable steps to protect personal information, and a stolen staff login to a client system is one of the commonest routes to a breach. How you store and remove credentials is part of those steps.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Products differ, so check the features of the specific tool before you decide."],
      table: {
        caption: "Business password manager compared with browser-saved passwords",
        head: ["Question", "Business password manager", "Browser-saved passwords"],
        rows: [
          ["Who controls it", "The business, through an admin console and policies.", "Each person, through their own browser profile."],
          ["Sharing a login", "Shared vaults with access you can grant and remove.", "Usually through messages or a spreadsheet, which is weaker."],
          ["Leaving staff", "An admin removes access and rotates shared passwords.", "Passwords may stay on a personal device or synced profile."],
          ["Reuse checks", "Often flags weak, reused or exposed passwords.", "Varies by browser, and on a personal profile no one else sees it."],
          ["Recovery", "Defined recovery steps and an admin can help.", "Tied to the person's browser account."],
          ["Cost shape", "A per-user fee.", "No extra fee."],
          ["Good fit", "Teams sharing accounts, or handling client data.", "A sole trader with a few logins and a protected device."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "The difference is about who holds the keys. ASD's guidance on restricting administrative privileges says to limit who has powerful access and to remove it when it is no longer needed. A browser profile cannot enforce that for the business. An admin console can, which matters for shared accounts such as the bank, the domain registrar and the email admin.",
        "Offboarding is where the gap shows. A person who leaves with a synced browser profile may keep copies of passwords the business still uses. With a managed tool, access ends when the account is disabled, and shared credentials can be changed from one place. Under the notifiable data breaches scheme, a former staff member holding live logins is a risk you would have to explain.",
        "Neither option replaces multi-factor authentication. ASD lists it among the Essential Eight, and a stored password with no second factor still lets an attacker in when it is stolen. Turn it on for email, cloud storage and finance first, whatever you use to store the passwords.",
      ],
    },
    {
      h2: "A pick by team size",
      body: ["Choose by how many people share access and how sensitive the accounts are."],
      bullets: [
        "A sole trader: a browser manager on a locked device with a strong device login can be acceptable, with multi-factor authentication on email and banking.",
        "A team of 2 to 10 sharing accounts: a business password manager, with shared vaults for the accounts several people need.",
        "A team of 10 or more, or any size with client records: a business password manager with enforced multi-factor authentication and an admin who reviews access.",
        "A business with high staff turnover: a business password manager, since offboarding is the main risk.",
        "A business using personal devices: set a policy first, since a browser profile on a home computer is outside your control.",
      ],
    },
  ],
  checklistHeading: "How to roll it out",
  checklist: [
    "List the accounts staff use, and which of them are shared.",
    "Turn on multi-factor authentication for email, cloud storage, banking and the domain registrar first.",
    "Choose a business password manager with an admin console and shared vaults.",
    "Name an administrator and a backup administrator.",
    "Move shared logins into shared vaults and change those passwords.",
    "Ask staff to move work logins out of their browsers, then clear saved work passwords.",
    "Set a rule for new passwords: long, unique and generated by the tool.",
    "Write the offboarding steps, including removing vault access and rotating shared passwords.",
    "Store the recovery details for the manager somewhere safe and separate.",
    "Review who has access to which vault every quarter.",
  ],
  faqs: [
    {
      q: "Are browser-saved passwords unsafe?",
      a: "They can be reasonable on a protected device, but the business has no control over them. The weakness is management and offboarding more than the storage itself.",
    },
    {
      q: "What if the password manager is breached?",
      a: "Pick a provider that publishes its security approach, protect the vault with a strong passphrase and multi-factor authentication, and keep recovery details safe. No tool removes risk completely.",
    },
    {
      q: "Should staff use their personal password manager for work?",
      a: "It is better to give staff a business one. A personal tool leaves the business without access to shared logins when the person leaves.",
    },
    {
      q: "Does a password manager replace multi-factor authentication?",
      a: "No. Use both. Our guide to [multi-factor authentication](/essential-eight/controls/multi-factor-authentication) covers where to start.",
    },
  ],
  sources: [
    { label: "ASD: Securing accounts and identities (small business handbook)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
    { label: "ASD: Implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "OAIC: APP 11 Security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "ASD: Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/essential-eight/controls/multi-factor-authentication", "/essential-eight/controls/restricting-administrative-privileges", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
