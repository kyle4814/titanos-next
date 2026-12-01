"use client";

import "@/app/app/portal.css";
import s from "./levelhistory.module.css";

import { useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { OWNER_ERRORS, listOwnerDomains, type DomainRow } from "@/lib/owner";
import { LEVEL_HISTORY_ERRORS, levelHistory, type LevelHistory } from "@/lib/levelhistory";
import { CHART, buildChart, dayAu, domainIdFromSearch } from "./model";

const msgOf = (e: unknown) => (e instanceof ApiError && (LEVEL_HISTORY_ERRORS[e.code] || OWNER_ERRORS[e.code])) || errorText(e);

// Business Level over time for one domain. Static export, so the domain comes from ?d=<domain id>, read in the browser.
// Without it the page lists your verified domains. Reading the page records today's level (one reading a day), nothing is back-filled.
export default function LevelHistoryClient() {
  const [id, setId] = useState<string | null | undefined>(undefined);
  const [hist, setHist] = useState<LevelHistory | null>(null);
  const [domains, setDomains] = useState<DomainRow[] | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const d = domainIdFromSearch(window.location.search);
    setId(d);
    if (!signedIn(browserApi())) { setMsg("Sign in from any order page to see your level history."); return; }
    if (d) levelHistory(browserApi(), d).then(setHist).catch((e) => setMsg(msgOf(e)));
    else listOwnerDomains(browserApi()).then((r) => setDomains(r.domains)).catch((e) => setMsg(msgOf(e)));
  }, []);

  const m = hist ? buildChart(hist.points) : null;
  const { w, h, left, right } = CHART;

  return (
    <main className="pp-main" id="main">
      <p><a href="/app">Back to dashboard</a></p>
      <h1>Level history</h1>
      <p className={s.meta}>Your Business Level, L1 to L10, one reading for each day you open this page or the dashboard history. We only know your level from the day we first record it, so nothing before that is shown.</p>
      {msg && <p className={s.status} role="status">{msg}</p>}
      <div className={s.wrap}>
        {id === null && domains && (
          <div className={s.card}>
            <h2 className={s.title}>Choose a domain</h2>
            {domains.length === 0 && <p className={s.meta}>No verified domains yet. Add and verify one from your dashboard.</p>}
            {domains.map((d) => (
              <div className={s.row} key={d.id}>
                <a className={s.link} href={`/app/level-history?d=${encodeURIComponent(d.id)}`}>{d.domain}</a>
                <span className={s.meta}>L{d.level} of 10, {d.levelName}</span>
              </div>
            ))}
          </div>
        )}
        {id && hist && m && (
          <>
            <div className={s.card}>
              <p className={s.label}>{hist.domain}</p>
              <p className={s.big}>L{hist.current.level} of 10</p>
              <p className={s.meta}>{hist.levelName}{hist.current.grade ? `, grade ${hist.current.grade}` : ", not scanned yet"}.</p>
              <p className={s.caption}>{m.startText}.</p>
            </div>
            <div className={s.card}>
              <h2 className={s.title}>{m.title}</h2>
              {m.kind === "chart" ? (
                <svg className={s.chart} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={m.summary}>
                  {m.yTicks.map((t) => (
                    <g key={t.level}>
                      <line className={s.grid} x1={left} x2={w - right} y1={t.y} y2={t.y} />
                      <text className={s.axis} x={left - 8} y={t.y + 4} textAnchor="end">L{t.level}</text>
                    </g>
                  ))}
                  <path className={s.line} d={m.path} />
                  {m.dots.map((p) => <circle key={`${p.x}-${p.y}`} className={s.dot} cx={p.x} cy={p.y} r={4}><title>{`${p.dayText}: L${p.level}`}</title></circle>)}
                  {m.xTicks.map((t) => <text key={t.label} className={s.axis} x={t.x} y={h - 10} textAnchor={t.anchor}>{t.label}</text>)}
                  {m.last && <text className={s.endLabel} x={m.last.x + 8} y={m.last.y + 5}>{m.last.label}</text>}
                </svg>
              ) : (
                <p className={s.meta}>{m.rows.length === 0 ? "No readings yet." : "A chart needs at least 3 readings. Until then, here are the numbers."} Come back on another day and the next reading is added.</p>
              )}
              {m.rows.length > 0 && (
                <details className={s.details} open={m.kind !== "chart"}>
                  <summary>Show the numbers</summary>
                  <div className={s.tableBox}>
                    <table className={s.table}>
                      <caption className={s.srOnly}>Level readings for {hist.domain}, oldest first</caption>
                      <thead><tr><th scope="col">Day</th><th scope="col">Level</th><th scope="col">Grade</th><th scope="col">Score</th></tr></thead>
                      <tbody>{m.rows.map((r) => <tr key={r.day}><td>{r.dayText}</td><td>L{r.level} of 10</td><td>{r.grade}</td><td>{r.score}</td></tr>)}</tbody>
                    </table>
                  </div>
                </details>
              )}
              <p className={s.caption}>Read from the stored scan state. We read public DNS records only and touch nothing on your servers.</p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
