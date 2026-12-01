"use client";

import "@/app/app/portal.css";
import s from "./scans.module.css";

import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { OWNER_ERRORS, listOwnerDomains, rescan, scanHistory, type DomainRow, type OwnerScanHistory } from "@/lib/owner";
import { CAUSE_TEXT, buildTimeline, changeText, dateTimeAu, domainIdFromSearch } from "./model";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";
const msgOf = (e: unknown) => (e instanceof ApiError && OWNER_ERRORS[e.code]) || errorText(e);

// Scan history per domain. Static export, so the domain comes from ?d=<domain id>, read in the browser. Without it the page lists your domains.
export default function ScansClient() {
  const [id, setId] = useState<string | null | undefined>(undefined);
  const [hist, setHist] = useState<OwnerScanHistory | null>(null);
  const [domains, setDomains] = useState<DomainRow[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const loadHistory = useCallback(async (d: string) => {
    try { setHist(await scanHistory(browserApi(), d)); } catch (e) { setMsg(msgOf(e)); }
  }, []);

  useEffect(() => {
    const d = domainIdFromSearch(window.location.search);
    setId(d);
    if (!signedIn(browserApi())) { setMsg("Sign in from any order page to see your scan history."); return; }
    if (d) loadHistory(d);
    else listOwnerDomains(browserApi()).then((r) => setDomains(r.domains)).catch((e) => setMsg(msgOf(e)));
  }, [loadHistory]);

  const runScan = async () => {
    if (!id || busy) return;
    setBusy(true); setMsg("");
    try { await rescan(browserApi(), id); await loadHistory(id); setMsg("Scan finished. The new result is at the top."); }
    catch (e) { setMsg(msgOf(e)); }
    finally { setBusy(false); }
  };

  const complete = !!hist && hist.shown >= hist.totalScans;
  const rows = hist ? buildTimeline(hist.scans, complete) : [];

  return (
    <main className="pp-main">
      <h1>Scan history</h1>
      {msg && <p className={s.status} role="status">{msg}</p>}
      <div className={s.wrap}>
        {id === null && domains && (
          <div className={s.card}>
            <h2 className={s.title}>Choose a domain</h2>
            {domains.length === 0 && <p className={s.meta}>No verified domains yet. Add and verify one from your dashboard.</p>}
            {domains.map((d) => (
              <div className={s.row} key={d.id}>
                <a className={s.link} href={`/app/scans?d=${encodeURIComponent(d.id)}`}>{d.domain}</a>
                <span className={s.meta}>{d.lastScanAt ? `Last scan ${dateTimeAu(d.lastScanAt)}` : "Not scanned yet"}</span>
              </div>
            ))}
          </div>
        )}
        {id && hist && (
          <div className={s.card}>
            <h2 className={s.title}>{hist.domain}</h2>
            <p className={s.meta}>
              {hist.totalScans === 0 ? "No scans recorded yet." : `${hist.totalScans} scan${hist.totalScans === 1 ? "" : "s"} recorded, newest first.`}
              {!complete && hist.totalScans > 0 ? ` Showing the latest ${hist.shown}. Older scans are no longer stored.` : ""}
            </p>
            <div className={s.actions}>
              <button className={BTN} onClick={runScan} disabled={busy}>{busy ? "Scanning..." : "Re-scan now"}</button>
              <a className="pe-btn pe-btn--sm" href="/app">Back to dashboard</a>
            </div>
            <p className={s.meta}>A re-scan reads your public DNS records only. It changes nothing on your domain.</p>
          </div>
        )}
        {id && hist && rows.length > 0 && (
          <div className={s.card}>
            <ol className={s.list}>
              {rows.map((t) => (
                <li key={`${t.row.at}-${t.row.scanId ?? ""}`} className={`${s.node} ${t.change === "up" ? s.up : t.change === "down" ? s.down : ""}`}>
                  <div className={s.head}>
                    <span className={s.grade}>{t.row.grade ?? "n/a"}</span>
                    <span className={s.when}>{dateTimeAu(t.row.at)}</span>
                    <span className={s.meta}>{CAUSE_TEXT(t.row.cause)}{t.row.score !== null ? `, score ${t.row.score}` : ""}</span>
                  </div>
                  <p className={`${s.change} ${t.change === "up" ? s.upText : t.change === "down" ? s.downText : ""}`}>
                    {changeText(t)}{t.scoreDelta !== null && t.scoreDelta !== 0 ? ` (${t.scoreDelta > 0 ? "+" : ""}${t.scoreDelta} points)` : ""}
                  </p>
                  {t.row.grade === null && <p className={s.detail}>{t.row.detail}</p>}
                </li>
              ))}
            </ol>
          </div>
        )}
        {id === undefined && <p className={s.meta}>Loading.</p>}
      </div>
    </main>
  );
}
