"use client";

import "@/app/app/portal.css";
import css from "./quests.module.css";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { FIX_RESULT_TEXT, OWNER_ERRORS, STATE_LABEL, getOverview, listOwnerDomains, listQuests, oneTapFix, undoFix, type OwnerQuestRow, type OwnerQuests } from "@/lib/owner";
import { actionLabel, effortLine, groupByDomain, summarise, toDomainXp, type DomainXp } from "./model";

const msgOf = (e: unknown) => (e instanceof ApiError && OWNER_ERRORS[e.code]) || errorText(e);

export default function QuestsClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<OwnerQuests | null>(null);
  const [xp, setXp] = useState<DomainXp[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState<string | null>(null);
  const [undo, setUndo] = useState<{ domainId: string; fixId: string } | null>(null);

  const load = useCallback(async () => {
    const api = browserApi();
    const [q, d] = await Promise.all([listQuests(api), listOwnerDomains(api)]);
    setData(q);
    const ovs = await Promise.all(d.domains.map((x) => getOverview(api, x.id).then((o) => toDomainXp(x.id, o))));
    setXp(ovs);
  }, []);
  const run = useCallback(async (fn: () => Promise<void>) => {
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(msgOf(e)); } finally { setBusy(false); }
  }, []);
  useEffect(() => { const ok = signedIn(browserApi()); setAuthed(ok); if (ok) run(load); }, [run, load]);

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Quests</h1><p><Link href="/app/login">Sign in</Link> to see your quests.</p></main>;
  const ready = data && xp;
  if (ready && !xp.length) return <main className="pp-main pp-main--narrow"><h1>Quests</h1><p>No verified domain yet. <Link href="/order/monitor">Verify your domain</Link> to get quests. Verifying proves the site is yours.</p></main>;

  const fix = (q: OwnerQuestRow) => run(async () => {
    const r = await oneTapFix(browserApi(), q.domainId, q.check);
    setUndo(r.fixId && (r.result === "proven" || r.result === "partial") ? { domainId: q.domainId, fixId: r.fixId } : null);
    setMsg(FIX_RESULT_TEXT[r.result] ?? r.detail);
    await load();
  });
  const sum = ready ? summarise(data.open, data.done, xp) : null;

  return (
    <main className="pp-main pp-main--narrow">
      <header className={css.head}>
        <span className={css.eyebrow}>Next steps</span>
        <h1 className={css.title}>Quests</h1>
        <p className={css.meta}>Each quest is one real fault found by our scan. XP is only paid out once a re-scan proves the fault is gone.</p>
      </header>
      {msg && <p role="status">{msg}</p>}
      {!ready && !msg && <p role="status" aria-busy="true">Loading your quests.</p>}
      {ready && sum && (<>
        <div className={css.totals} aria-label="Your totals">
          {xp.map((d) => <div key={d.domainId} className={css.stat}><b>Level {d.level}</b><span>{d.levelName}, {d.xp} XP earned ({d.domain})</span></div>)}
          <div className={css.stat}><b>{sum.openXp} XP</b><span>on offer across {sum.openCount} open {sum.openCount === 1 ? "quest" : "quests"}</span></div>
        </div>
        {undo && <div className={css.actions}><button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => run(async () => { await undoFix(browserApi(), undo.domainId, undo.fixId); setUndo(null); setMsg("Undone. The exact previous records are back."); await load(); })}>UNDO THE LAST CHANGE</button></div>}

        <h2 className={css.h2}>Open quests</h2>
        {!data.open.length && <div className={css.card}><p className={css.meta}>{sum.doneCount ? "Nothing open. Every quest we found has been proven fixed." : "Nothing open. If you have not scanned yet, run a scan from My Level first: no scan means no quests, not a clean result."}</p></div>}
        {groupByDomain(data.open).map((g) => (
          <section key={g.domainId} className={css.stack} aria-label={`Open quests for ${g.domain}`}>
            {xp.length > 1 && <p className={css.dom}>{g.domain}</p>}
            {g.rows.map((q) => (
              <article key={q.id} className={css.card} data-quest-id={q.id}>
                <div className={css.row}>
                  <h3 style={{ margin: 0 }}>{q.title}</h3>
                  <span className={css.xp}>+{q.xp} XP</span>
                </div>
                <div className={css.row}>
                  <span className={`${css.pill} ${q.severity === "FAIL" ? css.fail : ""}`}>{q.severity === "FAIL" ? "Failing" : "Warning"} · {q.check}</span>
                  <span className={css.pill}>{STATE_LABEL[q.state]}</span>
                </div>
                <p className={css.meta}>{effortLine(q)}</p>
                {(q.kind === "auto" || shown === q.id) && <p className={q.kind === "guided" ? css.steps : css.meta}>{q.evidence}</p>}
                <div className={css.actions}>
                  {q.kind === "auto"
                    ? <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={() => fix(q)}>{actionLabel(q)}</button>
                    : <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setShown(shown === q.id ? null : q.id)}>{actionLabel(q)}</button>}
                  <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app">Open on My Level</Link>
                </div>
                {q.kind === "auto" && <p className={css.meta}>Needs your DNS provider connected. If it is not, we say so and change nothing.</p>}
              </article>
            ))}
          </section>
        ))}

        <h2 className={css.h2}>Completed</h2>
        {!data.done.length && <div className={css.card}><p className={css.meta}>None yet. A quest lands here only after a re-scan proves it fixed.</p></div>}
        {data.done.map((q) => (
          <article key={q.id} className={`${css.card} ${css.done}`} data-quest-id={q.id}>
            <div className={css.row}><h3 style={{ margin: 0 }}>{q.title}</h3><span className={css.xp}>{q.xp} XP earned</span></div>
            <p className={css.meta}>{q.domain} · {STATE_LABEL[q.state]}</p>
            <p className={css.meta}>{q.evidence}</p>
          </article>
        ))}
      </>)}
    </main>
  );
}
