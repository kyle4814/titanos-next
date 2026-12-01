import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "backup-and-restore-test-log-template",
  label: "Backup and restore test log",
  title: "Backup and Restore Test Log Template for Small Business",
  metaDescription: "A backup and restore test log template for Australian small business: the fields to record, how often to test and what an insurer or assessor wants to see.",
  h1: "A backup and restore test log template for Australian small business",
  intro: [
    "A restore test log is a dated record that shows you took data out of a backup and confirmed it worked. A backup job that reports success proves that something was copied. It does not prove you can get your business running again from it. The log is the evidence that you can.",
    "This is a starting structure, drawn from ASD guidance on backups. It is general information and does not promise that your backups will work.",
  ],
  sections: [
    {
      h2: "Why a log and not just a backup",
      body: [
        "Regular backups is one of the Essential Eight strategies. ASD's maturity model asks that backups of important data, software and configuration settings are performed, retained and tested through restoration as part of disaster recovery exercises. The model also expects backups to be protected from unauthorised modification and deletion, which matters in a ransomware event.",
        "Cyber insurers often ask whether and when you last tested a restore, and your answer should match a record. A written log also helps your own staff, because the person doing the restore on a bad day will not be the person who set up the backup.",
      ],
    },
    {
      h2: "Fields to record",
      body: [
        "One row per test. Keep the log in a place that is not itself dependent on the system being tested.",
      ],
      table: {
        caption: "Fields in a restore test log",
        head: ["Field", "What to write", "Why"],
        rows: [
          ["Date and tester", "Who ran it and when", "Accountability"],
          ["System and data tested", "The server, mailbox, file share or application", "Shows scope"],
          ["Backup used", "Job name, date and storage location", "Proves it came from a real backup"],
          ["Method", "Full restore, single file or test environment", "Different tests prove different things"],
          ["Time taken", "Start and finish of the restore", "Compare to your recovery target"],
          ["Result", "Pass, partial or fail, with what you checked", "Evidence of success"],
          ["Issues found", "Missing files, errors, access problems", "Feeds the fix list"],
          ["Fix and retest date", "What changed and when you will retest", "Closes the loop"],
          ["Sign off", "Second person confirms", "Two person check"],
        ],
      },
    },
    {
      h2: "How often and what to test",
      body: [
        "ASD does not set one frequency for every business, so choose a schedule that matches how quickly you could lose important data. Many small businesses test one important system each quarter and run a wider recovery exercise each year. Rotate through systems so that every one is tested over time, starting with those your business cannot work without.",
        "Test the whole path, not only the file. Confirm you can log in to the backup system without relying on the machine that failed, that the restore keys are available, and that the restored data opens in the application. Keep at least one backup copy that is offline or immutable, so ransomware cannot reach it.",
      ],
    },
    {
      h2: "Mistakes that make a copied log fail",
      body: [
        "A log that says pass with no detail of what was checked is as weak as no log. Another common failure is testing the same easy folder each time while the database that matters has never been restored.",
      ],
      bullets: [
        "Recording the backup job status as if it were a restore test.",
        "Never writing down how long the restore took.",
        "Keeping the log on the server that holds the backup.",
        "Skipping the retest after a failure.",
      ],
    },
  ],
  checklistHeading: "Restore test checklist",
  checklist: [
    "List the systems and data that your business cannot operate without.",
    "Set a test schedule and write the next test date for each system.",
    "Choose a backup copy and note its job name and date.",
    "Restore to a safe location that does not overwrite live data.",
    "Check that the restored data opens and is complete, and write down what you checked.",
    "Record start and finish times for the restore.",
    "Note any problems and assign a fix with a date.",
    "Have a second person review and sign off the entry.",
    "Confirm at least one backup copy is offline or protected from change.",
    "Store the log somewhere you can reach during an outage.",
  ],
  faqs: [
    {
      q: "How often should I test restores?",
      a: "ASD asks for restoration to be tested as part of disaster recovery exercises. Pick a schedule that fits your risk, and test your most important system first.",
    },
    {
      q: "Is a successful backup report enough?",
      a: "No. It shows the job ran. A restore test shows the data can be recovered and used.",
    },
    {
      q: "What if my cloud provider does the backups?",
      a: "Ask what is covered, how long it is kept and how you request a restore, then test it. ASD's shared responsibility guidance says the customer keeps part of the job.",
    },
    {
      q: "Will the log satisfy my insurer?",
      a: "It is useful evidence for the backup questions on a proposal form. Check your own form and policy wording for what it requires.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model, regular backups (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "ASD: Cloud shared responsibility model (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/cloud-shared-responsibility-model-guidance-for-individuals-and-small-and-medium-businesses" },
  ],
  related: ["/templates/incident-response-plan-template", "/cyber-insurance/backups-requirement-for-cyber-insurance", "/templates/essential-eight-self-assessment-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
