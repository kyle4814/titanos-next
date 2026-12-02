"use client";

import "@/app/app/portal.css";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import { listFindings, listHireRequests, listOwnerDomains, listQuests, OWNER_ERRORS, type DomainRow, type HireRequest, type OwnerFindingRow, type OwnerQuestRow } from "@/lib/owner";
import { DEBOUNCE_MS, MAX_QUERY, NO_RESULTS, START_HINT, buildItems, groupResults, highlight, isTypingTarget, normaliseQuery, search, summaryLine, type Group, type Pill } from "./model";
import s from "./search.module.css";

const msgOf = (e: unknown) => { const code = (e as { code?: string })?.code; return (code && OWNER_ERRORS[code]) || errorText(e); };

/** Local pill: same five proof states and words as the findings page, plus a neutral tone for domains and hire requests. */
function StatePill({ pill }: { pill: Pill }) {
  return <span className={`${s.pill} ${s["t" + pill.tone]}`}><span className={s.dot} aria-hidden="true" />{pill.text}</span>;
}
function EmptyState({ title, body }: { title: string; body: string }) {
  return <div className={s.empty}><h2 className={s.emptyTitle}>{title}</h2><p className={s.sub}>{body}</p></div>;
}
function Marked({ text, q }: { text: string; q: string }) {
  return <>{highlight(text, q).map((p, i) => p.hit ? <mark key={i} className={s.mark}>{p.text}</mark> : <span key={i}>{p.text}</span>)}</>;
}

interface Loaded { findings: OwnerFindingRow[]; quests: OwnerQuestRow[]; domains: DomainRow[]; hires: HireRequest[] }

export default function SearchClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [raw, setRaw] = useState("");
  const [q, setQ] = useState("");
  const box = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const api = browserApi();
    const ok = signedIn(api); setAuthed(ok);
    if (!ok) return;
    let live = true;
    (async () => {
      const [f, qs, d, h] = await Promise.allSettled([listFindings(api), listQuests(api), listOwnerDomains(api), listHireRequests(api)]);
      if (!live) return;
      const bad: string[] = [];
      const val = <T,>(r: PromiseSettledResult<T>, name: string): T | null => { if (r.status === "fulfilled") return r.value; bad.push(name); setMsg(msgOf(r.reason)); return null; };
      const ff = val(f, "findings"), qq = val(qs, "quests"), dd = val(d, "domains"), hh = val(h, "hire requests");
      setFailed(bad);
      setData({ findings: ff?.findings ?? [], quests: [...(qq?.open ?? []), ...(qq?.done ?? [])], domains: dd?.domains ?? [], hires: hh?.requests ?? [] });
    })();
    return () => { live = false; };
  }, []);

  // Debounce: the query used for matching trails typing by DEBOUNCE_MS.
  useEffect(() => { const t = setTimeout(() => setQ(normaliseQuery(raw)), DEBOUNCE_MS); return () => clearTimeout(t); }, [raw]);

  // "/" focuses the box from anywhere except a field the person is already typing in.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(document.activeElement as HTMLElement | null)) return;
      e.preventDefault(); box.current?.focus(); box.current?.select();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = useMemo(() => (data ? buildItems(data) : []), [data]);
  const groups: Group[] = useMemo(() => groupResults(search(items, q)), [items, q]);
  const searching = q !== "";

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Search</h1><p><Link href="/app/login">Sign in</Link> to search your account.</p></main>;
  return (
    <main className="pp-main">
      <h1>Search</h1>
      <p className={s.sub}>Search your findings, quests, domains and hire requests. It only reads what is already in your account.</p>
      <form role="search" className={s.form} onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="srch" className={s.label}>Search your account</label>
        <input id="srch" ref={box} type="search" className={s.input} value={raw} maxLength={MAX_QUERY} autoComplete="off" spellCheck={false}
          placeholder="spf, dmarc, example.com.au" aria-describedby="srch-hint" disabled={authed !== true || !data}
          onChange={(e) => setRaw(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setRaw(""); }} />
        <p id="srch-hint" className={s.hint}>{START_HINT}</p>
      </form>
      {failed.length > 0 && <p role="alert" className={s.err}>We could not load your {failed.join(", ")}{msg ? `: ${msg}` : "."} Results below leave those out.</p>}
      {(authed === null || (authed && !data)) && <div className={s.skeleton} role="status" aria-busy="true"><span className={s.sr}>Loading</span></div>}
      {data && !searching && <p className={s.sub}>{items.length === 0 ? "Your account has nothing to search yet. Add a domain and run a scan first." : `${items.length} items ready to search.`}</p>}
      {data && searching && (
        <div role="status" aria-live="polite">
          {groups.length === 0 ? <EmptyState title={NO_RESULTS.title} body={NO_RESULTS.body} /> : <p className={s.sub}>{summaryLine(groups)}</p>}
        </div>
      )}
      {groups.map((g) => (
        <section key={g.kind} className={s.group} aria-labelledby={`g-${g.kind}`}>
          <h2 id={`g-${g.kind}`} className={s.gh}>{g.label} <span className={s.count}>({g.total})</span></h2>
          <ul className={s.list}>
            {g.rows.map(({ item }) => (
              <li key={item.id} className={s.card}>
                <StatePill pill={item.pill} />
                <p className={s.dom}><Marked text={item.domain} q={q} /></p>
                <h3 className={s.title}><Link href={g.href} aria-label={item.title}><Marked text={item.title} q={q} /></Link></h3>
                {item.detail && <p className={s.sub}><Marked text={item.detail} q={q} /></p>}
              </li>
            ))}
          </ul>
          {g.total > g.rows.length && <p className={s.hint}>Showing {g.rows.length} of {g.total}. <Link href={g.href}>Open {g.label.toLowerCase()}</Link> to see the rest.</p>}
        </section>
      ))}
    </main>
  );
}
