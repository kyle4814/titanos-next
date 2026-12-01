import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "essential-eight-for-google-workspace-businesses",
  label: "Google Workspace businesses",
  title: "Essential Eight for Google Workspace Businesses",
  metaDescription: "Which Essential Eight controls Google Workspace can support, from 2-Step Verification and Context-Aware Access to Chrome policies, and the gaps it leaves open.",
  h1: "Essential Eight for Google Workspace businesses: what the Admin console covers",
  intro: [
    "A business that runs on Google Workspace has fewer machines to patch and fewer Office files to worry about than one built on Windows servers, but the Essential Eight still applies. Workspace gives you strong tools for accounts and the browser: 2-Step Verification with security keys and passkeys, Context-Aware Access policies, and cloud-managed Chrome. It gives you little for the laptops themselves, and that is where most of the remaining controls live.",
    "This page maps Google's own documentation to the eight controls in ASD's maturity model, notes which features depend on your edition, and lists the gaps you need to cover another way. It is a companion to the page for [Microsoft 365 businesses](/essential-eight/controls/essential-eight-for-microsoft-365-businesses) and the [maturity level one checklist](/essential-eight/controls/maturity-level-one-checklist).",
  ],
  sections: [
    {
      h2: "Sign-in: 2-Step Verification and passkeys",
      body: [
        "Google describes security keys as the most secure form of 2-Step Verification and says they protect against phishing, which is the quality ASD asks for at maturity level two. A hardware key or the phone's built-in security key both qualify under Google's wording. If an administrator enables skipping the password, users can sign in with a passkey that combines both factors using a phone, a security key or the computer's screen lock.",
        "Google's page ranks the alternatives: the Google prompt and authenticator app codes are good choices, and text messages are discouraged because they rely on external carrier networks and might be intercepted. That fits ASD's model, where codes may meet level one but are not phishing-resistant. We did not verify whether the Admin console can require security keys only for all users, so check that setting in your own console before promising it.",
        "Google also says it is enforcing 2-Step Verification for administrator accounts. Level one still asks for MFA across your other online services, so the accounting, banking and registrar logins sit outside Workspace and need their own check.",
      ],
    },
    {
      h2: "Context-Aware Access depends on your edition",
      body: [
        "Context-Aware Access lets you set access rules by user identity, location, IP address and device security status, such as allowing Drive only from encrypted company devices. Google lists the supported editions as Frontline Standard and Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials Plus and Cloud Identity Premium. The Business Starter, Standard and Plus editions are not on that list, so a small business on those plans cannot assume it.",
        "Device-based rules need Chrome with the Endpoint Verification extension on desktops, and Google states that other browsers such as Safari, Edge and Firefox cannot verify device security and will block access. One practical gotcha is that policies applied to Drive also apply to background tools such as enterprise backup, so allow the tool's address range or exempt its service account.",
      ],
    },
    {
      h2: "Chrome and device controls",
      body: [
        "Chrome Enterprise Core lets you manage Chrome from the Admin console across Windows, Mac, Linux, iOS and Android at no additional cost, per Google's page. You can enforce more than 100 Chrome policies, block suspicious extensions, and report each browser's version, extensions and enforced policies. That supports the user application hardening requirement that browser settings cannot be changed by users, and the browser half of patch applications through the version report.",
        "Google endpoint management is available across the Business editions as well. Basic mobile management is on by default and can set password rules and wipe a work account, while advanced management adds remote device wipe and iOS app management. For computers you can block devices and sign users out remotely. None of this is operating system patching or application control.",
      ],
      table: {
        caption: "Essential Eight controls and what the Google pages we read support",
        head: ["Control", "Workspace support", "Gap to cover"],
        rows: [
          ["Multi-factor authentication", "2-Step Verification, security keys, passkeys", "Third-party services outside Workspace"],
          ["User application hardening", "Cloud-managed Chrome policies and extension blocking", "Office suites and PDF software on the device"],
          ["Patch applications", "Chrome version reporting", "Every other application on the laptop"],
          ["Patch operating systems", "No feature stated on the pages we read", "Operating system update management"],
          ["Application control", "Extension blocking in Chrome only", "Execution control on Windows and macOS"],
          ["Restrict Office macros", "Not applicable inside Google Docs", "Policy if staff open Office files"],
          ["Restrict administrative privileges", "We did not verify role controls", "Admin account design and review"],
          ["Regular backups", "We did not verify any Workspace feature", "A backup that meets the access rules"],
        ],
      },
    },
    {
      h2: "What this means for a small Google business",
      body: [
        "You can reach level one on the account-facing controls with edition-independent settings, but device-facing controls need other tools. Choose a patch and application control approach for your Windows or Mac laptops, and check Google's current documentation for any update controls it offers, since we did not verify them.",
        "Backups need a separate answer. ASD's rules about who can alter backups apply to your data wherever it lives, and the [regular backups page](/essential-eight/controls/regular-backups-essential-eight) explains how a restore test is judged.",
      ],
    },
  ],
  checklistHeading: "Google Workspace Essential Eight review",
  checklist: [
    "Open the Admin console and confirm which edition you hold, then check it against the Context-Aware Access list.",
    "Enforce 2-Step Verification for every user, starting with administrators and anyone who handles money or client records.",
    "Register a security key or passkey for each administrator and keep a spare in a safe place.",
    "Steer users to a security key, Google prompt or authenticator app rather than text message codes.",
    "Enrol Chrome in Chrome Enterprise Core and enforce the browser policies you need.",
    "Block or allowlist extensions and read the browser report for old versions.",
    "Turn on advanced mobile management for phones that open business data.",
    "If your edition supports it, create a Context-Aware Access rule for Drive and test it with your backup tool.",
    "Write down how laptop patching, application control and backups are handled outside Workspace.",
    "Record each decision and screenshot so an assessor can see it.",
  ],
  faqs: [
    { q: "Does Google Workspace meet the Essential Eight by itself?", a: "No. It supports multi-factor authentication and parts of browser hardening, but the Essential Eight covers operating system patching, application control and backups that Workspace documentation does not claim to deliver. Treat it as one tool inside a wider plan." },
    { q: "Are security keys or passkeys enough for phishing-resistant sign-in?", a: "Google says security keys protect against phishing, and passkeys can combine both factors. ASD's level two wording asks for phishing-resistant MFA for online services, so keys and passkeys are the methods to aim for rather than text codes." },
    { q: "Can we use Context-Aware Access on Business Standard?", a: "Google's supported editions list for the feature does not include the Business editions, so check your edition against the list on Google's page before you plan around it. Enterprise Essentials Plus and Cloud Identity Premium are on the list." },
    { q: "Do we still need Office macro controls?", a: "Only if staff open Office files. Macro controls matter for Word and Excel files that arrive by email, so if your team still downloads and opens them, apply ASD's macro requirements on the devices where they open." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: MODEL },
    { label: "Google Workspace Admin Help: Protect your business with 2-Step Verification", url: "https://knowledge.workspace.google.com/admin/security/protect-your-business-with-2-step-verification" },
    { label: "Google Workspace Admin Help: Protect your business with Context-Aware Access", url: "https://knowledge.workspace.google.com/admin/security/protect-your-business-with-context-aware-access" },
    { label: "Google Workspace Admin Help: Manage devices with Google endpoint management", url: "https://knowledge.workspace.google.com/admin/devices/overview-manage-devices-with-google-endpoint-management" },
    { label: "Chrome Enterprise Help: Set up Chrome Enterprise Core", url: "https://support.google.com/chrome/a/answer/9116814" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/multi-factor-authentication", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
