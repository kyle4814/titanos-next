"use client";

import Link from "next/link";
import { KeyRound, Handshake } from "lucide-react";
import { SITE } from "@/lib/config";
import { useSignedIn } from "@/components/app/useSession";

// Stub hub: links only, no data. Keys and partner are real pages; nothing else is claimed here.
export default function AccountClient() {
  const signedIn = useSignedIn();
  return (
    <main className="pp-main pp-main--narrow">
      <h1>Account</h1>
      {!signedIn && <p role="status">You are not signed in. <Link href="/app/login">Log in</Link> to see your account.</p>}
      <div className="pp-rows">
        <Link href="/app/keys" className="pp-row ap-linkrow">
          <KeyRound size={22} aria-hidden="true" />
          <span><strong>API keys</strong><small className="pp-dim">Create and revoke keys for the Connector and your own tools.</small></span>
        </Link>
        <Link href="/app/partner" className="pp-row ap-linkrow">
          <Handshake size={22} aria-hidden="true" />
          <span><strong>Partner and referrals</strong><small className="pp-dim">Your partner link and referral earnings.</small></span>
        </Link>
      </div>
      <p className="pp-dim">Need a hand with your account? Email <a href={`mailto:${SITE.KYLE_EMAIL}`}>{SITE.KYLE_EMAIL}</a>.</p>
    </main>
  );
}
