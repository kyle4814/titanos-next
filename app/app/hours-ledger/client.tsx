"use client";

import "@/app/app/portal.css";
import css from "./hours.module.css";

import Link from "next/link";
import { CheckCircle2, RotateCcw, Undo2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { getHoursLedger, type HoursLedger, type LedgerEntry } from "@/lib/hoursledger";
import { EMPTY_TEXT, MODELLED_NOTE, NOT_BUILT_TEXT, REASON_LABEL, REASON_TEXT, countedSum, dateText, filterDomain, hoursText, minutesText, modelledLine, reversedLine, splitEntries } from "./model";

export default function HoursLedgerClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<HoursLedger | null>(null);
  const [err, setErr] = useState("");
  const [dom, setDom] = useState("all");

  const load = useCallback(async () => {
    setErr("");
    try { setData(await getHoursLedger(browserApi())); }
    catch (e) {
      if (e instanceof ApiError && e.status === 401) { setAuthed(false); return; }
      setErr(errorText(e));
    }
  }, []);
  useEffect(() => { const ok = signedIn(browserApi()); setAuthed(ok); if (ok) void load(); }, [load]);

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Hours given back</h1><p><Link href="/app/login">Sign in</Link> to see your hours.</p></main>;

  const rows = data ? filterDomain(data.entries, dom) : [];
  const { counted, reversed } = splitEntries(rows);
  const shownMinutes = data ? (dom === "all" ? data.total.minutes : data.domains.find((d) => d.domainId === dom)?.minutes ?? 0) : 0;
  const shownHours = Math.round((shownMinutes / 60) * 10) / 10;
  const mismatch = !!data && dom === "all" && countedSum(data.entries) !== data.total.minutes;

  return (
    <main className="pp-main pp-main--narrow">
      <header className={css.head}>
        <span className={css.eyebrow}>Time given back</span>
        <h1 className={css.title}>Hours given back</h1>
        <p className={css.lede}>One row for each fix a re-scan proved, with the minutes by hand against the minutes with the plan. A fix that was undone, or a fault that came back, is listed as reversed and adds nothing.</p>
      </header>

      {err && (
        <div className={`${css.card} ${css.err}`} role="alert">
          <h2 className={css.name}>We could not load this</h2>
          <p className={css.sub}>{err}</p>
          <p className={css.sub}>{NOT_BUILT_TEXT}</p>
          <button type="button" className={`pe-btn pe-btn--dark pe-btn--sm ${css.retry}`} onClick={() => void load()}>Try again</button>
        </div>
      )}
      {!data && !err && authed && <div role="status" className={css.stack}><span className={css.sr}>Loading</span><div className={css.skel} /><div className={css.skel} /></div>}

      {data && (<>
        <section className={css.tiles} aria-label="Totals">
          <div className={`${css.tile} ${css.tileWide}`}>
            <span className={css.label}>Hours given back</span>
            <span className={css.big}>{hoursText(shownHours)}</span>
            <p className={css.sub}>{minutesText(shownMinutes)} counted, from {counted.length} proven {counted.length === 1 ? "fix" : "fixes"}</p>
            <span className={css.cap}>MODELLED</span>
          </div>
          <div className={css.tile}><span className={css.label}>Counted rows</span><span className={css.big}>{counted.length}</span><p className={css.sub}>Proven by re-scan</p></div>
          <div className={css.tile}><span className={css.label}>Reversed rows</span><span className={css.big}>{reversed.length}</span><p className={css.sub}>Listed, not counted</p></div>
        </section>
        <p className={css.sub}>{MODELLED_NOTE}</p>
        {mismatch && <p className={css.sub} role="status">The rows below add to {minutesText(countedSum(data.entries))}, which differs from the total above. The total is the one the overview uses.</p>}

        {data.domains.length > 1 && (
          <div className={css.chips} role="group" aria-label="Show one domain or all">
            <button type="button" className={css.chip} aria-pressed={dom === "all"} onClick={() => setDom("all")}>All domains</button>
            {data.domains.map((d) => <button key={d.domainId} type="button" className={css.chip} aria-pressed={dom === d.domainId} onClick={() => setDom(d.domainId)}>{d.domain}</button>)}
          </div>
        )}

        <h2 className={css.h2}>Counted</h2>
        {!counted.length && <div className={`${css.card} ${css.dashed}`}><h3 className={css.name}>No hours counted yet</h3><p className={css.sub}>{EMPTY_TEXT}</p></div>}
        {!!counted.length && <ul className={css.list}>{counted.map((r) => <Row key={r.id} r={r} />)}</ul>}

        <h2 className={css.h2}>Reversed</h2>
        {!reversed.length && <div className={`${css.card} ${css.quiet}`}><p className={css.sub}>Nothing reversed. No fix has been undone and no fault has returned.</p></div>}
        {!!reversed.length && <ul className={css.list}>{reversed.map((r) => <Row key={r.id} r={r} />)}</ul>}

        {!!rows.length && (
          <details className={css.card}>
            <summary>Show the numbers</summary>
            <div className={css.tablewrap} tabIndex={0} aria-label="The ledger as a table">
              <table className={css.table}>
                <caption className={css.sr}>Hours given back, one row per fix</caption>
                <thead><tr><th scope="col">Domain</th><th scope="col">Check</th><th scope="col">Status</th><th scope="col" className={css.num}>By hand</th><th scope="col" className={css.num}>With plan</th><th scope="col" className={css.num}>Counted</th></tr></thead>
                <tbody>{rows.map((r) => (
                  <tr key={r.id}><td>{r.domain}</td><td>{r.check}</td><td>{r.kind === "counted" ? "Proven fixed" : REASON_LABEL[r.reason!].toLowerCase()}</td><td className={css.num}>{r.minutesByHand}</td><td className={css.num}>{r.minutesWithPlan}</td><td className={css.num}>{r.countedMinutes}</td></tr>
                ))}</tbody>
              </table>
            </div>
            <p className={css.sub}>Minutes, all MODELLED.</p>
          </details>
        )}
        <p className={css.foot}>{data.floor} We read public DNS records only and touch nothing on your servers. This page runs no scan.</p>
      </>)}
    </main>
  );
}

function Row({ r }: { r: LedgerEntry }) {
  const rev = r.kind === "reversed";
  const when = dateText(r.at);
  return (
    <li className={`${css.card} ${rev ? css.rev : ""}`} data-entry-id={r.id} data-kind={r.kind}>
      <p className={css.dom}>{r.domain}</p>
      <div className={css.row}>
        <h3 className={css.name}>{r.title}</h3>
        <span className={`${css.fig} ${rev ? css.figOff : ""}`} aria-label={rev ? "Not counted" : `${r.countedMinutes} minutes counted, modelled`}>{rev ? "0 min" : minutesText(r.countedMinutes)}</span>
      </div>
      <div className={css.row}>
        {rev
          ? <span className={`${css.pill} ${r.reason === "fault_returned" ? css.pReturned : css.pReversed}`}>{r.reason === "fault_returned" ? <RotateCcw size={14} aria-hidden="true" /> : <Undo2 size={14} aria-hidden="true" />}{REASON_LABEL[r.reason!]}</span>
          : <span className={`${css.pill} ${css.pProven}`}><CheckCircle2 size={14} aria-hidden="true" />PROVEN FIXED</span>}
        <span className={css.cap}>{r.check} · MODELLED</span>
      </div>
      <p className={css.sub}>{rev ? reversedLine(r) : modelledLine(r)}</p>
      <p className={css.sub}>{rev ? REASON_TEXT[r.reason!] : r.note}{when ? ` ${rev ? "Reversed" : "Re-scan passed"} ${when}.` : ""}</p>
    </li>
  );
}
