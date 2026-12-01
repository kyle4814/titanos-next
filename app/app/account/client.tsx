"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity, Bell, Bot, Briefcase, CalendarClock, ClipboardList, CreditCard, Download, FileText, Globe, Handshake, History, Hourglass,
  KeyRound, LifeBuoy, ListChecks, Megaphone, ScanSearch, Search, TrendingUp, Users, Wrench, BarChart3,
} from "lucide-react";
import { SITE, PORTAL } from "@/lib/config";
import { useSignedIn, announceSessionChange } from "@/components/app/useSession";
import { MORE_GROUPS, MORE_LINKS, type MoreKey } from "@/components/app/shellModel";
import { ApiError, browserApi, call, errorText, MIN_PASSWORD, signOut } from "@/lib/portal";
import s from "./account.module.css";

// Hub: links grouped by MORE_LINKS.group, then identity, password, export and delete. On a phone the hub is how every More page is reached.
export const ICONS: Record<MoreKey, typeof KeyRound> = {
  findings: ScanSearch, quests: ListChecks, reports: FileText, autofix: Wrench, scans: History, hire: LifeBuoy, billing: CreditCard, keys: KeyRound, partner: Handshake,
  team: Users, notifications: Bell, schedule: CalendarClock, export: Download, clients: Briefcase, "status-page": Globe, search: Search, "agent-tools": Bot,
  activity: Activity, "audit-log": ClipboardList, "key-usage": BarChart3, changelog: Megaphone, "level-history": TrendingUp, "hours-ledger": Hourglass, "pro-board": LifeBuoy,
};

const DELETE_ERRORS: Record<string, string> = {
  confirmation_required: "Type DELETE exactly to confirm.",
  market_jobs_active: "You have marketplace jobs with money held against them. Settle or cancel those first, then delete.",
};
const msg = (e: unknown, extra: Record<string, string> = {}) => (e instanceof ApiError && extra[e.code]) || errorText(e);

export default function AccountClient() {
  const signedIn = useSignedIn();
  const [email, setEmail] = useState<string | null>(null);
  const [idState, setIdState] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    if (!signedIn) { setEmail(null); return; }
    let live = true;
    setIdState("loading");
    call(browserApi(), "GET", "/me").then((r) => { if (live) { setEmail(typeof r?.email === "string" ? r.email : null); setIdState("idle"); } }, () => { if (live) setIdState("error"); });
    return () => { live = false; };
  }, [signedIn]);

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Account</h1>
      {!signedIn && <p role="status">You are not signed in. <Link href="/app/login">Log in</Link> to see your account.</p>}
      {MORE_GROUPS.map((g) => (
        <section key={g.key} aria-labelledby={`acct-${g.key}`}>
          <h2 id={`acct-${g.key}`}>{g.title}</h2>
          <div className="pp-rows">
            {MORE_LINKS.filter((m) => m.group === g.key).map((m) => {
              const Icon = ICONS[m.key];
              return (
                <Link key={m.key} href={m.href} className="pp-row ap-linkrow" data-more={m.key}>
                  <Icon size={22} aria-hidden="true" />
                  <span><strong>{m.label}</strong><small className="pp-dim">{m.blurb}</small></span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      {signedIn && (
        <>
          <Identity email={email} state={idState} />
          <PasswordForm />
          <ExportCard />
          <DeleteCard email={email} />
        </>
      )}
      <p className="pp-dim">Need a hand with your account? Email <a href={`mailto:${SITE.KYLE_EMAIL}`}>{SITE.KYLE_EMAIL}</a>.</p>
    </main>
  );
}

function Identity({ email, state }: { email: string | null; state: "idle" | "loading" | "error" }) {
  return (
    <section aria-labelledby="acct-identity" className={s.card}>
      <h2 id="acct-identity">Your sign-in</h2>
      {state === "loading" && <p role="status" className="pp-dim">Loading</p>}
      {state === "error" && <p role="alert" className={s.err}>We could not load your details. Reload the page to try again.</p>}
      {state === "idle" && <p>Signed in as <strong className={s.mono}>{email ?? "Unknown"}</strong></p>}
    </section>
  );
}

function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  async function submit(ev: FormEvent) {
    ev.preventDefault();
    setOk(null); setErr(null);
    if (next.length < MIN_PASSWORD) { setErr(`Choose a password of at least ${MIN_PASSWORD} characters.`); return; }
    setBusy(true);
    try {
      const body: Record<string, string> = { password: next };
      if (current) body.current = current;
      const r = await call(browserApi(), "POST", "/auth/password", body);
      if (r && typeof r.session === "string" && r.session) window.localStorage.setItem(PORTAL.SESSION_KEY, r.session); // other sessions were signed out; keep this one
      setCurrent(""); setNext("");
      setOk("Password changed. Your other devices have been signed out.");
    } catch (e) { setErr(msg(e)); } finally { setBusy(false); }
  }
  return (
    <section aria-labelledby="acct-password" className={s.card}>
      <h2 id="acct-password">Password</h2>
      <form onSubmit={submit} className={s.form}>
        <label htmlFor="acct-cur">Current password</label>
        <input id="acct-cur" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} aria-describedby="acct-cur-help" />
        <small id="acct-cur-help" className="pp-dim">Leave blank if you have only used email login links so far.</small>
        <label htmlFor="acct-new">New password</label>
        <input id="acct-new" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} value={next} onChange={(e) => setNext(e.target.value)} aria-describedby="acct-new-help" />
        <small id="acct-new-help" className="pp-dim">At least {MIN_PASSWORD} characters.</small>
        <button type="submit" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy || !next}>{busy ? "Saving..." : "Change password"}</button>
        {ok && <p role="status" className={s.ok}>{ok}</p>}
        {err && <p role="alert" className={s.err}>{err}</p>}
      </form>
    </section>
  );
}

function ExportCard() {
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  async function run() {
    setOk(null); setErr(null); setBusy(true);
    try {
      const data = await call(browserApi(), "GET", "/account/export");
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url; a.download = "titanos-account-export.json"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setOk("Export downloaded as titanos-account-export.json.");
    } catch (e) { setErr(msg(e)); } finally { setBusy(false); }
  }
  return (
    <section aria-labelledby="acct-export" className={s.card}>
      <h2 id="acct-export">Export my data</h2>
      <p className="pp-dim">A JSON file with your account, domains, purchases, subscriptions, invoices and key list. Key secrets are never included.</p>
      <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={run} disabled={busy}>{busy ? "Preparing..." : "Download my data"}</button>
      {ok && <p role="status" className={s.ok}>{ok}</p>}
      {err && <p role="alert" className={s.err}>{err}</p>}
    </section>
  );
}

function DeleteCard({ email }: { email: string | null }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function run(ev: FormEvent) {
    ev.preventDefault();
    setErr(null); setBusy(true);
    try {
      const api = browserApi();
      await call(api, "DELETE", "/account", { confirm: typed });
      await signOut(api);
      announceSessionChange();
      window.location.assign("/app/login");
    } catch (e) { setErr(msg(e, DELETE_ERRORS)); setBusy(false); }
  }
  return (
    <section aria-labelledby="acct-delete" className={`${s.card} ${s.danger}`}>
      <h2 id="acct-delete">Delete account</h2>
      <p className="pp-dim">Removes your sign-in and personal details and cancels active plans. Invoices and payment records are kept without your email, as tax law requires. This cannot be undone.</p>
      {!open ? (
        <button type="button" className="pe-btn pe-btn--danger pe-btn--sm" onClick={() => setOpen(true)}>Delete my account</button>
      ) : (
        <form onSubmit={run} className={s.form}>
          <p role="alert"><strong>You are about to delete {email ?? "this account"}.</strong> Type DELETE to confirm.</p>
          <label htmlFor="acct-del">Type DELETE</label>
          <input id="acct-del" value={typed} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
          <div className={s.actions}>
            <button type="submit" className="pe-btn pe-btn--danger pe-btn--sm" disabled={busy || typed !== "DELETE"}>{busy ? "Deleting..." : "Delete permanently"}</button>
            <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => { setOpen(false); setTyped(""); setErr(null); }} disabled={busy}>Keep my account</button>
          </div>
          {err && <p role="alert" className={s.err}>{err}</p>}
        </form>
      )}
    </section>
  );
}
