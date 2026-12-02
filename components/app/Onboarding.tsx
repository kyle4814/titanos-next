"use client";
// First run on /app: a new account with no verified domain is walked through add, verify, first scan, plan.
// Every step is read back from the server (GET /domains, GET /app/domains, GET /billing), so a reload resumes where the account really is.
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { addDomain, ApiError, browserApi, call, errorText, verifyDomain } from "@/lib/portal";
import { OWNER_ERRORS, listOwnerDomains, rescan } from "@/lib/owner";
import { DISPLAY } from "@/lib/pricing";
import { STEPS, currentStep, dnsHost, pickDomain, stepState, type OnboardFacts } from "./onboardModel";
import c from "./Onboarding.module.css";

const msgOf = (e: unknown) => (e instanceof ApiError && OWNER_ERRORS[e.code]) || errorText(e);
interface Rec { type: string; name: string; value: string }

function Copy({ label, value }: { label: string; value: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 2000); } catch { /* clipboard blocked: the value is on screen to copy by hand */ } };
  return (
    <div className={c.field}>
      <span>{label}</span>
      <pre className={c.code}>{value}</pre>
      <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={copy} aria-label={`Copy ${label}`}>{done ? "COPIED" : "COPY"}</button>
    </div>
  );
}

export default function Onboarding({ onFinish }: { onFinish?: () => void } = {}) {
  const [facts, setFacts] = useState<OnboardFacts | null>(null);
  const [rec, setRec] = useState<Rec | null>(null);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const api = browserApi();
    const all: { id: string; domain: string; verified: boolean }[] = (await call(api, "GET", "/domains")).domains ?? [];
    const row = pickDomain(all);
    let scanned = false, planChosen = false;
    if (row?.verified) {
      const owned = (await listOwnerDomains(api)).domains.find((d) => d.id === row.id);
      scanned = !!owned?.lastScanAt;
      const billing = await call(api, "GET", "/billing").catch(() => null);
      planChosen = !!billing?.subscriptions?.some((s: { productId?: string; cancelledAt?: number }) => s.productId && !s.cancelledAt);
    }
    if (row && !row.verified) { const d = await addDomain(api, row.domain); setRec(d.record); } // idempotent: returns the same record
    setFacts({ domain: row, scanned, planChosen });
  }, []);
  useEffect(() => { load().catch((e) => setMsg(msgOf(e))); }, [load]);

  const run = async (fn: () => Promise<void>) => {
    if (busy) return;
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(msgOf(e)); } finally { setBusy(false); }
  };
  const add = () => run(async () => { await addDomain(browserApi(), input.trim()); await load(); });
  const check = () => run(async () => { const d = await verifyDomain(browserApi(), facts!.domain!.id); if (!d.verified) setMsg("We could not see the record yet. DNS can take a few minutes. Try again shortly."); await load(); });
  const scan = () => run(async () => { await rescan(browserApi(), facts!.domain!.id); await load(); });

  const cur = facts ? currentStep(facts) : 0;
  const dom = facts?.domain?.domain ?? "";
  return (
    <main className="pp-main pp-main--narrow">
      <div className={c.wrap}>
        <header>
          <span className={c.eyebrow}>Welcome</span>
          <h1 className={c.title}>Let&apos;s set up your first domain</h1>
          <p className={c.lead}>Four short steps. Verifying proves the site is yours, so nobody else can look at it as you. Everything we check is public and passive.</p>
        </header>
        <ol className={c.steps} aria-label="Setup progress">
          {STEPS.map((st, i) => <li key={st.key} className={`${c.step} ${c[stepState(i, cur)] ?? ""}`} aria-current={i === cur ? "step" : undefined}><b>{i < cur ? "✓" : i + 1}</b>{st.title}</li>)}
        </ol>
        {msg && <p role="status" className={c.status}>{msg}</p>}
        {!facts && !msg && <p className={c.sub} aria-busy="true">Loading your account.</p>}

        {facts && cur === 0 && (
          <section className={c.card} aria-label="Add your domain">
            <h2 className={c.h2}>1. Add your domain</h2>
            <p className={c.sub}>The address of your business website, for example yourbusiness.com.au.</p>
            <input className={c.input} value={input} onChange={(e) => setInput(e.target.value)} placeholder="yourbusiness.com.au" inputMode="url" autoCapitalize="none" autoCorrect="off" aria-label="Your domain" />
            <div className={c.btns}><button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy || !input.trim()} onClick={add}>ADD DOMAIN</button></div>
          </section>
        )}

        {facts && cur === 1 && rec && (
          <section className={c.card} aria-label="Verify your domain">
            <h2 className={c.h2}>2. Verify {dom}</h2>
            <p className={c.sub}>Add this one TXT record where your domain&apos;s DNS is managed (your registrar or DNS host). It changes nothing about your website or email.</p>
            <div className={c.rec}>
              <Copy label="Type" value={rec.type} />
              <Copy label="Name / host" value={dnsHost(rec.name, dom)} />
              <Copy label="Full name" value={rec.name} />
              <Copy label="Value" value={rec.value} />
            </div>
            <p className={c.sub}>Some DNS hosts want only the short host name, others the full name. If one is refused, try the other. DNS can take a few minutes to show.</p>
            <div className={c.btns}><button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy} onClick={check}>I HAVE ADDED IT, CHECK NOW</button></div>
          </section>
        )}

        {facts && cur === 2 && (
          <section className={c.card} aria-label="First scan">
            <h2 className={c.h2}>3. Run your first scan</h2>
            <p className={c.sub}>{dom} is verified. The scan reads public records only and takes a few seconds. It gives you your first Business Level and your first quests.</p>
            <div className={c.btns}><button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy} onClick={scan}>{busy ? "SCANNING" : "RUN THE SCAN"}</button></div>
          </section>
        )}

        {facts && cur >= 3 && (
          <section className={c.card} aria-label="Pick a plan">
            <h2 className={c.h2}>{cur === 3 ? "4. Pick a plan" : "You are set up"}</h2>
            {cur === 3 && (<>
              <p className={c.sub}>Your scan is done. You can stay on the free scan, or add the stays-fixed monitor. Payment happens on the secure checkout page, never here.</p>
              <div className={c.plans}>
                <div className={c.plan}><b>Free scan</b><p className={c.sub}>Re-scan by hand any time and see your level, quests and findings.</p></div>
                <div className={c.plan}><b>Stays-fixed monitor</b><p className={c.sub}>{DISPLAY.MONITOR_MONTHLY}. We re-scan every day and tell you the moment a fix stops holding.</p><Link className="pe-btn pe-btn--gold pe-btn--sm" href="/order/monitor">SEE THE MONITOR</Link></div>
              </div>
            </>)}
            {cur === 4 && <p className={c.sub}>Domain verified, first scan done and a plan on your account.</p>}
            <div className={c.btns}><button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => (onFinish ? onFinish() : window.location.reload())}>{cur === 3 ? "STAY ON THE FREE SCAN, OPEN MY DASHBOARD" : "OPEN MY DASHBOARD"}</button></div>
          </section>
        )}
      </div>
    </main>
  );
}
