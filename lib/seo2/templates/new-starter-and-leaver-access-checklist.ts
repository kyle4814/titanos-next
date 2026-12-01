import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "new-starter-and-leaver-access-checklist",
  label: "New starter and leaver access checklist",
  title: "New Starter and Leaver Access Checklist for Small Business",
  metaDescription: "A new starter and leaver access checklist for Australian small business: accounts, MFA enrolment, device return, access removal and the evidence to keep.",
  h1: "A new starter and leaver access checklist for Australian small business",
  intro: [
    "Most of the access a business loses control of is lost in two moments: when someone joins and gets more than they need, and when someone leaves and keeps what they had. A written checklist for both, signed off by a named person on the day, closes both gaps. It also produces dated evidence that you took reasonable steps to protect personal information.",
    "This page gives you the starter list, the leaver list, a system-by-system table and the legal points that matter, including the Privacy Act's treatment of unauthorised access and employee records. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why both ends matter",
      body: [
        "ASD's small business handbook tells businesses to give staff only the access they need to do their job, to create individual accounts wherever possible, to remove access promptly when staff leave and to change login details when staff leave or change roles. It also says to review access permissions regularly, especially when people change roles, leave or are involved in an incident.",
        "The legal stakes sit in Part IIIC of the Privacy Act. Under section 26WE, unauthorised access to personal information that a reasonable person would conclude is likely to cause serious harm is an eligible data breach. A former staff member who still has working logins and uses them is unauthorised access in just that sense, so a missed removal step can turn into a notification duty.",
      ],
    },
    {
      h2: "System by system",
      body: [
        "Run the table below as a living record, with a date and initials beside each step. The details differ by tool, but the pattern is constant: create what is needed, enrol the second factor and remove everything the same day on exit.",
      ],
      table: {
        caption: "Starter and leaver actions by system, with the evidence to keep",
        head: ["System", "On starting", "On leaving", "Evidence"],
        rows: [
          ["Email and calendar", "Create an individual mailbox, enrol MFA", "Block sign-in, revoke sessions, set forwarding or an out-of-office, then archive", "Admin log entry and date"],
          ["File storage and shared drives", "Add to the folders the job needs, nothing more", "Remove from all shares, transfer ownership of files they created", "Sharing report before and after"],
          ["Accounting, CRM and booking tools", "Assign the lowest role that works", "Delete or disable the user, reassign open items", "Screenshot of the users list"],
          ["Shared accounts and social media", "Add only if the role needs it", "Change the login and the recovery details", "Entry in the shared account register"],
          ["Laptop, phone and keys", "Record serial number, encryption and screen lock", "Collect, reset and record the return date", "Signed asset sheet"],
          ["Password manager", "Create a licence, set a unique master password and MFA", "Transfer any shared vault items, then close the licence", "Vault audit entry"],
        ],
      },
    },
    {
      h2: "Employee records and privacy",
      body: [
        "Your own records about the person, such as pay, leave and performance, are employee records. Section 7B(3) of the Privacy Act exempts an employer's act or practice directly related to a current or former employment relationship and an employee record. That exemption does not stop the Act applying to the customer and client information that the person could reach, and it is not a reason to skip the checklist. How long you keep the leaver file is a separate question, covered in our [retention schedule template](/templates/data-retention-and-destruction-schedule-template).",
      ],
    },
    {
      h2: "Sudden departures and role changes",
      body: [
        "Not every exit is planned. If someone is dismissed or walks out, a named person removes access first and talks second. Keep a short list of the five accounts that matter most, usually email, file storage, accounting software, the password manager and social media, so they can be closed within minutes. Role changes need the same discipline, because accumulated access is how a person who moved from sales to admin ends up with rights to both.",
      ],
    },
  ],
  checklistHeading: "Starter and leaver checklist",
  checklist: [
    "Before day one, create an individual account for each system the role needs, with the lowest permission level that works.",
    "On day one, enrol multi-factor authentication and the password manager before the person touches customer data.",
    "Record the serial number of each device issued and confirm encryption and screen lock are on.",
    "Give the person the acceptable use policy and keep a signed or recorded acknowledgement.",
    "On the day of leaving, block email sign-in and revoke active sessions on all accounts.",
    "Remove the person from file shares, applications and any third-party tools, and transfer ownership of their files.",
    "Change the login and recovery details on every shared account they used.",
    "Collect all devices, keys, cards and paper files, then reset the devices and record the return.",
    "Check the sharing and admin logs a week later to confirm no access remains and no unusual activity occurred.",
    "File the dated checklist with the staff record, and keep it for as long as your retention schedule says.",
  ],
  faqs: [
    {
      q: "How quickly should access be removed when someone leaves?",
      a: "On their last day, or immediately if the exit is sudden. ASD says to remove access promptly when staff leave, and to change login details on shared accounts at the same time.",
    },
    {
      q: "Should I delete a leaver's mailbox straight away?",
      a: "No. Block sign-in first, then archive or forward the mailbox for a set period so clients are not lost and you can find records. Delete it later under your retention schedule.",
    },
    {
      q: "What if a former employee takes client data?",
      a: "Remove their access, preserve the logs and get legal advice quickly. Depending on what they took, it can raise contract and confidentiality questions as well as a possible assessment under the notifiable data breaches scheme.",
    },
    {
      q: "Do contractors and casuals need the same checklist?",
      a: "Yes. Anyone with a login is a starter and a leaver. Give contractors accounts that expire on the contract end date, so removal does not depend on someone remembering.",
    },
  ],
  sources: [
    { label: "ASD: Securing accounts and identities, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
    { label: "ASD: Restrict and monitor access, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/restrict-and-monitor-access" },
    { label: "Privacy Act 1988, Part IIIC section 26WE and section 7B(3) (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/templates/acceptable-use-policy-template", "/templates/password-and-mfa-policy-template", "/templates/data-retention-and-destruction-schedule-template", "/templates/staff-cyber-security-training-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
