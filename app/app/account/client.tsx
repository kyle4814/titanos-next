"use client";

import Link from "next/link";
import { CreditCard, FileText, Handshake, History, KeyRound, LifeBuoy, ListChecks, ScanSearch, Bell, Webhook, Wrench } from "lucide-react";
import { SITE } from "@/lib/config";
import { useSignedIn } from "@/components/app/useSession";
import { MORE_LINKS, type MoreKey } from "@/components/app/shellModel";

// Hub: links only, no data. On a phone this is how the plan pages are reached (five bottom tabs only).
const ICONS: Record<MoreKey, typeof KeyRound> = { findings: ScanSearch, quests: ListChecks, reports: FileText, autofix: Wrench, scans: History, hire: LifeBuoy, billing: CreditCard, keys: KeyRound, webhooks: Webhook, notifications: Bell, integrations: Webhook, partner: Handshake };

export default function AccountClient() {
  const signedIn = useSignedIn();
  const groups = [{ key: "plan", title: "Your plan" }, { key: "account", title: "Billing and access" }] as const;
  return (
    <main className="pp-main pp-main--narrow">
      <h1>Account</h1>
      {!signedIn && <p role="status">You are not signed in. <Link href="/app/login">Log in</Link> to see your account.</p>}
      {groups.map((g) => (
        <section key={g.key} aria-labelledby={`acct-${g.key}`}>
          <h2 id={`acct-${g.key}`}>{g.title}</h2>
          <div className="pp-rows">
            {MORE_LINKS.filter((m) => m.group === g.key).map((m) => {
              const Icon = ICONS[m.key];
              return (
                <Link key={m.key} href={m.href} className="pp-row ap-linkrow">
                  <Icon size={22} aria-hidden="true" />
                  <span><strong>{m.label}</strong><small className="pp-dim">{m.blurb}</small></span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      <p className="pp-dim">Need a hand with your account? Email <a href={`mailto:${SITE.KYLE_EMAIL}`}>{SITE.KYLE_EMAIL}</a>.</p>
    </main>
  );
}
