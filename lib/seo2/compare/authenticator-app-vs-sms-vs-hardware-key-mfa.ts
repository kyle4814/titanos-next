import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "authenticator-app-vs-sms-vs-hardware-key-mfa",
  label: "Authenticator app, SMS or hardware key MFA",
  title: "Authenticator App vs SMS vs Hardware Key for MFA",
  metaDescription: "Hardware keys resist phishing best, authenticator apps beat SMS codes, and any MFA beats none. See how the three compare and which suits your business.",
  h1: "Authenticator app, SMS code or hardware key: which MFA should you use?",
  intro: [
    "Use a hardware security key or passkey for administrators and email accounts, an authenticator app for everyone else, and SMS codes only where nothing better is offered. Any multi-factor authentication is far better than a password alone, so the aim is to use the strongest method each account supports, not to delay until you can afford the best.",
    "This page compares the three, explains the rule behind each difference using ASD's guidance, and gives a pick by business type. General information, it cannot promise an account will never be taken over.",
  ],
  sections: [
    {
      h2: "What ASD says about the options",
      body: [
        "ASD's guidance on implementing multi-factor authentication ranks methods by how well they resist attack. It describes phishing-resistant methods, such as security keys and passkeys, as the strongest, because the credential is bound to the genuine site and cannot be handed to a fake one. It describes SMS and voice codes as the weakest form of multi-factor authentication, since they can be intercepted or redirected, for example by moving a phone number to a new SIM.",
        "ASD's Essential Eight maturity model makes the same shift. Its higher maturity levels ask for phishing-resistant multi-factor authentication, not just any second factor.",
      ],
    },
    {
      h2: "The three methods side by side",
      body: ["All three are better than a password only."],
      table: {
        caption: "Authenticator app, SMS code and hardware key compared",
        head: ["Question", "SMS code", "Authenticator app", "Hardware key or passkey"],
        rows: [
          ["How it works", "A code is texted to your phone number.", "An app on your phone generates a changing code, or you approve a prompt.", "A physical key or device-bound passkey proves you are at the real site."],
          ["Weak point", "Number porting, SIM swap and message interception.", "Can be fooled by a fake login page that collects the code in real time.", "Loss of the key, so you need a backup method."],
          ["Phishing resistance", "Low.", "Medium. Code-based methods can still be relayed by a fake site.", "High."],
          ["Cost to the business", "No extra hardware.", "No extra hardware, apps are free to use.", "Keys must be bought, and each person needs a spare."],
          ["Ease of rollout", "Easiest. Staff already have phones.", "Easy with a short guide.", "Needs planning, support for each device and a recovery process."],
          ["Works without phone signal", "No.", "Yes.", "Yes."],
          ["Best used for", "Last resort where no other option exists.", "Most staff and most services.", "Administrators, finance and email accounts."],
        ],
      },
    },
    {
      h2: "Why the rule differs by method",
      body: [
        "A password and a texted code both reach the user through channels an attacker can attempt to trick or intercept. A phishing-resistant method changes that rule: the cryptographic response includes the web address, so a fake site gets nothing usable. That is why ASD places it at the top, and why a push approval on an authenticator app can still be abused by repeated prompts until a tired user taps accept.",
        "Number matching and similar prompts reduce that risk but do not remove it. Where a service offers a choice, prefer the option that does not rely on the user to spot a fake.",
      ],
    },
    {
      h2: "Pick by business type",
      body: ["Mix methods by risk. The accounts that can move money or reset other accounts matter most."],
      bullets: [
        "A sole trader: an authenticator app on every account that offers one, and a hardware key or passkey on the email account that resets all the others.",
        "A small office: authenticator apps for staff, hardware keys for owners, administrators and whoever approves payments.",
        "A business with staff who share a device: hardware keys suit shared kiosks better than a personal phone.",
        "A clinic or firm holding sensitive records: hardware keys for anyone with broad access, and a written recovery process.",
        "Remote workers with unreliable mobile coverage: avoid SMS as the only method.",
      ],
    },
  ],
  checklistHeading: "Rolling out MFA in a sensible order",
  checklist: [
    "List the accounts that can reach money, customer records or other accounts, and start there.",
    "Turn on MFA for email first, since email resets everything else.",
    "Use a hardware key or passkey for administrators wherever the service supports one.",
    "Use an authenticator app for the rest of the staff.",
    "Keep SMS only where no better option exists, and note each such account.",
    "Give every key holder a spare key and store it safely.",
    "Write down a recovery process that checks identity without relying on the lost factor.",
    "Review the setting for every account after a staff change and once a year.",
  ],
  faqs: [
    {
      q: "Is SMS better than nothing?",
      a: "Yes. ASD still treats SMS as multi-factor authentication. It is the weakest of the three, so move to a stronger method when one is available.",
    },
    {
      q: "Do hardware keys work with every service?",
      a: "No. Support depends on the service. Check each one, and keep a second method registered as a backup.",
    },
    {
      q: "What if a staff member loses their key?",
      a: "Use the spare or the backup method, then remove the lost key from the account. Plan this before it happens.",
    },
    {
      q: "Does MFA count toward Essential Eight?",
      a: "Yes. It is one of the eight strategies. See our [Essential Eight controls](/essential-eight/controls/multi-factor-authentication) for the maturity levels.",
    },
  ],
  sources: [
    { label: "ASD: Implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Small business cyber security handbook, securing accounts and identities", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
  ],
  related: ["/essential-eight/controls/multi-factor-authentication", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/compare/one-off-audit-vs-monthly-monitoring", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
