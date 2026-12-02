import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "immutable-and-offline-backups-for-ransomware",
  label: "Immutable and offline backups",
  title: "Immutable and Offline Backups for Ransomware Defence",
  metaDescription: "How to keep backups out of a ransomware attacker's reach with offline copies, locked storage and tight accounts, and how this lines up with the Essential Eight.",
  h1: "Immutable and offline backups: protecting backups from deletion by ransomware",
  intro: [
    "A backup that the attacker can delete is not a backup. Ransomware crews look for backup systems early, and often remove or encrypt them before they lock the main data. The Essential Eight regular backups control responds by limiting who can access, change or delete a backup, and the maturity model's November 2023 edition tightens those limits at each level.",
    "ASD's wording is about access and modification, not about a particular product. Immutable storage and offline copies are two common ways to meet the intent, so this page explains both, how they differ, and a setup a small business can afford. The core requirements are on the [regular backups](/essential-eight/controls/regular-backups-essential-eight) page.",
  ],
  sections: [
    {
      h2: "What immutable and offline actually mean",
      body: [
        "An immutable backup is one that cannot be changed or deleted for a set retention period, even by an administrator. Cloud storage services and some backup products offer this as an object lock or a retention lock, and the lock is enforced by the storage platform rather than by trust in staff.",
        "An offline backup is one that is not connected to your network when an attack happens, such as a drive that is plugged in only during the backup and then removed, or a tape stored elsewhere. It cannot be reached by malware that runs on a connected machine.",
        "Neither is the same as a copy synced to a cloud folder. A synced folder mirrors changes, so when ransomware encrypts the originals the encrypted versions can sync over the good ones. Version history can help, but it is not a lock.",
      ],
    },
    {
      h2: "What the Essential Eight asks about access",
      body: [
        "At level one the model asks that unprivileged accounts cannot access backups belonging to other accounts, or modify and delete backups. Level two extends the limit to privileged accounts apart from those used to administer the backup system. Level three adds that backup administrator accounts are also prevented from modifying or deleting backups during their retention period.",
        "ASD's reasoning is that ransomware runs with the permissions of whoever it infects. If an ordinary staff login or an everyday administrator account can reach the backup, so can the attacker. A separate backup administrator account, used only for that job, removes the shortcut.",
      ],
    },
    {
      h2: "Choosing a setup that fits a small firm",
      body: [
        "A workable pattern for a small business has three layers. The first is a local copy for fast restores, held on a device that staff accounts cannot browse. The second is a cloud copy with a retention lock, so deletions during the lock window are refused. The third is an offline copy, rotated on a schedule and kept off site, which protects against an attacker who obtains the cloud credentials.",
        "Protect the credentials for the backup system more than any other login. Use phishing-resistant multi-factor authentication on the backup console, keep its administrators separate from your daily accounts, and do not join the backup server to the same domain as the machines it protects if you can avoid it. See [separate admin accounts](/essential-eight/controls/separate-admin-accounts-setup) for how to set that up.",
        "Decide the retention period with the business in mind. A lock of a few weeks lets you discover a slow attack, since attackers sometimes wait before they strike. Write the period down and match it to the data's importance.",
      ],
    },
    {
      h2: "Test the restore, not just the copy",
      body: [
        "The model asks that restoration of data, applications and settings is tested when the system is initially implemented, annually and whenever the backup process changes. A copy that cannot be restored is a feeling, not a control. Restore a real file set to a clean machine, time it, and note anything missing, such as encryption keys or licence details.",
        "Check that the restore covers settings and applications as well as documents. If your only copy is files, a rebuild after an attack will take far longer than the business can accept.",
      ],
    },
  ],
  checklistHeading: "Make your backups safe from ransomware",
  checklist: [
    "List the data, applications and settings that must be restorable, and how long the business can be without each.",
    "Confirm at least one backup copy is unreachable from ordinary staff accounts.",
    "Create a dedicated backup administrator account that is not used for email or browsing.",
    "Turn on multi-factor authentication for the backup console and cloud storage account.",
    "Enable a retention lock or immutability on one cloud copy, and record the lock period.",
    "Keep an offline copy disconnected and stored away from the main premises.",
    "Do not rely on a synced folder as a backup.",
    "Store recovery keys and licence details with the offline copy, not on the machines being protected.",
    "Restore a sample to a clean device, time it and record the result.",
    "Repeat the restore test every year and after any change to the backup process.",
  ],
  faqs: [
    { q: "Is immutable storage required by the Essential Eight?", a: "The model does not name a product or technology. It asks that backups cannot be accessed, modified or deleted by the accounts listed at each level. Immutable storage is one practical way to meet the level three wording, and offline copies are another." },
    { q: "Is cloud backup enough on its own?", a: "Only if the cloud account is itself protected. A cloud backup whose login is taken over can be deleted. Use strong sign-in, a separate administrator and a retention lock, and keep an offline copy for the case where the account is compromised." },
    { q: "How often should I run the offline copy?", a: "Match it to how much work you can afford to redo. A weekly rotation suits many small firms, with the cloud copy covering the days between. Record the schedule and who is responsible." },
    { q: "Does backing up Microsoft 365 or Google Workspace data count?", a: "Those platforms keep your data available, but retention and deletion rules are set by the service. A separate backup, under your own control, is how you meet the intent of the control for mail, files and shared drives." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, regular backups requirements", url: MODEL },
    { label: "ASD, Ransomware threat overview", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "ASD, Recover from ransomware", url: "https://www.cyber.gov.au/report-and-recover/recover-from/ransomware" },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/regular-backups-essential-eight", "/essential-eight/controls/separate-admin-accounts-setup", "/templates/incident-response-plan-template", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
