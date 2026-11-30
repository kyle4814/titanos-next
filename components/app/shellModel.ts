// Pure model for the /app/* shell: tabs, which routes are auth pages, which tab is active. No React, so scripts/test_app_shell.mjs can run it.
export type TabKey = "home" | "domains" | "shop" | "connect" | "billing" | "account";
export interface Tab { key: TabKey; label: string; href: string; /** extra path prefixes that keep this tab highlighted */ also?: string[] }

export const TABS: Tab[] = [
  { key: "home", label: "Home", href: "/app" },
  { key: "domains", label: "Domains", href: "/app/estate" },
  { key: "shop", label: "Shop", href: "/app/shop" },
  { key: "connect", label: "Connect", href: "/app/connect" },
  { key: "billing", label: "Billing", href: "/app/billing" },
  { key: "account", label: "Account", href: "/app/account", also: ["/app/keys", "/app/partner"] },
];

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
