"use client";

import "@/app/app/portal.css";
import css from "./reports.module.css";

import { Fragment, useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { listReports, reportMarkdown, type OwnerReportRow, type OwnerReports } from "@/lib/owner";
import { FileText, Inbox } from "lucide-react";
import { parseMarkdown, reportFileName, type Block, type Inline } from "./md";

const when = (at: number | null) => (at ? new Date(at).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short", timeZone: "Australia/Brisbane" }) : "No scan yet");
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
  const [loadErr, setLoadErr] = useState("");
  const [filter, setFilter] = useState<"all" | "scanned" | "unscanned">("all");
  const [open, setOpen] = useState<{ id: string; domain: string; md: string; at: number } | null>(null);

  const load = useCallback(async () => { try { setData(await listReports(browserApi())); setMsg(""); setLoadErr(""); } catch (e) { setLoadErr(msgOf(e)); } }, []);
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

  const all = data?.reports ?? [];
  const nScanned = all.filter((r) => r.lastScanAt !== null).length;
  const nUnscanned = all.length - nScanned;
  const list = all.filter((r) => filter === "all" || (filter === "scanned" ? r.lastScanAt !== null : r.lastScanAt === null));
  const chips: { id: "all" | "scanned" | "unscanned"; label: string; n: number }[] = [{ id: "all", label: "All", n: all.length }, { id: "scanned", label: "Scanned", n: nScanned }, { id: "unscanned", label: "Not scanned yet", n: nUnscanned }];
  return (
    <main className="pp-main pp-main--narrow">
      <header className={css.pageHead}>
        <span className={css.eyebrow}>Your plan</span>
        <h1>Reports</h1>
        <p className={css.lead}>One report for each verified domain, built from its latest scan. View it here or download it as a text file.</p>
      </header>
      {msg && <p role="status" className={css.status}>{msg}</p>}
      {authed === false && <p>Sign in from any <a href="/order/monitor">order page</a> to see your reports.</p>}
      {authed && !data && !loadErr && <div className={css.skelWrap} role="status"><span className={css.vh}>Loading your reports.</span><div className={css.skel} /><div className={css.skel} /></div>}
      {loadErr && !data && (
        <div className={css.err} role="alert">
          <h2 className={css.h3}>We could not load this</h2>
          <p className={css.meta}>{loadErr}</p>
          <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => { setLoadErr(""); load(); }}>Try again</button>
        </div>
      )}
      {data && (<>
        <p className={css.note}>{data.note}</p>
        <dl className={css.counts} aria-label="Report counts">
          <div className={css.count}><dt>Domains</dt><dd>{all.length}</dd></div>
          <div className={css.count}><dt>Scanned</dt><dd>{nScanned}</dd></div>
          <div className={css.count}><dt>Not scanned yet</dt><dd>{nUnscanned}</dd></div>
        </dl>
        {all.length > 0 && <div className={css.chips} role="group" aria-label="Filter reports">
          {chips.map((c) => <button key={c.id} type="button" className={css.chip} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.label} ({c.n})</button>)}
        </div>}
        {all.length === 0 && <div className={css.empty}><Inbox size={28} aria-hidden="true" /><h2 className={css.h3}>No reports yet</h2><p className={css.meta}>No verified domains yet, so there is nothing to report on. Add and verify a domain first.</p></div>}
        {all.length > 0 && list.length === 0 && <div className={css.empty}><h2 className={css.h3}>Nothing matches</h2><p className={css.meta}>No reports match this filter.</p></div>}
        <section className={css.stack} aria-label="Your reports">
          {list.map((r) => (
            <div key={r.domainId} data-domain-id={r.domainId} className={css.card}>
              <div className={css.head}><span className={css.domain}><FileText size={16} aria-hidden="true" /> {r.domain}</span><span className={css.pill}>{r.levelName}</span></div>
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
