"use client";

import "@/app/app/portal.css";
import s from "@/app/app/dashboard.module.css";
import { DoneQuest, ErrorState, FindingCard, HoursCard, LevelCard, PlanCard, QuestCard, Skeleton } from "@/components/app/dash/Dash";
import Onboarding from "@/components/app/Onboarding";
import { countStates, planName, sortFindings } from "@/components/app/dash/helpers";
import Notices from "@/components/app/Notices";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { browserApi, call, signedIn, errorText, ApiError } from "@/lib/portal";
import { hireAPro, aud, PRO_ERRORS } from "@/lib/pro";
import { FIX_RESULT_TEXT, OWNER_ERRORS, getOverview, listOwnerDomains, oneTapFix, reportMarkdown, rescan, undoFix, type DomainRow, type OwnerOverview } from "@/lib/owner";

const msgOf = (e: unknown) => (e instanceof ApiError && (OWNER_ERRORS[e.code] || PRO_ERRORS[e.code])) || errorText(e);

// The owner home: welcome, Business Level, hours given back, quests (one tap), findings with proof state, plan.
export default function OwnerClient() {
  const [domains, setDomains] = useState<DomainRow[] | null>(null);
  const [id, setId] = useState("");
  const [o, setO] = useState<OwnerOverview | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState("");
  const [lastFix, setLastFix] = useState<string | null>(null);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [billing, setBilling] = useState<any>(null);
  const [now, setNow] = useState(0);
  const [loadErr, setLoadErr] = useState("");

  const run = useCallback(async (fn: () => Promise<void>) => {
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(msgOf(e)); } finally { setBusy(false); }
  }, []);
  useEffect(() => {
    const ok = signedIn(browserApi()); setAuthed(ok);
    setNow(Date.now());
    if (ok) call(browserApi(), "GET", "/billing").then(setBilling).catch(() => setBilling(null));
    if (ok) run(async () => { const r = await listOwnerDomains(browserApi()); setDomains(r.domains); const want = new URLSearchParams(window.location.search).get("d"); const pick = r.domains.find((x) => x.id === want) ?? r.domains[0]; if (pick) setId(pick.id); });
  }, [run]);
  const load = useCallback(() => { if (!id) return; setLoadErr(""); run(async () => { try { setO(await getOverview(browserApi(), id)); } catch (e) { setLoadErr(msgOf(e)); } }); }, [id, run]);
  useEffect(() => { load(); }, [load]);

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>My Level</h1><p><Link href="/app/login">Sign in</Link> to see your Business Level, findings and fixes.</p></main>;
  if (domains && !domains.length) return <Onboarding />;

  const fix = (check: string) => run(async () => { const r = await oneTapFix(browserApi(), id, check); setO(r.overview); setLastFix(r.fixId && (r.result === "proven" || r.result === "partial") ? r.fixId : null); setMsg(FIX_RESULT_TEXT[r.result] ?? r.detail); });
  const hire = (check: string) => run(async () => { const r = await hireAPro(browserApi(), id, check); setMsg(`Job raised at ${aud(r.job.priceCents)}, paid out to the pro only after our re-scan shows it fixed. Opening payment.`); window.location.href = r.payUrl; });

  const counts = o ? countStates(o.findings) : null;
  return (
    <main className="pp-main">
      <header className={s.head}>
        <span className={s.eyebrow}>Welcome back</span>
        <h1 className={s.title}>{o ? o.domain : "Your business"}</h1>
      </header>
      {domains && domains.length > 1 && (
        <label className={s.picker}>Domain <select value={id} onChange={(e) => setId(e.target.value)} style={{ minHeight: 44 }}>{domains.map((d) => <option key={d.id} value={d.id}>{d.domain}</option>)}</select></label>
      )}
      {msg && !loadErr && <p role="status" className={s.status}>{msg}</p>}
      {loadErr && !o && <ErrorState text={loadErr} onRetry={load} />}
      {!o && !loadErr && (
        <div className={s.top} aria-busy="true"><Skeleton h={260} /><Skeleton h={260} /></div>
      )}
      {o && (<>
        <section className={s.strip} aria-label="Notices"><Notices events={o.events} billing={billing} /></section>
        <div className={s.top}>
          <LevelCard o={o} />
          <HoursCard o={o} now={now} busy={busy} onRescan={() => run(async () => setO(await rescan(browserApi(), id)))} onReport={() => run(async () => setReport(await reportMarkdown(browserApi(), id)))} />
        </div>

        <div className={s.pair}>
          <section aria-labelledby="quests-h">
            <h2 id="quests-h" className={s.h2}>Quests</h2>
            <div className={s.list}>
              {!o.quests.open.length && <div className={s.card}><p className={s.sub}>Nothing open. Every control we check is passing.</p></div>}
              {o.quests.open.map((q) => <QuestCard key={q.id} q={q} busy={busy} onFix={() => fix(q.check)} onHire={() => hire(q.check)} />)}
              {lastFix && <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => run(async () => { setO(await undoFix(browserApi(), id, lastFix)); setLastFix(null); setMsg("Undone. The exact previous records are back."); })}>UNDO THE LAST CHANGE</button>}
              {o.quests.done.length > 0 && <details className={s.more}><summary>Done ({o.quests.done.length})</summary><div className={s.list}>{o.quests.done.map((q) => <DoneQuest key={q.id} q={q} />)}</div></details>}
            </div>
          </section>

          <section aria-labelledby="findings-h">
            <h2 id="findings-h" className={s.h2}>Findings and receipts</h2>
            {counts && <p className={s.counts}>{counts.open} not fixed yet, {counts.regressed} fault returned, {counts.proven} proven fixed by re-scan</p>}
            <div className={s.list}>
              {!o.findings.length && <div className={s.card}><p className={s.sub}>No findings recorded yet. Run a re-scan and the results land here.</p></div>}
              {sortFindings(o.findings).map((f) => <FindingCard key={f.check} f={f} />)}
            </div>
          </section>
        </div>

        <h2 className={s.h2}>Plan</h2>
        <PlanCard plan={planName(billing, o.monitor.active)} monitor={o.monitor.active} events={o.events} />

        {report && <section className={s.card} aria-label="Report"><span className={s.label}>Report</span><pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{report}</pre></section>}
        <p className={s.foot}>We read public DNS records only and touch nothing on your servers. <Link href="/app/keys">API keys</Link> · <Link href="/app/estate">Estate</Link> · <Link href="/app/partner">Partner</Link></p>
      </>)}
    </main>
  );
}
