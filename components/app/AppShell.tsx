"use client";

import "@/app/app/portal.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, Globe, Home, LogOut, Plug, ShoppingBag, UserRound } from "lucide-react";
import { browserApi, call, signOut } from "@/lib/portal";
import { listOwnerDomains } from "@/lib/owner";
import { TABS, activeTab, isAuthPath, welcomeName, type TabKey } from "./shellModel";
import ConciergeButton from "./ConciergeButton";
import { announceSessionChange, useSignedIn } from "./useSession";

const ICONS: Record<TabKey, typeof Home> = { home: Home, domains: Globe, shop: ShoppingBag, connect: Plug, billing: CreditCard, account: UserRound };

function Brand() {
  return <Link href="/app" className="ap-brand" aria-label="TITANOS home"><span className="ap-brand__mark" aria-hidden="true">T</span><span className="ap-brand__word">TITANOS</span></Link>;
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const signedIn = useSignedIn();
  const [name, setName] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // The shell marks <body> so portal.css can hide marketing leftovers rendered by the root layout (music toggle, offer finder, popups).
  useEffect(() => { document.body.classList.add("titanos-app"); return () => document.body.classList.remove("titanos-app"); }, []);

  // Business label for the top bar: the account's first domain, else the email. No call is made while signed out.
  useEffect(() => {
    if (!signedIn) { setName(null); return; }
    let live = true;
    const api = browserApi();
    Promise.allSettled([call(api, "GET", "/me"), listOwnerDomains(api)]).then(([me, doms]) => {
      if (!live) return;
      setName(welcomeName(doms.status === "fulfilled" ? doms.value.domains : null, me.status === "fulfilled" ? me.value?.email : null));
    });
    return () => { live = false; };
  }, [signedIn]);

  const doSignOut = async () => {
    setBusy(true);
    await signOut(browserApi());
    announceSessionChange();
    setBusy(false);
    router.push("/app/login");
  };

  // Login and friends: minimal centred layout, no tab bar, no top bar controls.
  if (isAuthPath(pathname)) {
    return (
      <div className="ap-auth">
        <header className="ap-auth__head"><Brand /></header>
        <div className="ap-auth__body">{children}</div>
      </div>
    );
  }

  const active = activeTab(pathname);
  return (
    <div className={`ap-shell${signedIn ? "" : " ap-shell--out"}`}>
      <header className="ap-top">
        <Brand />
        <p className="ap-top__who">
          {signedIn ? <><span className="ap-top__hello">Welcome back{name ? ", " : ""}</span>{name ? <strong>{name}</strong> : null}</> : <span className="ap-top__hello">Not signed in</span>}
        </p>
        {signedIn
          ? <button type="button" className="ap-top__out" onClick={doSignOut} disabled={busy}><LogOut size={16} aria-hidden="true" /><span>{busy ? "Signing out" : "Sign out"}</span></button>
          : <Link href="/app/login" className="ap-top__out ap-top__out--gold">Log in</Link>}
      </header>
      {signedIn && (
        <nav className="ap-nav" aria-label="Your account">
          <ul>
            {TABS.map((t) => {
              const Icon = ICONS[t.key];
              const on = active === t.key;
              return (
                <li key={t.key}>
                  <Link href={t.href} className="ap-nav__link" aria-current={on ? "page" : undefined} data-active={on ? "true" : "false"}>
                    <Icon size={22} strokeWidth={on ? 2.4 : 1.8} aria-hidden="true" /><span>{t.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
      <div className="ap-body">{children}</div>
      {signedIn && <ConciergeButton />}
    </div>
  );
}
