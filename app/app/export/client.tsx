"use client";

import "@/app/app/portal.css";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import { OWNER_ERRORS, listFindings, type OwnerFindings, type ProofState } from "@/lib/owner";
import { when } from "@/components/app/dash/helpers";
import { COLUMNS, STATE_MEANING, buildCsv, fileName, filterRows } from "./csv";
import s from "./export.module.css";

const msgOf = (e: unknown) => { const code = (e as { code?: string })?.code; return (code && OWNER_ERRORS[code]) || errorText(e); };
const STATES: ProofState[] = ["REGRESSED", "OPEN", "UNKNOWN", "MONITORING", "PROVEN_FIXED"];

export default function ExportClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<OwnerFindings | null>(null);
  const [dom, setDom] = useState("all");
  const [st, setSt] = useState<"all" | ProofState>("all");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const load = useCallback(async () => { setErr(""); setData(await listFindings(browserApi())); }, []);
  useEffect(() => {
    const ok = signedIn(browserApi()); setAuthed(ok);
    if (ok) load().catch((e) => setErr(msgOf(e)));
  }, [load]);

  const rows = data?.findings ?? [];
  const domains = useMemo(() => { const m = new Map<string, string>(); for (const f of rows) m.set(f.domainId, f.domain); return [...m].map(([id, domain]) => ({ id, domain })).sort((a, b) => a.domain.localeCompare(b.domain)); }, [rows]);
  const shown = useMemo(() => filterRows(rows, dom, st), [rows, dom, st]);
  const label = dom === "all" ? "all domains" : domains.find((d) => d.id === dom)?.domain ?? "domain";

  const download = () => {
    const blob = new Blob([buildCsv(shown)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = fileName(label); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg(`Downloaded ${shown.length} finding${shown.length === 1 ? "" : "s"} as CSV.`);
  };
  const print = () => { setMsg("Choose Save as PDF in the print window to keep a PDF copy."); window.print(); };

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Export findings</h1><p><Link href="/app/login">Sign in</Link> to export your findings.</p></main>;
  return (
    <main className="pp-main">
      <div className={s.noprint}>
        <h1>Export findings</h1>
        <p className={s.sub}>Download your findings as a CSV file for a spreadsheet, or print them to PDF. Both are made in your browser from what is on the Findings page. Nothing is sent anywhere.</p>
      </div>
      {err && <p role="alert" className={s.status}>{err} <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => load().catch((e) => setErr(msgOf(e)))}>Try again</button></p>}
      {authed === null || (authed && !data && !err) ? <div className={s.skeleton} role="status" aria-busy="true"><span className={s.vh}>Loading</span></div> : null}
      {data && (<>
        <div className={`${s.filters} ${s.noprint}`}>
          <label className={s.sub} htmlFor="x-dom">Domain</label>
          <select id="x-dom" className={s.sel} value={dom} onChange={(e) => setDom(e.target.value)}>
            <option value="all">All domains</option>
            {domains.map((d) => <option key={d.id} value={d.id}>{d.domain}</option>)}
          </select>
          <label className={s.sub} htmlFor="x-st">State</label>
          <select id="x-st" className={s.sel} value={st} onChange={(e) => setSt(e.target.value as "all" | ProofState)}>
            <option value="all">All states</option>
            {STATES.map((x) => <option key={x} value={x}>{STATE_MEANING[x]}</option>)}
          </select>
        </div>
        <div className={`${s.btns} ${s.noprint}`}>
          <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" onClick={download}>DOWNLOAD CSV ({shown.length})</button>
          <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={print}>PRINT OR SAVE AS PDF</button>
        </div>
        {msg && <p role="status" className={`${s.status} ${s.noprint}`}>{msg}</p>}
        <p className={s.printhead}>TITANOS findings for {label}. Printed {when(Date.now())}. A finding is only proven fixed when a re-scan proved it.</p>
        {shown.length === 0
          ? <p className={s.sub}>{rows.length === 0 ? "No findings yet. Run a scan on a verified domain and they land here. The CSV would hold the header row only." : "No findings match those filters."}</p>
          : <div className={s.tablewrap} tabIndex={0} role="region" aria-label="Findings to export">
              <table className={s.table}>
                <caption>{shown.length} of {rows.length} findings, {label}</caption>
                <thead><tr><th scope="col">Domain</th><th scope="col">Check</th><th scope="col">State</th><th scope="col">Detail</th><th scope="col">First seen</th></tr></thead>
                <tbody>{shown.map((f) => (
                  <tr key={`${f.domainId}:${f.check}`}><td>{f.domain}</td><td>{f.check}</td><td>{STATE_MEANING[f.state]}</td><td>{f.detail}</td><td>{f.firstSeenAt ? when(f.firstSeenAt) : "Not recorded yet"}</td></tr>
                ))}</tbody>
              </table>
            </div>}
        <p className={`${s.sub} ${s.noprint}`}>The CSV has {COLUMNS.length} columns: {COLUMNS.join(", ")}. It opens in Excel with accents intact. Text that starts with a formula sign gets a leading apostrophe so a spreadsheet never runs it.</p>
      </>)}
    </main>
  );
}
