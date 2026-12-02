"use client";

import "@/app/app/portal.css";
import css from "./schedule.module.css";

import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { SCHEDULE_ERRORS, getSchedules, setSchedule, type Cadence, type ScheduleRowView } from "@/lib/schedule";
import { CADENCE_HELP, CADENCE_LABEL, SAVED_NOTE, canPick, gateText, lastText, monitorText, nextText, statusAfterSave } from "./model";

const msgOf = (e: unknown) => (e instanceof ApiError && SCHEDULE_ERRORS[e.code]) || errorText(e);
const ORDER: Cadence[] = ["off", "weekly", "daily"];

export default function ScheduleClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready" | "failed">("loading");
  const [rows, setRows] = useState<ScheduleRowView[]>([]);
  const [draft, setDraft] = useState<Record<string, Cadence>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, { text: string; bad: boolean }>>({});
  const [loadMsg, setLoadMsg] = useState("");

  const load = useCallback(async () => {
    setPhase("loading"); setLoadMsg("");
    try { const r = await getSchedules(browserApi()); setRows(r.schedules); setDraft({}); setPhase("ready"); }
    catch (e) { setLoadMsg(msgOf(e)); setPhase("failed"); }
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const save = async (r: ScheduleRowView) => {
    const c = draft[r.domainId] ?? r.cadence;
    if (busy || c === r.cadence) return;
    setBusy(r.domainId); setStatus((s) => ({ ...s, [r.domainId]: { text: "", bad: false } }));
    try {
      const out = await setSchedule(browserApi(), r.domainId, c);
      setRows((rs) => rs.map((x) => (x.domainId === r.domainId ? out.schedule : x)));
      setDraft((d) => { const n = { ...d }; delete n[r.domainId]; return n; });
      setStatus((s) => ({ ...s, [r.domainId]: { text: statusAfterSave(out.schedule), bad: false } }));
    } catch (e) { setStatus((s) => ({ ...s, [r.domainId]: { text: msgOf(e), bad: true } })); }
    setBusy(null);
  };

  return (
    <main className="pp-main pp-main--narrow">
      <p><a href="/app/account" className={css.link}>Back to Account</a></p>
      <span className={css.eyebrow}>Plan</span>
      <h1>Re-scan schedule</h1>
      <p>Choose how often each verified domain is planned for a re-scan. {SAVED_NOTE}</p>
      {phase === "loading" && <div className={css.wrap} role="status"><span className={css.srOnly}>Loading</span><div className={css.skel} /><div className={css.skel} /></div>}
      {phase === "signedout" && <p>Sign in from any <a href="/app/login" className={css.link}>login page</a> to set a schedule.</p>}
      {phase === "failed" && (
        <div className={`${css.card} ${css.err}`} role="alert">
          <h2 className={css.title}>We could not load this</h2>
          <p className={css.meta}>{loadMsg}</p>
          <div className={css.actions}><button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={load}>Try again</button></div>
        </div>
      )}
      {phase === "ready" && rows.length === 0 && (
        <div className={css.empty} data-testid="no-domains">
          <h2 className={css.title}>No verified domains yet</h2>
          <p className={css.meta}>Schedules are only for domains you have proven you own.</p>
          <a className="pe-btn pe-btn--gold pe-btn--sm" href="/app/estate">Go to your domains</a>
        </div>
      )}
      {phase === "ready" && rows.length > 0 && (
        <div className={css.wrap}>
          {rows.map((r) => {
            const pick = draft[r.domainId] ?? r.cadence, st = status[r.domainId], changed = pick !== r.cadence, gate = gateText(r);
            return (
              <section key={r.domainId} className={css.card} aria-labelledby={`sc-${r.domainId}`} data-testid="schedule-card">
                <h2 id={`sc-${r.domainId}`} className={css.title}>{r.domain}</h2>
                <dl className={css.facts}>
                  <div className={css.fact}><dt>Last scan</dt><dd data-testid="last">{lastText(r)}</dd></div>
                  <div className={css.fact}><dt>Next planned scan</dt><dd data-testid="next">{nextText(r)}</dd></div>
                  <div className={css.fact}><dt>Saved choice</dt><dd data-testid="saved">{CADENCE_LABEL[r.cadence]}</dd></div>
                </dl>
                <p className={css.caption}>{monitorText(r)}</p>
                <fieldset className={css.choices}>
                  <legend>How often</legend>
                  {ORDER.map((c) => {
                    const ok = canPick(r, c);
                    return (
                      <label key={c} className={css.choice} data-on={pick === c} data-off={!ok}>
                        <input type="radio" name={`cad-${r.domainId}`} value={c} checked={pick === c} disabled={!ok} onChange={() => setDraft((d) => ({ ...d, [r.domainId]: c }))} />
                        <span className={css.choiceText}><span className={css.choiceName}>{CADENCE_LABEL[c]}</span><span className={css.caption}>{CADENCE_HELP[c]}</span></span>
                      </label>
                    );
                  })}
                  {gate && <p className={css.gate} data-testid="gate">{gate} <a href="/app/shop" className={css.link}>Open the shop</a></p>}
                </fieldset>
                <div className={css.actions}>
                  <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={!changed || busy !== null} onClick={() => save(r)}>{busy === r.domainId ? "Saving..." : "Save choice"}</button>
                </div>
                {st?.text && <p role={st.bad ? "alert" : "status"} className={`${css.status} ${st.bad ? css.err : ""}`}>{st.text}</p>}
              </section>
            );
          })}
        </div>
      )}
      <p className={css.caption}>We read public DNS records only and touch nothing on your servers.</p>
    </main>
  );
}
