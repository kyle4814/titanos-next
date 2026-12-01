"use client";

import "@/app/app/portal.css";
import css from "./reports.module.css";

import { Fragment, useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { listReports, reportMarkdown, type OwnerReportRow, type OwnerReports } from "@/lib/owner";
import { parseMarkdown, reportFileName, type Block, type Inline } from "./md";

const when = (at: number | null) => (at ? new Date(at).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" }) : "No scan yet");
const msgOf = (e: unknown) => (e instanceof ApiError && e.message && e.code === "not_found" ? "That domain was not found on your account." : errorText(e));

function Inl({ items }: { items: Inline[] }) {
  return <>{items.map((x, i) => {
    switch (x.t) {
      case "code": return <code key={i}>{x.v}</code>;
      case "strong": return <strong key={i}>{x.v}</strong>;
      case "em": return <em key={i}>{x.v}</em>;
      case "link": return <a key={i} href={x.href} rel="noopener noreferrer" target="_blank">{x.v}</a>;
      default: return <Fragment key={i}>{x.v}</Fragment>;
    }
  })}</>;
}

function Doc({ blocks }: { blocks: Block[] }) {
  return <article className={css.doc} aria-label="Report">{blocks.map((b, i) => {
    switch (b.t) {
      case "h": { const H = (`h${b.level}`) as "h1"; return <H key={i}><Inl items={b.inl} /></H>; }
      case "p": return <p key={i}><Inl items={b.inl} /></p>;
      case "quote": return <blockquote key={i}><Inl items={b.inl} /></blockquote>;
      case "ul": return <ul key={i}>{b.items.map((it, j) => <li key={j}><Inl items={it} /></li>)}</ul>;
      case "ol": return <ol key={i}>{b.items.map((it, j) => <li key={j}><Inl items={it} /></li>)}</ol>;
      case "code": return <pre key={i}><code>{b.v}</code></pre>;
      default: return <hr key={i} />;
    }
  })}</article>;
}

export default function ReportsClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<OwnerReports | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState<{ id: string; domain: string; md: string; at: number } | null>(null);

  const load = useCallback(async () => { try { setData(await listReports(browserApi())); setMsg(""); } catch (e) { setMsg(msgOf(e)); } }, []);
  useEffect(() => { const ok = signedIn(browserApi()); setAuthed(ok); if (ok) load(); }, [load]);

  // Generate and View both fetch the report endpoint, which builds it from the latest stored scan. Nothing is archived.
  const fetchReport = async (r: OwnerReportRow) => { const md = await reportMarkdown(browserApi(), r.domainId); return { id: r.domainId, domain: r.domain, md, at: Date.now() }; };
  const run = async (key: string, fn: () => Promise<void>) => { setBusy(key); setMsg(""); try { await fn(); } catch (e) { setMsg(msgOf(e)); } finally { setBusy(null); } };
  const view = (r: OwnerReportRow) => run("v" + r.domainId, async () => setOpen(await fetchReport(r)));
  const generate = (r: OwnerReportRow) => run("g" + r.domainId, async () => { const o = await fetchReport(r); setOpen(o); await load(); setMsg(`Report built for ${r.domain} from its latest scan.`); });
  const download = (r: OwnerReportRow) => run("d" + r.domainId, async () => {
    const o = open && open.id === r.domainId ? open : await fetchReport(r);
    const url = URL.createObjectURL(new Blob([o.md], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = reportFileName(r.domain, r.lastScanAt, o.at); document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  });

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Reports</h1>
      <p>One report for each verified domain, built from its latest scan. View it here or download it as a text file.</p>
      {msg && <p role="status">{msg}</p>}
      {authed === false && <p>Sign in from any <a href="/order/monitor">order page</a> to see your reports.</p>}
      {authed && !data && !msg && <p role="status">Loading your reports.</p>}
      {data && (<>
        <p className={css.note}>{data.note}</p>
        {data.reports.length === 0 && <p>No verified domains yet, so there is nothing to report on. Add and verify a domain first.</p>}
        <section className={css.stack} aria-label="Your reports">
          {data.reports.map((r) => (
            <div key={r.domainId} data-domain-id={r.domainId} className={css.card}>
              <div className={css.head}><span className={css.domain}>{r.domain}</span><span className={css.meta}>{r.levelName}</span></div>
              <p className={css.meta}>Latest scan: {when(r.lastScanAt)}{r.grade ? `, grade ${r.grade}` : ""}{r.score !== null ? `, score ${r.score}` : ""}</p>
              {r.lastScanAt === null && <p className={css.meta}>This domain has not been scanned yet, so the report will say so.</p>}
              <div className={css.actions}>
                <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={!!busy} onClick={() => view(r)}>{busy === "v" + r.domainId ? "Loading" : "View"}</button>
                <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={!!busy} onClick={() => download(r)}>{busy === "d" + r.domainId ? "Preparing" : "Download"}</button>
                <button className="pe-btn pe-btn--dark pe-btn--sm" disabled={!!busy} onClick={() => generate(r)}>{busy === "g" + r.domainId ? "Building" : "Generate new report"}</button>
              </div>
            </div>
          ))}
        </section>
        {open && (
          <section className={css.stack} aria-label="Report view">
            <div className={css.head}><h2>{open.domain}</h2><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setOpen(null)}>Close</button></div>
            <p className={css.meta}>Built {when(open.at)} from the latest stored scan.</p>
            <Doc blocks={parseMarkdown(open.md)} />
          </section>
        )}
      </>)}
    </main>
  );
}
