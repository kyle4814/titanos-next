// Pure model for the /app/* shell: tabs, which routes are auth pages, which tab is active. No React, so scripts/test_app_shell.mjs can run it.
export type TabKey = "home" | "domains" | "shop" | "connect" | "account";
export type MoreKey = "findings" | "quests" | "reports" | "autofix" | "scans" | "hire" | "billing" | "keys" | "webhooks" | "notifications" | "integrations" | "partner";
export interface Tab { key: TabKey; label: string; href: string; /** extra path prefixes that keep this tab highlighted */ also?: string[] }

export const TABS: Tab[] = [
  { key: "home", label: "Home", href: "/app" },
  { key: "domains", label: "Domains", href: "/app/estate" },
  { key: "shop", label: "Shop", href: "/app/shop" },
  { key: "connect", label: "Connect", href: "/app/connect" },
  { key: "account", label: "Account", href: "/app/account", also: ["/app/findings", "/app/quests", "/app/reports", "/app/autofix", "/app/scans", "/app/hire", "/app/billing", "/app/keys", "/app/webhooks", "/app/notifications", "/app/integrations", "/app/partner"] },
];

/** Pages reached from the Account hub on a phone (five bottom tabs only) and listed in the desktop side nav under their group. */
export interface MoreLink { key: MoreKey; label: string; href: string; group: "plan" | "account"; blurb: string; /** desktop side nav only; the phone reaches it through the Account hub */ side: boolean }
export const MORE_LINKS: MoreLink[] = [
  { key: "findings", label: "Findings", href: "/app/findings", group: "plan", blurb: "Every problem the scan found, with the proof attached.", side: true },
  { key: "quests", label: "Quests", href: "/app/quests", group: "plan", blurb: "Small fixes to tick off, each re-scanned to prove it worked.", side: true },
  { key: "reports", label: "Reports", href: "/app/reports", group: "plan", blurb: "A summary of each verified domain you can download or share.", side: true },
  { key: "autofix", label: "Auto-fix", href: "/app/autofix", group: "plan", blurb: "Reversible fixes you approve, with an undo.", side: true },
  { key: "scans", label: "Scans", href: "/app/scans", group: "plan", blurb: "The history of scans on each domain and how the grade moved.", side: true },
  { key: "hire", label: "Hire TITANOS", href: "/app/hire", group: "plan", blurb: "Ask us to do a fix or a job for you. Quote first, nothing charged by asking.", side: true },
  { key: "billing", label: "Billing", href: "/app/billing", group: "account", blurb: "Your plans, invoices and payment details.", side: true },
  { key: "keys", label: "API keys", href: "/app/keys", group: "account", blurb: "Create and revoke keys for the Connector and your own tools.", side: false },
  { key: "webhooks", label: "Webhooks", href: "/app/webhooks", group: "account", blurb: "Send signed events to your own tools, with a log of every delivery.", side: false },
  { key: "notifications", label: "Notifications", href: "/app/notifications", group: "account", blurb: "Send alerts to Slack, Teams, Discord, Telegram or email.", side: false },
  { key: "integrations", label: "Integrations", href: "/app/integrations", group: "account", blurb: "What is connected to your account, whether it works, and any errors.", side: false },
  { key: "partner", label: "Partner and referrals", href: "/app/partner", group: "account", blurb: "Your partner link and referral earnings.", side: false },
];

/** Which MORE_LINKS entry (if any) the path sits under. */
export function activeMore(p: string | null | undefined): MoreKey | null {
  const path = normalisePath(p);
  for (const m of MORE_LINKS) if (path === m.href || path.startsWith(m.href + "/")) return m.key;
  return null;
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
