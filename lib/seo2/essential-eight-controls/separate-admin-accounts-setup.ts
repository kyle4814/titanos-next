import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "separate-admin-accounts-setup",
  label: "Separate admin accounts setup",
  title: "Setting Up Separate Admin Accounts: A Practical Guide",
  metaDescription: "Step by step setup of separate administrator accounts that are not used every day, for Microsoft 365, Google Workspace and Windows, matched to ASD guidance.",
  h1: "Setting up separate admin accounts that are not used every day",
  intro: [
    "The practical fix for most administrator risk is to give each person who needs administrator rights a second account used only for administration, and to take those rights away from their daily login. ASD's Essential Eight describes privileged accounts that are kept apart from email and web browsing, and the maturity model's November 2023 edition asks that they are validated and reviewed.",
    "This page is about the setup itself: what to create, what to name it, which rights to give it and how to sign in without undoing the separation. The reasoning behind the control is on the [restricting administrative privileges](/essential-eight/controls/restricting-administrative-privileges) page, and the sign-in protection that goes with it is covered under [phishing-resistant MFA](/essential-eight/controls/phishing-resistant-mfa-and-passkeys).",
  ],
  sections: [
    {
      h2: "The shape of the setup",
      body: [
        "Each administrator ends up with two identities. The daily account has a mailbox, uses the web and has ordinary permissions. The admin account has the elevated role, no mailbox, no licence for email or chat, and is used only when a task needs the rights. If the daily account is phished, the attacker lands in an account that cannot change security settings.",
        "Shared administrator logins such as a generic admin address do not meet the intent, because nobody can be held to account for what they do. One named person owns one admin account.",
      ],
    },
    {
      h2: "Create the account in each system",
      body: [
        "In Microsoft 365, create a cloud-only user, assign it only the roles the work needs, and avoid the Global Administrator role unless the task really requires it. Microsoft's guidance is to keep the number of Global Administrators small and to give narrower roles for routine jobs. Do not assign a mailbox licence to the account.",
        "In Google Workspace, create a separate user and assign a limited admin role through the admin roles screen rather than making it a super administrator. Keep at least two super administrators for the account as a whole, so one lost device does not lock you out.",
        "On Windows, a local or domain administrator account is used when a prompt appears, and it should have its own name, not the user's name with a suffix that is easy to guess. For a small fleet with no domain, standard users plus a prompt for a separate administrator login is the same pattern.",
      ],
    },
    {
      h2: "Rules the admin account must follow",
      body: [
        "ASD's guidance says privileged accounts should not read email, browse the web or open attachments. Treat the admin account as a tool that has a single job. Sign in from a device that is kept up to date, finish the task and sign out.",
        "Give the account a long unique passphrase held in a password manager, and require a phishing-resistant method if the service supports one. Block the account from signing in from outside Australia and from unmanaged devices where the platform allows it, since you gain protection at no cost.",
      ],
      bullets: [
        "No mailbox, calendar or chat licence on the admin account.",
        "No use for browsing, downloads or reading messages.",
        "Named owner, written reason for each role and a review date.",
        "Sign-in alerts sent to someone other than the account owner.",
      ],
    },
    {
      h2: "Common mistakes",
      body: [
        "The most frequent error is creating the account and then using it for everything because switching is annoying. Reduce the friction rather than abandon the control: keep the admin credentials in a password manager that autofills only on the admin portal and use a separate browser profile so you do not mix sessions.",
        "The second is leaving daily accounts in admin groups after the new account exists. Check the group membership of every daily account and remove it. The third is forgetting the account when the person leaves, so add admin account removal to your leaver checklist.",
      ],
    },
    {
      h2: "Reviewing and proving it",
      body: [
        "Keep a register of each administrator account, owner, roles and the date of the last review. The maturity model asks that requests for privileged access are validated when first requested and that access is revalidated annually, with accounts that are not needed disabled. Export the role assignments from your identity provider on the review date and keep the file as evidence.",
      ],
    },
  ],
  checklistHeading: "Set up separate admin accounts",
  checklist: [
    "List every person who currently has administrator rights in any system.",
    "Decide which of them need elevated rights, and for which tasks.",
    "Create one named admin account per person, with no mailbox or chat licence.",
    "Assign the narrowest role that does the job, and reserve the top role for two people at most.",
    "Remove admin rights from the daily account of each person.",
    "Protect the admin accounts with phishing-resistant MFA and a unique passphrase.",
    "Use a separate browser profile or device session for admin work.",
    "Send sign-in alerts for admin accounts to a second person.",
    "Add admin account removal to the leaver checklist.",
    "Review the register and role assignments every 12 months, and when anyone changes role.",
  ],
  faqs: [
    { q: "Do I need a separate account if I am the only person in the business?", a: "Yes, it is still worth doing. A sole trader's daily login is the one most likely to be phished, and an attacker inside an administrator account can lock you out of everything. A second account used only for settings costs nothing." },
    { q: "Can the admin account have a mailbox?", a: "ASD advises that privileged accounts should not be used to read email. Without a mailbox the account cannot receive a phishing message at all. If a service needs an address for recovery, use an alias that goes to a separate mailbox." },
    { q: "How many global administrators is sensible?", a: "Microsoft's guidance is to keep the number small and use narrower roles for routine work. For a small firm two named people plus a stored emergency account is a common pattern. Record who they are and why." },
    { q: "Does my IT provider count as the administrator?", a: "A provider's staff are administrators in practice, so the same rules apply to them. Ask for named accounts rather than a shared login, and for a list of who holds which role." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, restrict administrative privileges", url: MODEL },
    { label: "ASD, Restricting administrative privileges", url: "https://www.cyber.gov.au/publication/restricting-administrative-privileges" },
    { label: "ASD Small Business Cyber Security Handbook, restrict and monitor access", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/restrict-and-monitor-access" },
    { label: "ASD Small Business Cyber Security Handbook, securing accounts and identities", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/restricting-administrative-privileges", "/essential-eight/controls/phishing-resistant-mfa-and-passkeys", "/templates/new-starter-and-leaver-access-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
