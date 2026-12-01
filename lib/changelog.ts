// In-app changelog: only things that have actually shipped. Add new entries at any position; the page sorts newest first.
// Plain Australian English, no dashes in prose, no hype. Each entry links to the page it affects.
export interface ChangelogEntry {
  id: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  title: string;
  body: string;
  /** Page the change affects: an /app/* page or a marketing route. */
  href: string;
  linkLabel: string;
}

export const CHANGELOG: ChangelogEntry[] = [
  { id: "findings-page", date: "2026-12-01", title: "Findings page", body: "Each finding now has its own card with a state label, a domain filter and a state filter. You can fix it in one tap where that is possible, open a guide, or ask for help.", href: "/app/findings", linkLabel: "Open findings" },
  { id: "quests-page", date: "2026-12-01", title: "Quests page", body: "Open quests are listed with their points, the effort involved and the next action. Completed quests sit in a separate list.", href: "/app/quests", linkLabel: "Open quests" },
  { id: "reports-page", date: "2026-12-01", title: "Reports page", body: "Each domain has a list of its reports. You can read a report on the page, download it, or ask for a new one.", href: "/app/reports", linkLabel: "Open reports" },
  { id: "autofix-centre", date: "2026-12-01", title: "Auto-fix centre", body: "Ready fixes are explained in plain words before anything changes. Every fix can be undone, and a history shows what was applied.", href: "/app/autofix", linkLabel: "Open auto-fix" },
  { id: "scan-history", date: "2026-12-01", title: "Scan history", body: "A timeline for each domain shows every scan and any change in grade. You can start a new scan from the same page.", href: "/app/scans", linkLabel: "Open scans" },
  { id: "hire-page", date: "2026-12-01", title: "Have TITANOS do it", body: "Pick a finding or describe a job and ask for a quote. Nothing is charged when you send the request.", href: "/app/hire", linkLabel: "Open hire" },
  { id: "first-run-setup", date: "2026-12-01", title: "First-run setup on the dashboard", body: "New accounts are guided through adding a domain, verifying it with a DNS record, running a first scan and choosing a plan. Progress is read from your account.", href: "/app", linkLabel: "Open the dashboard" },
  { id: "notices", date: "2026-12-01", title: "Notices on the dashboard", body: "The dashboard now shows a notice when a fault returns, a scan finishes, a report is ready or a payment is received.", href: "/app", linkLabel: "Open the dashboard" },
  { id: "billing-manage", date: "2026-12-01", title: "Billing: manage and refund", body: "The billing page has a card to manage your subscription, the refund policy, and a form to request a refund. It also shows clear states when you return from checkout.", href: "/app/billing", linkLabel: "Open billing" },
  { id: "plan-names", date: "2026-12-01", title: "Plan names instead of product codes", body: "The dashboard and billing page now show the plan name and price rather than an internal product code.", href: "/app/billing", linkLabel: "Open billing" },
];

export const sortedChangelog = (list: ChangelogEntry[] = CHANGELOG): ChangelogEntry[] =>
  [...list].sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1));

export const CHANGELOG_SEEN_KEY = "titanos.changelog.lastSeen";

/** Entries newer than the stored last-seen date are new. No stored date means everything is new. */
export const isNew = (e: ChangelogEntry, lastSeen: string | null): boolean => !lastSeen || e.date > lastSeen;

export const latestDate = (list: ChangelogEntry[] = CHANGELOG): string | null => sortedChangelog(list)[0]?.date ?? null;

export const formatDate = (iso: string): string => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(m[3])} ${names[Number(m[2]) - 1]} ${m[1]}`;
};
