import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "restricting-administrative-privileges",
  label: "Restricting administrative privileges",
  title: "Essential Eight: Restricting Administrative Privileges",
  metaDescription: "What the Essential Eight administrative privileges control asks at each maturity level, why shared admin accounts fail it, and how Windows LAPS helps.",
  h1: "Restricting administrative privileges: separate accounts, fewer admins, managed passwords",
  intro: [
    "An administrator account can change security settings, install software and read almost any file. If an attacker takes over an ordinary staff login, they get one person's access. If they take over an administrator login, they get the lot. The Essential Eight control on restricting administrative privileges is about making sure the powerful accounts are few, named, separate from daily work, and kept away from email and web browsing.",
    "This page covers what ASD says does and does not count, what each maturity level adds, and how a small business with a handful of computers can meet the level one rules. It follows [multi-factor authentication](/essential-eight/controls/multi-factor-authentication), which protects these same accounts at sign-in.",
  ],
  sections: [
    {
      h2: "What does not count",
      body: [
        "ASD's guidance lists four approaches that look like restriction but do not meet the intent, and in some cases raise risk. They are simply reducing the number of privileged accounts, using shared non-attributable privileged accounts, temporarily giving administrator rights to a normal user account, and placing standard user accounts in groups that carry administrator rights.",
        "That list catches the common small business set-up. A shared login called admin that the owner, the bookkeeper and the IT contractor all use cannot show who did what. A staff member who is made a local administrator for a month because one program needed it breaks the rule too, since the powerful rights sit on the same account used for email.",
      ],
    },
    {
      h2: "What ASD says to do instead",
      body: [
        "The guidance sets out four steps. Identify the tasks that need administrator rights. Validate which named staff members must perform them. Create a separate, attributable account for each of those people with the least privilege needed. Then revalidate on a regular basis, and also when someone changes duties, leaves or is involved in a security incident.",
        "The privileged account must not be the one used for daily work. ASD wants technical controls that stop privileged accounts reaching the internet, email and web services, with a narrow exception where cloud management needs it, limited to only what the duties require.",
      ],
    },
    {
      h2: "What each maturity level adds",
      body: ["Level one is within reach for a small business. Levels two and three assume dedicated administrative infrastructure and are usually met with a managed service provider."],
      table: {
        caption: "Administrative privilege requirements by maturity level, summarised from the ASD model (November 2023 edition)",
        head: ["Level", "Requirements added"],
        rows: [
          ["One", "Privileged access validated when first requested; dedicated privileged accounts used only for privileged duties; no internet, email or web access for them; separate privileged and unprivileged operating environments, with no logon from one to the other"],
          ["Two", "Privileged access disabled after 12 months unless revalidated, and after 45 days of inactivity; jump servers for administration; long, unique, unpredictable, managed credentials for break glass, local administrator and service accounts; privileged access and group changes centrally logged"],
          ["Three", "Access limited to only what is required; Secure Admin Workstations; just-in-time administration; memory integrity, Local Security Authority protection, Credential Guard and Remote Credential Guard enabled; log analysis extended to workstations and non-internet-facing servers"],
        ],
      },
    },
    {
      h2: "Local administrator passwords on every laptop",
      body: [
        "Level two names local administrator accounts specifically, and it is where small fleets are often weakest, because every laptop was built from the same image with the same local password. Microsoft's Windows LAPS feature rotates each device's local administrator password and stores it where authorised staff can retrieve it. It backs up to Microsoft Entra ID for Entra-joined devices, or to Active Directory for domain-joined ones, and cannot back up to both.",
        "Microsoft says Windows LAPS is available at no cost on supported Windows platforms, including Windows 11 and Windows 10 and Windows Server updates from 11 April 2023 or later, and that backing up to Entra ID needs an Entra ID Free licence or higher. It also notes that Windows 10 ended support on 14 October 2025, so Windows LAPS stays available only on Windows 10 devices that keep receiving updates, such as through Extended Security Updates.",
        "Removing local administrator rights from daily accounts is the bigger win. Once staff run as standard users, install requests go through one person, which gives you the validation record the model asks for.",
      ],
    },
  ],
  checklistHeading: "Restrict administrative privileges in nine steps",
  checklist: [
    "List every account with administrator rights, on devices, cloud services and the network.",
    "Write down which named person needs each right and for which task.",
    "Remove administrator rights from daily-use accounts and from shared logins.",
    "Create one separate administrator account per person who needs it, with no mailbox and no browsing.",
    "Block privileged accounts from the internet and email by policy, with a written exception for cloud admin portals.",
    "Rotate local administrator passwords with Windows LAPS or an equivalent tool.",
    "Keep break glass credentials long, unique and stored offline with two named custodians.",
    "Set a recurring revalidation date, at least every 12 months, and review whenever someone leaves.",
    "Log administrator sign-ins and group changes to a place the administrators cannot edit.",
  ],
  faqs: [
    { q: "Can the owner keep one admin account that also does email?", a: "Not if you want to meet level one. The model asks for a dedicated privileged account used solely for privileged duties, and for privileged accounts to be kept from email and web browsing. The owner can hold both a standard account and an administrator account." },
    { q: "Does a managed service provider's account count?", a: "Yes, as a privileged account, and it needs the same validation. Ask the provider for named individual accounts, MFA and a record of who has access, rather than a shared provider login." },
    { q: "What are break glass accounts?", a: "They are emergency administrator accounts kept for when normal access fails. The model asks that their credentials are long, unique, unpredictable and managed from level two, and that their use is logged." },
    { q: "Is just-in-time administration the same as temporary rights?", a: "No. ASD lists temporarily giving administrator rights to a user account as not meeting the intent. Just-in-time administration at level three means a controlled system grants time-limited elevation to a validated privileged account." },
  ],
  sources: [
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD, Restricting administrative privileges", url: "https://www.cyber.gov.au/publication/restricting-administrative-privileges" },
    { label: "Microsoft, Windows LAPS overview", url: "https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/multi-factor-authentication", "/essential-eight/controls/patching-operating-systems", "/templates/essential-eight-self-assessment-checklist"],
  updated: "2026-12-01",
};

export default entry;
