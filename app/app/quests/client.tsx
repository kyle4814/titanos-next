"use client";

import "@/app/app/portal.css";
import css from "./quests.module.css";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { FIX_RESULT_TEXT, OWNER_ERRORS, STATE_LABEL, getOverview, listOwnerDomains, listQuests, oneTapFix, undoFix, type OwnerQuestRow, type OwnerQuests } from "@/lib/owner";
import { CircleCheck, CircleHelp, Circle, Eye, RotateCcw, Inbox } from "lucide-react";
import { actionLabel, effortLine, groupByDomain, summarise, toDomainXp, type DomainXp } from "./model";

type Filter = "all" | "REGRESSED" | "OPEN" | "PROVEN_FIXED";
const CHIPS: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, { id: "REGRESSED", label: "Fault returned" }, { id: "OPEN", label: "Not fixed yet" }, { id: "PROVEN_FIXED", label: "Proven" }];
const PILL: Record<string, { label: string; Icon: typeof Eye }> = {
  PROVEN_FIXED: { label: "PROVEN FIXED", Icon: CircleCheck },
  REGRESSED: { label: "FAULT RETURNED", Icon: RotateCcw },
  MONITORING: { label: "MONITORING", Icon: Eye },
  OPEN: { label: "NOT FIXED YET", Icon: Circle },
  UNKNOWN: { label: "COULD NOT BE READ", Icon: CircleHelp },
};
function StatePill({ state }: { state: string }) {
  const { label, Icon } = PILL[state] ?? PILL.UNKNOWN;
  return <span className={`${css.statePill} ${css["p" + state] ?? css.pUNKNOWN}`} title={STATE_LABEL[state as keyof typeof STATE_LABEL]} data-state={state}><Icon size={14} aria-hidden="true" />{label}</span>;
}

const msgOf = (e: unknown) => (e instanceof ApiError && OWNER_ERRORS[e.code]) || errorText(e);

export default function QuestsClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<OwnerQuests | null>(null);
  const [xp, setXp] = useState<DomainXp[] | null>(null);
  const [msg, setMsg] = useState("");
  const [loadErr, setLoadErr] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState<string | null>(null);
  const [undo, setUndo] = useState<{ domainId: string; fixId: string } | null>(null);

  const load = useCallback(async () => {
    const api = browserApi();
    const [q, d] = await Promise.all([listQuests(api), listOwnerDomains(api)]);
    setData(q);
    const ovs = await Promise.all(d.domains.map((x) => getOverview(api, x.id).then((o) => toDomainXp(x.id, o))));
    setXp(ovs); setLoadErr("");
  }, []);
  const run = useCallback(async (fn: () => Promise<void>) => {
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(msgOf(e)); } finally { setBusy(false); }
  }, []);
  const first = useCallback(async () => { setLoadErr(""); setBusy(true); try { await load(); } catch (e) { setLoadErr(msgOf(e)); } finally { setBusy(false); } }, [load]);
  useEffect(() => { const ok = signedIn(browserApi()); setAuthed(ok); if (ok) first(); }, [first]);

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Quests</h1><p><Link href="/app/login">Sign in</Link> to see your quests.</p></main>;
  const ready = data && xp;
  if (ready && !xp.length) return <main className="pp-main pp-main--narrow"><h1>Quests</h1><div className={css.empty}><Inbox size={28} aria-hidden="true" /><h2 className={css.h3}>No verified domain yet</h2><p className={css.meta}>Verifying proves the site is yours, and quests start from the first scan.</p><Link className="pe-btn pe-btn--gold pe-btn--sm" href="/order/monitor">Verify your domain</Link></div></main>;

  const fix = (q: OwnerQuestRow) => run(async () => {
    const r = await oneTapFix(browserApi(), q.domainId, q.check);
    setUndo(r.fixId && (r.result === "proven" || r.result === "partial") ? { domainId: q.domainId, fixId: r.fixId } : null);
    setMsg(FIX_RESULT_TEXT[r.result] ?? r.detail);
    await load();
  });
  const cOpen = data ? data.open.filter((q) => q.state !== "REGRESSED").length : 0;
  const cBack = data ? data.open.filter((q) => q.state === "REGRESSED").length : 0;
  const visibleOpen = data ? data.open.filter((q) => filter === "all" || q.state === filter) : [];
  const sum = ready ? summarise(data.open, data.done, xp) : null;

  return (
    <main className="pp-main pp-main--narrow">
      <header className={css.head}>
        <span className={css.eyebrow}>Next steps</span>
        <h1 className={css.title}>Quests</h1>
        <p className={css.meta}>Each quest is one real fault found by our scan. XP is only paid out once a re-scan proves the fault is gone.</p>
      </header>
      {msg && <p role="status" className={css.status}>{msg}</p>}
      {!ready && !loadErr && <div className={css.skelWrap} role="status"><span className={css.vh}>Loading your quests.</span><div className={css.skel} /><div className={css.skel} /><div className={css.skel} /></div>}
      {loadErr && !ready && (
        <div className={css.err} role="alert">
          <h2 className={css.h3}>We could not load this</h2>
          <p className={css.meta}>{loadErr}</p>
          <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={first}>Try again</button>
        </div>
      )}
      {ready && sum && (<>
        <div className={css.totals} aria-label="Your totals">
          {xp.map((d) => <div key={d.domainId} className={css.stat}><b>Level {d.level}</b><span>{d.levelName}, {d.xp} XP earned ({d.domain})</span></div>)}
          <div className={css.stat}><b>{sum.openXp} XP</b><span>on offer across {sum.openCount} open {sum.openCount === 1 ? "quest" : "quests"}</span></div>
        </div>
        <dl className={css.counts} aria-label="Counts by state">
          <div className={css.count}><dt>Not fixed yet</dt><dd>{cOpen}</dd></div>
          <div className={`${css.count} ${cBack ? css.countAlert : ""}`}><dt>Fault returned</dt><dd>{cBack}</dd></div>
          <div className={css.count}><dt>Proven fixed</dt><dd>{data.done.length}</dd></div>
        </dl>
        <div className={css.chips} role="group" aria-label="Filter by state">
          {CHIPS.map((c) => <button key={c.id} type="button" className={css.chip} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.label} ({c.id === "all" ? cOpen + cBack + data.done.length : c.id === "OPEN" ? cOpen : c.id === "REGRESSED" ? cBack : data.done.length})</button>)}
        </div>
        {undo && <div className={css.actions}><button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => run(async () => { await undoFix(browserApi(), undo.domainId, undo.fixId); setUndo(null); setMsg("Undone. The exact previous records are back."); await load(); })}>UNDO THE LAST CHANGE</button></div>}

        {filter !== "PROVEN_FIXED" && (<>
        <h2 className={css.h2}>Open quests</h2>
        {!data.open.length && <div className={css.empty}><Inbox size={28} aria-hidden="true" /><h3 className={css.h3}>Nothing open</h3><p className={css.meta}>{sum.doneCount ? "Every quest we found has been proven fixed." : "If you have not scanned yet, run a scan from My Level first: no scan means no quests, not a clean result."}</p></div>}
        {data.open.length > 0 && !visibleOpen.length && <div className={css.empty}><h3 className={css.h3}>Nothing matches</h3><p className={css.meta}>No open quests match this filter.</p></div>}
        {groupByDomain(visibleOpen).map((g) => (
          <section key={g.domainId} className={css.stack} aria-label={`Open quests for ${g.domain}`}>
            {xp.length > 1 && <p className={css.dom}>{g.domain}</p>}
            {g.rows.map((q) => (
              <article key={q.id} className={`${css.card} ${q.state === "REGRESSED" ? css.cardAlert : ""}`} data-quest-id={q.id}>
                <div className={css.row}>
                  <h3 className={css.h3}>{q.title}</h3>
                  <span className={css.xp}>+{q.xp} XP</span>
                </div>
                <div className={css.row}>
                  <StatePill state={q.state} />
                  <span className={`${css.pill} ${q.severity === "FAIL" ? css.fail : ""}`}>{q.severity === "FAIL" ? "Failing" : "Warning"} · {q.check}</span>
                </div>
                <p className={css.meta}>{effortLine(q)}</p>
                {(q.kind === "auto" || shown === q.id) && <p className={q.kind === "guided" ? css.steps : css.meta}>{q.evidence}</p>}
                <div className={css.actions}>
                  {q.kind === "auto"
                    ? <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => fix(q)}>{actionLabel(q)}</button>
                    : <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" aria-expanded={shown === q.id} onClick={() => setShown(shown === q.id ? null : q.id)}>{actionLabel(q)}</button>}
                  <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app">Open on My Level</Link>
                </div>
                {q.kind === "auto" && <p className={css.meta}>Needs your DNS provider connected. If it is not, we say so and change nothing.</p>}
              </article>
            ))}
          </section>
        ))}
        </>)}

        {(filter === "all" || filter === "PROVEN_FIXED") && (<>
        <h2 className={css.h2}>Completed</h2>
        {!data.done.length && <div className={css.empty}><Inbox size={28} aria-hidden="true" /><h3 className={css.h3}>None yet</h3><p className={css.meta}>A quest lands here only after a re-scan proves it fixed.</p></div>}
        {data.done.map((q) => (
          <article key={q.id} className={`${css.card} ${css.done}`} data-quest-id={q.id}>
            <div className={css.row}><h3 className={css.h3}>{q.title}</h3><span className={css.xp}>{q.xp} XP earned</span></div>
            <div className={css.row}><StatePill state={q.state} /><span className={css.meta}>{q.domain}</span></div>
            <p className={css.meta}>{q.evidence}</p>
          </article>
        ))}
        </>)}
      </>)}
    </main>
  );
}
