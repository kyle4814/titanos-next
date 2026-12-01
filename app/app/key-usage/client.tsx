"use client";

import "@/app/app/portal.css";
import css from "./keyusage.module.css";

import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, signedIn } from "@/lib/portal";
import { getKeyUsage, listKeyRows, type KeyListRow, type KeyUsage } from "@/lib/keyusage";
import { ERRORS, NOT_RECORDED, barLevel, barWord, callsWord, credits, dayBars, dayLabel, dollars, keyName, pct, stamp } from "./model";

type Phase = "loading" | "signedout" | "error" | "ready";

export default function KeyUsageClient() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [message, setMessage] = useState("");
  const [keys, setKeys] = useState<KeyListRow[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [usage, setUsage] = useState<KeyUsage | null>(null);
  const [usageErr, setUsageErr] = useState("");
  const [busy, setBusy] = useState(false);

  const fail = (e: unknown) => {
    const code = e instanceof ApiError ? e.code : "";
    if (e instanceof ApiError && e.status === 401) { setPhase("signedout"); return; }
    setMessage(ERRORS[code] ?? (typeof navigator !== "undefined" && !navigator.onLine ? "You look offline. Check the connection and try again." : "Something went wrong reading this. Try again in a moment."));
  };

  const loadUsage = useCallback(async (id: string) => {
    setBusy(true); setUsageErr(""); setUsage(null);
    try { setUsage(await getKeyUsage(browserApi(), id)); }
    catch (e) { if (e instanceof ApiError && e.status === 401) setPhase("signedout"); else setUsageErr(e instanceof ApiError ? (ERRORS[e.code] ?? "We could not load this key's usage.") : "We could not load this key's usage."); }
    finally { setBusy(false); }
  }, []);

  const loadKeys = useCallback(async () => {
    setPhase("loading"); setMessage("");
    if (!signedIn(browserApi())) { setPhase("signedout"); return; }
    try {
      const rows = await listKeyRows(browserApi());
      setKeys(rows);
      const want = new URLSearchParams(window.location.search).get("key");
      const first = rows.find((r) => r.id === want) ?? rows.find((r) => !r.revoked) ?? rows[0];
      setPhase("ready");
      if (first) { setSel(first.id); loadUsage(first.id); }
    } catch (e) { setPhase("error"); fail(e); }
  }, [loadUsage]);

  useEffect(() => { loadKeys(); }, [loadKeys]);

  const choose = (id: string) => {
    setSel(id); loadUsage(id);
    try { const u = new URL(window.location.href); u.searchParams.set("key", id); window.history.replaceState(null, "", u.toString()); } catch { /* the URL is a convenience only */ }
  };

  return (
    <main className="pp-main pp-main--narrow">
      <a className={css.back} href="/app/keys">Back to API keys</a>
      <h1>Key usage</h1>
      <p>For each API key: how many calls it made, the credits it spent, and how close it is to its daily and total limits. Read from your credit ledger and call receipts. Nothing here changes a key.</p>

      {phase === "loading" && <p role="status">Loading your keys.</p>}
      {phase === "signedout" && <p>Sign in to see key usage. <a href="/app/login">Sign in</a></p>}
      {phase === "error" && (
        <div className={`${css.card} ${css.err}`} role="alert">
          <h2>We could not load this</h2>
          <p>{message}</p>
          <button className={`pe-btn pe-btn--dark pe-btn--sm ${css.retry}`} onClick={loadKeys}>Try again</button>
        </div>
      )}

      {phase === "ready" && keys.length === 0 && (
        <div className={css.empty}>
          <h2>No keys yet</h2>
          <p>Create a key on the <a href="/app/keys">API keys page</a> and its usage will show here once software starts calling with it.</p>
        </div>
      )}

      {phase === "ready" && keys.length > 0 && (
        <div className={css.stack}>
          <div className={css.picker} role="group" aria-label="Choose a key">
            {keys.map((k) => (
              <button key={k.id} type="button" className={css.pick} aria-pressed={sel === k.id} data-key-id={k.id} onClick={() => choose(k.id)}>
                {keyName(k)}{k.revoked ? " (revoked)" : ""}
              </button>
            ))}
          </div>
          {busy && <p role="status">Loading usage.</p>}
          {usageErr && (
            <div className={`${css.card} ${css.err}`} role="alert">
              <h2>We could not load this</h2>
              <p>{usageErr}</p>
              {sel && <button className={`pe-btn pe-btn--dark pe-btn--sm ${css.retry}`} onClick={() => loadUsage(sel)}>Try again</button>}
            </div>
          )}
          {usage && <Usage u={usage} />}
        </div>
      )}
    </main>
  );
}

function Usage({ u }: { u: KeyUsage }) {
  const callBars = dayBars(u.days, "calls");
  return (
    <>
      <div className={css.head}>
        <h2 className={css.code}>{keyName({ prefix: u.prefix, id: u.keyId })}</h2>
        <span className={`${css.pill} ${u.revoked ? css.pillOff : css.pillOn}`}>{u.revoked ? "REVOKED" : "ACTIVE"}</span>
      </div>
      <div className={css.tiles}>
        <div className={css.tile} data-tile="calls">
          <span className={css.label}>Calls</span>
          <span className={css.big}>{u.calls.toLocaleString("en-AU")}{u.callsCapped ? "+" : ""}</span>
          <span className={css.sub}>{u.callsCapped ? "Showing the most recent 1,000 receipts." : "All calls with a receipt."}</span>
        </div>
        <div className={css.tile} data-tile="spent">
          <span className={css.label}>Credits spent</span>
          <span className={css.big}>{u.spentTotal.toLocaleString("en-AU")}</span>
          <span className={css.sub}>{dollars(u.spentTotal)} at the example rate</span>
        </div>
        <div className={css.tile} data-tile="today">
          <span className={css.label}>Spent today</span>
          <span className={css.big}>{u.spentToday.toLocaleString("en-AU")}</span>
          <span className={css.sub}>UTC day, resets at midnight UTC</span>
        </div>
        <div className={css.tile} data-tile="last">
          <span className={css.label}>Last used</span>
          <span className={`${css.big} ${css.bigMute}`}>{u.lastUsedAt == null ? NOT_RECORDED : stamp(u.lastUsedAt)}</span>
          <span className={css.sub}>{u.lastUsedAt == null ? "No call receipt for this key yet." : "Australia/Brisbane time"}</span>
        </div>
      </div>

      <section className={css.card} aria-label="Limits">
        <h2>Limits</h2>
        <Bar label="Daily limit" used={u.spentToday} cap={u.capDaily} />
        <Bar label="Total limit" used={u.spentTotal} cap={u.capTotal} />
        <p className={css.caption}>Change limits on the <a href="/app/keys">API keys page</a>. Credits are priced at an example rate of AU$0.01 each until pricing is final.</p>
      </section>

      <section className={css.card} aria-label="Last 7 days">
        <h2>Calls in the last 7 days</h2>
        {u.calls === 0 ? <p className={css.sub}>No calls yet, so there is nothing to chart.</p> : (
          <>
            <div className={css.chart} role="img" aria-label={`Calls per day over 7 days: ${u.days.map((d) => `${dayLabel(d.dayStart)} ${d.calls}`).join(", ")}`}>
              {u.days.map((d, i) => <div key={d.dayStart} className={css.col}><div className={css.bar} style={{ height: `${callBars[i]}%` }} /></div>)}
            </div>
            <div className={css.ticks} aria-hidden="true">{u.days.map((d) => <span key={d.dayStart}>{new Date(d.dayStart).getUTCDate()}</span>)}</div>
          </>
        )}
        <details>
          <summary>Show the numbers</summary>
          <div className={css.tablewrap} tabIndex={0} aria-label="Daily usage table">
            <table className={css.table}>
              <caption className={css.vh}>Calls and credits per UTC day</caption>
              <thead><tr><th scope="col">Day</th><th scope="col" className={css.num}>Calls</th><th scope="col" className={css.num}>Credits</th></tr></thead>
              <tbody>{u.days.map((d) => <tr key={d.dayStart}><td>{dayLabel(d.dayStart)}</td><td className={css.num}>{d.calls}</td><td className={css.num}>{d.credits}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </section>

      {u.byTool.length > 0 && (
        <section className={css.card} aria-label="Calls by tool">
          <h2>By tool</h2>
          <div className={css.tablewrap} tabIndex={0} aria-label="Usage by tool table">
            <table className={css.table}>
              <caption className={css.vh}>Calls and credits for each tool this key used</caption>
              <thead><tr><th scope="col">Tool</th><th scope="col" className={css.num}>Calls</th><th scope="col" className={css.num}>Credits</th></tr></thead>
              <tbody>{u.byTool.map((t) => <tr key={t.tool}><td className={css.code}>{t.tool}</td><td className={css.num}>{t.calls}</td><td className={css.num}>{t.credits}</td></tr>)}</tbody>
            </table>
          </div>
          <p className={css.caption}>{callsWord(u.calls, u.callsCapped)} counted. Free calls show 0 credits.</p>
        </section>
      )}
    </>
  );
}

function Bar({ label, used, cap }: { label: string; used: number; cap: number }) {
  const p = pct(used, cap), lvl = barLevel(p);
  return (
    <div data-bar={label}>
      <div className={css.row}><span>{label}</span><b>{credits(used)} of {credits(cap)}</b></div>
      <div className={css.track} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={cap} aria-valuenow={Math.min(used, cap)}>
        <div className={`${css.fill} ${lvl === "near" ? css.fillNear : lvl === "full" ? css.fillFull : ""}`} style={{ width: `${p}%` }} />
      </div>
      <span className={css.word}>{p}% used. {barWord(lvl)}.</span>
    </div>
  );
}
