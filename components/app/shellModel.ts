// Pure model for the /app/* shell: tabs, which routes are auth pages, which tab is active. No React, so scripts/test_app_shell.mjs can run it.
export type TabKey = "home" | "domains" | "shop" | "connect" | "account";
export type MoreKey = "findings" | "quests" | "reports" | "autofix" | "scans" | "hire" | "billing" | "keys" | "partner"
  | "team" | "notifications" | "schedule" | "export" | "clients" | "status-page" | "search" | "agent-tools"
  | "activity" | "audit-log" | "key-usage" | "changelog" | "level-history" | "hours-ledger" | "pro-board";
export type MoreGroup = "plan" | "account" | "tools" | "insight";
export interface Tab { key: TabKey; label: string; href: string; /** extra path prefixes that keep this tab highlighted */ also?: string[] }

// Routes added after the first nine More links; the Account tab stays highlighted on each (also derived in activeTab from MORE_LINKS).
const NEW_ROUTES = ["team", "notifications", "schedule", "export", "clients", "status-page", "search", "agent-tools", "activity", "audit-log", "key-usage", "changelog", "level-history", "hours-ledger", "pro-board"].map((k) => "/app/" + k);

export const TABS: Tab[] = [
  { key: "home", label: "Home", href: "/app" },
  { key: "domains", label: "Domains", href: "/app/estate" },
  { key: "shop", label: "Shop", href: "/app/shop" },
  { key: "connect", label: "Connect", href: "/app/connect" },
  { key: "account", label: "Account", href: "/app/account", also: ["/app/findings", "/app/quests", "/app/reports", "/app/autofix", "/app/scans", "/app/hire", "/app/billing", "/app/keys", "/app/partner", ...NEW_ROUTES] },
];

/** Pages reached from the Account hub on a phone (five bottom tabs only) and listed in the desktop side nav under their group. */
export interface MoreLink { key: MoreKey; label: string; href: string; group: MoreGroup; blurb: string; /** desktop side nav only; the phone reaches it through the Account hub */ side: boolean }
export const MORE_LINKS: MoreLink[] = [
  { key: "findings", label: "Findings", href: "/app/findings", group: "plan", blurb: "Every problem the scan found, with the proof attached.", side: true },
  { key: "quests", label: "Quests", href: "/app/quests", group: "plan", blurb: "Small fixes to tick off, each re-scanned to prove it worked.", side: true },
  { key: "reports", label: "Reports", href: "/app/reports", group: "plan", blurb: "A summary of each verified domain you can download or share.", side: true },
  { key: "autofix", label: "Auto-fix", href: "/app/autofix", group: "plan", blurb: "Reversible fixes you approve, with an undo.", side: true },
  { key: "scans", label: "Scans", href: "/app/scans", group: "plan", blurb: "The history of scans on each domain and how the grade moved.", side: true },
  { key: "hire", label: "Hire TITANOS", href: "/app/hire", group: "plan", blurb: "Ask us to do a fix or a job for you. Quote first, nothing charged by asking.", side: true },
  { key: "billing", label: "Billing", href: "/app/billing", group: "account", blurb: "Your plans, invoices and payment details.", side: true },
  { key: "keys", label: "API keys", href: "/app/keys", group: "account", blurb: "Create and revoke keys for the Connector and your own tools.", side: false },
  { key: "partner", label: "Partner and referrals", href: "/app/partner", group: "account", blurb: "Your partner link and referral earnings.", side: false },
  { key: "team", label: "Team", href: "/app/team", group: "tools", blurb: "Invite people and choose what each can see.", side: false },
  { key: "notifications", label: "Notifications", href: "/app/notifications", group: "tools", blurb: "Choose which emails and alerts you get.", side: false },
  { key: "schedule", label: "Schedule", href: "/app/schedule", group: "tools", blurb: "When your domains are scanned.", side: false },
  { key: "export", label: "Export", href: "/app/export", group: "tools", blurb: "Download your findings and reports as files.", side: false },
  { key: "clients", label: "Clients", href: "/app/clients", group: "tools", blurb: "Domains you look after for other businesses.", side: false },
  { key: "status-page", label: "Status page", href: "/app/status-page", group: "tools", blurb: "A public page showing the state of your domains.", side: false },
  { key: "search", label: "Search", href: "/app/search", group: "tools", blurb: "Find a finding, quest, report or domain.", side: false },
  { key: "agent-tools", label: "Agent tools", href: "/app/agent-tools", group: "tools", blurb: "The tools your connected AI agents can call.", side: false },
  { key: "activity", label: "Activity", href: "/app/activity", group: "insight", blurb: "What happened on your account, newest first.", side: false },
  { key: "audit-log", label: "Audit log", href: "/app/audit-log", group: "insight", blurb: "Keys, domains, payments and hire requests, newest first.", side: false },
  { key: "key-usage", label: "Key usage", href: "/app/key-usage", group: "insight", blurb: "How each API key has been used.", side: false },
  { key: "changelog", label: "Changelog", href: "/app/changelog", group: "insight", blurb: "What has changed in TITANOS lately.", side: false },
  { key: "level-history", label: "Level history", href: "/app/level-history", group: "insight", blurb: "How your Business Level moved over time.", side: false },
  { key: "hours-ledger", label: "Hours ledger", href: "/app/hours-ledger", group: "insight", blurb: "The hours given back, line by line (modelled).", side: false },
  { key: "pro-board", label: "Pro board", href: "/app/pro-board", group: "insight", blurb: "For pro seats: open jobs you can claim, your rank and payouts.", side: false },
];

/** Which MORE_LINKS entry (if any) the path sits under. */
export function activeMore(p: string | null | undefined): MoreKey | null {
  const path = normalisePath(p);
  for (const m of MORE_LINKS) if (path === m.href || path.startsWith(m.href + "/")) return m.key;
  return null;
}

/** Hub sections in display order. */
export const MORE_GROUPS: { key: MoreGroup; title: string }[] = [
  { key: "plan", title: "Your plan" },
  { key: "account", title: "Billing and access" },
  { key: "tools", title: "Tools" },
  { key: "insight", title: "Insight" },
];

/** "Back to Account" rule: any More page (and its sub-routes) shows the link above its h1; the hub itself and other pages do not. */
export const BACK_TO_ACCOUNT = { href: "/app/account", label: "Back to Account" } as const;
export function backToAccount(p: string | null | undefined): typeof BACK_TO_ACCOUNT | null {
  return activeMore(p) ? BACK_TO_ACCOUNT : null;
}

export const AUTH_PATHS = ["/app/login", "/app/signup", "/app/forgot", "/app/reset"];

/** Drop query, hash and trailing slash so "/app/login/" and "/app/login" match. */
export const normalisePath = (p: string | null | undefined): string => {
  const s = (p ?? "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return s === "" ? "/" : s;
};

const under = (path: string, base: string) => path === base || path.startsWith(base + "/");

export const isAppPath = (p: string | null | undefined): boolean => under(normalisePath(p), "/app");
export const isAuthPath = (p: string | null | undefined): boolean => AUTH_PATHS.some((a) => under(normalisePath(p), a));

export function activeTab(p: string | null | undefined): TabKey | null {
  const path = normalisePath(p);
  if (!isAppPath(path) || isAuthPath(path)) return null;
  if (path === "/app") return "home";
  for (const t of TABS) {
    if (t.key === "home") continue;
    if (under(path, t.href) || (t.also ?? []).some((a) => under(path, a))) return t.key;
  }
  return null;
}

/** "Welcome back, <name>": the first domain on the account is the honest business label; fall back to the email. */
export function welcomeName(domains: { domain: string }[] | null | undefined, email: string | null | undefined): string | null {
  const d = domains?.[0]?.domain?.trim();
  if (d) return d;
  const e = email?.trim();
  return e || null;
}
