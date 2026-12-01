"use client";

import "@/app/app/portal.css";
import s from "./autofix.module.css";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { browserApi, signedIn, errorText, ApiError } from "@/lib/portal";
import { FIX_RESULT_TEXT, OWNER_ERRORS, getOverview, listOwnerDomains, listQuests, oneTapFix, undoFix, type DomainRow, type OwnerOverview, type OwnerQuestRow } from "@/lib/owner";
import { HOW_IT_WORKS, UNDO_NOTE, addMade, explain, fixable, historyRows, loadMade, markUndone, needsYou, saveMade, type MadeFix, type PlanEdit } from "./model";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";
const msgOf = (e: unknown) => (e instanceof ApiError && OWNER_ERRORS[e.code]) || errorText(e);
const when = (t: number) => new Date(t).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" });

export default function AutofixClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [domains, setDomains] = useState<DomainRow[] | null>(null);
  const [id, setId] = useState("");
  const [quests, setQuests] = useState<OwnerQuestRow[]>([]);
  const [o, setO] = useState<OwnerOverview | null>(null);
  const [made, setMade] = useState<MadeFix[]>([]);
  const [applied, setApplied] = useState<Record<string, PlanEdit[]>>({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const run = useCallback(async (fn: () => Promise<void>) => {
    setBusy(true); setMsg(""); setErr("");
    try { await fn(); } catch (e) { setErr(msgOf(e)); } finally { setBusy(false); }
  }, []);
  const refresh = useCallback(async (domainId: string) => {
    const [q, ov] = await Promise.all([listQuests(browserApi()), getOverview(browserApi(), domainId)]);
    setQuests(q.open); setO(ov);
  }, []);

  useEffect(() => {
    const ok = signedIn(browserApi()); setAuthed(ok); setMade(loadMade());
    if (ok) run(async () => { const r = await listOwnerDomains(browserApi()); setDomains(r.domains); if (r.domains[0]) setId(r.domains[0].id); });
  }, [run]);
  useEffect(() => { if (id) run(() => refresh(id)); }, [id, run, refresh]);

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Auto-fix</h1><p><Link href="/app/login">Sign in</Link> to see what we can fix for you.</p></main>;
  if (domains && !domains.length) return <main className="pp-main pp-main--narrow"><h1>Auto-fix</h1><p>No verified domain yet. <Link href="/order/monitor">Verify your domain</Link> first. Verifying proves the site is yours, so we only ever change records you control.</p></main>;

  const fix = (check: string) => run(async () => {
    const r = await oneTapFix(browserApi(), id, check);
    const plan = (r as unknown as { plan?: { summary?: string; edits?: PlanEdit[] } | null }).plan;
    if (r.fixId && (r.result === "proven" || r.result === "partial")) {
      const next = addMade(made, { fixId: r.fixId, domainId: id, check, at: Date.now(), summary: plan?.summary ?? r.detail, undone: false });
      setMade(next); saveMade(next);
      if (plan?.edits) setApplied((a) => ({ ...a, [r.fixId as string]: plan.edits as PlanEdit[] }));
    }
    setO(r.overview); setQuests((await listQuests(browserApi())).open);
    setMsg(FIX_RESULT_TEXT[r.result] ?? r.detail);
  });
  const undo = (m: MadeFix) => run(async () => {
    setO(await undoFix(browserApi(), m.domainId, m.fixId));
    const next = markUndone(made, m.fixId, m.domainId); setMade(next); saveMade(next);
    setQuests((await listQuests(browserApi())).open);
    setMsg("Undone. The exact previous records are back.");
  });

  const ready = fixable(quests, id), manual = needsYou(quests, id);
  const mine = made.filter((m) => m.domainId === id).sort((a, b) => b.at - a.at);
  const history = o ? historyRows(o.events as never) : [];

  return (
    <main className="pp-main">
      <div className={s.wrap}>
        <header>
          <p className={s.eyebrow}>Your plan</p>
          <h1>Auto-fix</h1>
          <p className={s.meta}>We only change DNS records for a domain you have verified. {HOW_IT_WORKS}</p>
        </header>
        {domains && domains.length > 1 && (
          <label>Domain <select className={s.select} value={id} onChange={(e) => setId(e.target.value)}>{domains.map((d) => <option key={d.id} value={d.id}>{d.domain}</option>)}</select></label>
        )}
        {msg && <p className={s.status} role="status" aria-live="polite">{msg}</p>}
        {err && <div className={`${s.card} ${s.err}`} role="alert" data-testid="autofix-error"><h2 className={s.title}>We could not complete that</h2><p className={s.meta}>{err}</p></div>}

        <section className={s.card} aria-labelledby="af-now">
          <p className={s.eyebrow}>Ready now</p>
          <h2 id="af-now" className={s.title}>What we can fix for you</h2>
          {!o && !msg && !err && <div className={s.skel} role="status" data-testid="autofix-loading"><span className={s.srOnly}>Loading</span><span className={s.bar} aria-hidden="true" /><span className={s.bar} aria-hidden="true" /></div>}
          {o && !ready.length && <p className={s.empty}>Nothing is waiting for a one tap fix right now. A fix shows here when a scan finds a fault we can correct safely.</p>}
          {ready.map((q) => { const x = explain(q.check); return (
            <div key={q.id} className={s.row}>
              <div className={s.rowHead}><span className={s.label}>{q.title}</span><span className={s.when}>about {q.minutesByHand} min by hand</span></div>
              <p className={s.meta}>Found: {q.evidence}</p>
              <p className={s.meta}>What it does: {x.what}</p>
              <p className={s.meta}>What it touches: {x.touches}</p>
              <p className={s.meta}>{UNDO_NOTE}</p>
              <div className={s.actions}><button type="button" className={BTN} disabled={busy} onClick={() => fix(q.check)}>FIX THIS NOW</button></div>
            </div>
          ); })}
        </section>

        {manual.length > 0 && (
          <section className={s.card} aria-labelledby="af-manual">
            <p className={s.eyebrow}>Needs you</p>
            <h2 id="af-manual" className={s.title}>Not safe to automate</h2>
            <p className={s.meta}>These need a detail only you or your provider has, so we do not guess. We never make these changes for you.</p>
            {manual.map((q) => <div key={q.id} className={s.row}><span className={s.label}>{q.title}</span><p className={s.meta}>{q.evidence}</p></div>)}
            <div className={s.actions}><Link className={BTN} href="/app">See the steps on My Level</Link></div>
          </section>
        )}

        <section className={s.card} aria-labelledby="af-mine">
          <p className={s.eyebrow}>Undo</p>
          <h2 id="af-mine" className={s.title}>Fixes made from this browser</h2>
          <p className={s.meta}>The undo button needs the fix reference, which this browser keeps. Fixes made elsewhere appear in the history below without an undo button here.</p>
          {!mine.length && <p className={s.empty}>No fixes made from this browser for this domain.</p>}
          {mine.map((m) => (
            <div key={m.domainId + m.fixId} className={s.row}>
              <div className={s.rowHead}><span className={s.label}>{m.check}: {m.undone ? "undone" : "applied"}</span><span className={s.when}>{when(m.at)}</span></div>
              <p className={s.meta}>{m.summary}</p>
              {applied[m.fixId]?.map((e, i) => <pre key={i} className={s.diff}>{`${e.name}\nbefore: ${e.before.join(" | ") || "(none)"}\nafter:  ${e.after.join(" | ") || "(none)"}`}</pre>)}
              {!m.undone && <div className={s.actions}><button type="button" className={BTN} disabled={busy} onClick={() => undo(m)}>UNDO THIS CHANGE</button></div>}
            </div>
          ))}
        </section>

        <section className={s.card} aria-labelledby="af-hist">
          <p className={s.eyebrow}>History</p>
          <h2 id="af-hist" className={s.title}>Every fix attempt on this domain</h2>
          <p className={s.meta}>From the domain log, which keeps the most recent entries only.</p>
          {o && !history.length && <p className={s.empty}>No fix attempts yet.</p>}
          {history.map((h, i) => <div key={i} className={s.row}><div className={s.rowHead}><span className={s.label}>{h.label}{h.check ? `: ${h.check}` : ""}</span><span className={s.when}>{when(h.at)}</span></div><p className={s.meta}>{h.detail}</p></div>)}
        </section>
      </div>
    </main>
  );
}
