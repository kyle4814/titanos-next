"use client";

import "@/app/app/portal.css";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import { FIX_RESULT_TEXT, OWNER_ERRORS, STATE_LABEL, listFindings, listOwnerDomains, listQuests, oneTapFix, requestHire, undoFix, type DomainRow, type OwnerFindingRow, type OwnerFindings, type OwnerQuestRow, type ProofState } from "@/lib/owner";
import { CircleCheck, CircleHelp, Circle, Eye, RotateCcw, Inbox } from "lucide-react";
import { HIRE_PROMISE, PILL_TEXT, STATE_ORDER, actionFor, applyFilters, canHire, domainOptions, emptyNote, questIndex, questKey, stateCounts, type StateFilter } from "./model";
import s from "./findings.module.css";

const day = (t: number) => new Date(t).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Brisbane" });
const when = day;

// Spec 5.3: one pill, five states, text label plus icon so colour is never the only signal.
const PILL: Record<ProofState, { label: string; Icon: typeof Eye }> = {
  PROVEN_FIXED: { label: "PROVEN FIXED", Icon: CircleCheck },
  REGRESSED: { label: "FAULT RETURNED", Icon: RotateCcw },
  MONITORING: { label: "MONITORING", Icon: Eye },
  OPEN: { label: "NOT FIXED YET", Icon: Circle },
  UNKNOWN: { label: "COULD NOT BE READ", Icon: CircleHelp },
};
function StatePill({ state }: { state: ProofState }) {
  const { label, Icon } = PILL[state] ?? PILL.UNKNOWN;
  return <span className={`${s.pill} ${s["p" + state]}`} title={STATE_LABEL[state]} data-state={state}><Icon size={14} aria-hidden="true" />{label}</span>;
}

const msgOf = (e: unknown) => { const code = (e as { code?: string })?.code; return (code && OWNER_ERRORS[code]) || errorText(e); };

export default function FindingsClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<OwnerFindings | null>(null);
  const [quests, setQuests] = useState<OwnerQuestRow[]>([]);
  const [domains, setDomains] = useState<DomainRow[]>([]);
  const [dom, setDom] = useState("all");
  const [st, setSt] = useState<StateFilter>("all");
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");
  const [loadErr, setLoadErr] = useState("");
  const [lastFix, setLastFix] = useState<{ domainId: string; fixId: string } | null>(null);
  const [guideOpen, setGuideOpen] = useState<string | null>(null);
  const [hireOpen, setHireOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    const api = browserApi();
    const [f, q, d] = await Promise.all([listFindings(api), listQuests(api), listOwnerDomains(api)]);
    setData(f); setQuests(q.open); setDomains(d.domains); setLoadErr("");
  }, []);
  const first = useCallback(() => { setLoadErr(""); load().catch((e) => setLoadErr(msgOf(e))); }, [load]);
  useEffect(() => {
    const ok = signedIn(browserApi()); setAuthed(ok);
    if (ok) first();
  }, [first]);

  const rows = data?.findings ?? [];
  const qIdx = useMemo(() => questIndex(quests), [quests]);
  const shown = useMemo(() => applyFilters(rows, dom, st), [rows, dom, st]);
  const counts = useMemo(() => stateCounts(rows), [rows]);
  const opts = useMemo(() => domainOptions(rows, domains), [rows, domains]);
  const note = emptyNote(rows.length, shown.length, domains.some((d) => d.lastScanAt));

  const run = async (key: string, fn: () => Promise<void>) => { setBusy(key); setMsg(""); try { await fn(); } catch (e) { setMsg(msgOf(e)); } finally { setBusy(""); } };
  const fix = (f: OwnerFindingRow) => run(questKey(f.domainId, f.check), async () => {
    const r = await oneTapFix(browserApi(), f.domainId, f.check);
    setLastFix(r.fixId && (r.result === "proven" || r.result === "partial") ? { domainId: f.domainId, fixId: r.fixId } : null);
    setMsg(`${f.domain} ${f.check}: ${FIX_RESULT_TEXT[r.result] ?? r.detail}`);
    await load();
  });
  const undo = () => lastFix && run("undo", async () => { await undoFix(browserApi(), lastFix.domainId, lastFix.fixId); setLastFix(null); setMsg("That fix was undone."); await load(); });
  const hire = (f: OwnerFindingRow) => run(questKey(f.domainId, f.check), async () => {
    const r = await requestHire(browserApi(), f.domainId, { check: f.check });
    setHireOpen(null);
    setMsg(r.duplicate ? `You already have an open request for ${f.domain} ${f.check}. We have it.` : `We have your request for ${f.domain} ${f.check}. We will reply by email.`);
  });

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Findings</h1><p><Link href="/app/login">Sign in</Link> to see your findings.</p></main>;
  const loading = authed === null || (authed && !data && !loadErr);
  return (
    <main className="pp-main">
      <header className={s.head}>
        <span className={s.eyebrow}>Your plan</span>
        <h1>Findings</h1>
        <p className={s.sub}>Every finding across your verified domains, worst first. A finding only shows as proven fixed after a re-scan proved it.</p>
      </header>
      {msg && <p role="status" className={s.status}>{msg}{lastFix && <> <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={!!busy} onClick={undo}>UNDO THAT FIX</button></>}</p>}
      {loading && <div className={s.skelWrap} role="status"><span className={s.vh}>Loading</span><div className={s.skeleton} /><div className={s.skeleton} /><div className={s.skeleton} /></div>}
      {loadErr && !data && (
        <div className={s.err} role="alert">
          <h2 className={s.h3}>We could not load this</h2>
          <p className={s.sub}>{loadErr}</p>
          <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={first}>Try again</button>
        </div>
      )}
      {data && (<>
        <dl className={s.counts} aria-label="Counts by state">
          <div className={s.count}><dt>Not fixed yet</dt><dd>{counts.OPEN}</dd></div>
          <div className={`${s.count} ${counts.REGRESSED ? s.countAlert : ""}`}><dt>Fault returned</dt><dd>{counts.REGRESSED}</dd></div>
          <div className={s.count}><dt>Could not be read</dt><dd>{counts.UNKNOWN}</dd></div>
          <div className={s.count}><dt>Proven fixed</dt><dd>{counts.PROVEN_FIXED}</dd></div>
        </dl>
        <div className={s.filters}>
          <label className={s.sub} htmlFor="f-dom">Domain</label>
          <select id="f-dom" className={s.sel} value={dom} onChange={(e) => setDom(e.target.value)}>
            <option value="all">All domains</option>
            {opts.map((d) => <option key={d.id} value={d.id}>{d.domain}</option>)}
          </select>
        </div>
        <div className={s.chips} role="group" aria-label="Filter by state">
          <button type="button" className={s.chip} aria-pressed={st === "all"} onClick={() => setSt("all")}>All ({counts.all})</button>
          {STATE_ORDER.map((x) => <button key={x} type="button" className={s.chip} aria-pressed={st === x} onClick={() => setSt(x)}>{PILL_TEXT[x]} ({counts[x]})</button>)}
        </div>
        {note && <div className={s.empty}><Inbox size={28} aria-hidden="true" /><h2 className={s.h3}>{rows.length ? "Nothing matches" : "No findings yet"}</h2><p className={s.sub}>{note}</p></div>}
        <ul className={s.list}>
          {shown.map((f) => {
            const k = questKey(f.domainId, f.check);
            const act = actionFor(f, qIdx.get(k));
            const q = qIdx.get(k);
            return (
              <li key={k} className={`${s.card} ${f.state === "REGRESSED" ? s.cardAlert : ""}`}>
                <StatePill state={f.state as ProofState} />
                <p className={s.dom}>{f.domain}</p>
                <h2 className={s.check}>{f.check}</h2>
                <p className={s.sub}>{f.detail}{f.unreadable ? " The last scan could not read it, so this is the last result we could read." : ""}</p>
                {f.proof && <p className={s.sub}>Proof: re-scan on {when(f.proof.at)}. {f.proof.detail}</p>}
                {f.state === "REGRESSED" && f.regressedAt && <p className={s.sub}>Fault returned on {when(f.regressedAt)}.</p>}
                <div className={s.btns}>
                  {act === "auto" && <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={!!busy} onClick={() => fix(f)}>FIX IT, ONE TAP (UNDOABLE)</button>}
                  {act !== "none" && <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" aria-expanded={guideOpen === k} onClick={() => setGuideOpen(guideOpen === k ? null : k)}>DIY GUIDE</button>}
                  {canHire(f) && <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" aria-expanded={hireOpen === k} onClick={() => setHireOpen(hireOpen === k ? null : k)}>HIRE US</button>}
                </div>
                {act === "auto" && <p className={s.sub}>One tap needs a connected DNS provider. Without one we say so and show the steps. Every fix is re-scanned and undone if it did not help.</p>}
                {guideOpen === k && (
                  <div className={s.guide}>
                    <p className={s.sub}>{q ? `${q.title}. ${q.evidence}` : f.detail}</p>
                    {q && <p className={s.sub}>About {q.minutesWithPlan} min with our plan, {q.minutesByHand} by hand (MODELLED estimate).</p>}
                    <p className={s.sub}>We do not guess records only your provider knows. <Link href="/scan">Open the full setup guide</Link>, then re-scan from <Link href="/app">My Level</Link> to prove it.</p>
                  </div>
                )}
                {hireOpen === k && (
                  <div className={s.guide}>
                    <p className={s.sub}>{HIRE_PROMISE}</p>
                    <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={!!busy} onClick={() => hire(f)}>SEND THE REQUEST</button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </>)}
    </main>
  );
}
