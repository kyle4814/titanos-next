"use client";

import "@/app/app/portal.css";
import css from "./clients.module.css";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { CLIENT_ERRORS, listClients, setClientName, type ClientDomainRow, type ClientGroup, type ClientsView } from "@/lib/clients";
import { NAME_MAX, UNLABELLED_BLURB, UNLABELLED_TITLE, cleanedName, dateAu, groupKey, knownNames, levelText, nameProblem, overviewHref, rollupLine } from "./model";

const msgOf = (e: unknown) => (e instanceof ApiError && CLIENT_ERRORS[e.code]) || errorText(e);
const BTN = "pe-btn pe-btn--dark pe-btn--sm";

function Segs({ level }: { level: number | null }) {
  return (
    <div className={css.segs} role="img" aria-label={level === null ? "Business Level not known yet" : `Level ${level} of 10`}>
      {Array.from({ length: 10 }, (_, i) => <span key={i} className={`${css.seg} ${level !== null && i < level ? css.segOn : ""}`} />)}
    </div>
  );
}

function DomainRowView({ d, names, onSave, busy }: { d: ClientDomainRow; names: string[]; onSave: (id: string, name: string) => Promise<boolean>; busy: boolean }) {
  const [name, setName] = useState("");
  const problem = nameProblem(name);
  const listId = `names-${d.domainId}`;
  return (
    <li className={css.row}>
      <div className={css.rowTop}>
        <span className={css.dom}>{d.domain}</span>
        <span className={css.meta}>{levelText(d.level, d.levelName)}</span>
      </div>
      <p className={css.meta}>
        {d.openQuests} open {d.openQuests === 1 ? "quest" : "quests"}.{" "}
        {d.faultsReturned > 0 ? <span className={css.fault}>{d.faultsReturned} {d.faultsReturned === 1 ? "fault" : "faults"} returned.</span> : "No faults returned."}{" "}
        Last scan: {dateAu(d.lastScanAt)}.
      </p>
      <div className={css.actions}>
        <Link className="pe-btn pe-btn--gold pe-btn--sm" href={overviewHref(d)}>Open overview</Link>
      </div>
      <details>
        <summary>Change client</summary>
        <form className={css.edit} onSubmit={async (e) => { e.preventDefault(); if (problem || busy) return; if (await onSave(d.domainId, name)) setName(""); }}>
          <label htmlFor={`n-${d.domainId}`}>Client name for {d.domain}</label>
          <input id={`n-${d.domainId}`} list={listId} value={name} maxLength={NAME_MAX + 20} autoComplete="off" aria-describedby={`h-${d.domainId}`} onChange={(e) => setName(e.target.value)} />
          <datalist id={listId}>{names.map((n) => <option key={n} value={n} />)}</datalist>
          <button type="submit" className={BTN} disabled={busy || !!problem}>{busy ? "Saving..." : cleanedName(name) ? "Save client name" : "Remove from client"}</button>
          <p className={css.help} id={`h-${d.domainId}`}>Up to {NAME_MAX} characters. Leave it empty to take this domain out of its client.</p>
          {problem && <p className={css.problem} role="alert">{problem}</p>}
        </form>
      </details>
    </li>
  );
}

function ClientCard({ g, names, onSave, busy }: { g: ClientGroup; names: string[]; onSave: (id: string, name: string) => Promise<boolean>; busy: boolean }) {
  const r = g.rollup;
  return (
    <section className={`${css.card} ${g.unlabelled ? css.cardQuiet : ""}`} aria-label={g.unlabelled ? UNLABELLED_TITLE : g.name}>
      <div className={css.head}>
        <h2>{g.unlabelled ? UNLABELLED_TITLE : g.name}</h2>
        <p className={css.meta}>{g.unlabelled ? UNLABELLED_BLURB : rollupLine(r)}</p>
      </div>
      <Segs level={r.worstLevel} />
      <ul className={css.roll} aria-label="Roll-up">
        <li><span className={css.rollVal}>{r.worstLevel === null ? "Unknown" : `L${r.worstLevel}`}</span><span className={css.rollLab}>Worst level</span></li>
        <li><span className={css.rollVal}>{r.openQuests}</span><span className={css.rollLab}>Open quests</span></li>
        <li><span className={`${css.rollVal} ${r.faultsReturned ? css.warnVal : ""}`}>{r.faultsReturned}</span><span className={css.rollLab}>Faults returned</span></li>
        <li><span className={css.rollVal}>{r.domains}</span><span className={css.rollLab}>Domains</span></li>
      </ul>
      <ul className={css.rows}>{g.domains.map((d) => <DomainRowView key={d.domainId} d={d} names={names} onSave={onSave} busy={busy} />)}</ul>
    </section>
  );
}

export default function ClientsClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready">("loading");
  const [view, setView] = useState<ClientsView | null>(null);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setErr("");
    try { setView(await listClients(browserApi())); } catch (e) { setErr(msgOf(e)); }
    setPhase("ready");
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const save = async (domainId: string, name: string): Promise<boolean> => {
    setBusy(true); setMsg("");
    try {
      const r = await setClientName(browserApi(), domainId, cleanedName(name) || null);
      setMsg(r.name ? `${r.domain} is now under ${r.name}.` : `${r.domain} is no longer under a client.`);
      setView(await listClients(browserApi()));
      setBusy(false); return true;
    } catch (e) { setMsg(msgOf(e)); setBusy(false); return false; }
  };

  const totals = view ? view.clients.reduce((t, c) => ({ quests: t.quests + c.rollup.openQuests, faults: t.faults + c.rollup.faultsReturned }), { quests: 0, faults: 0 }) : null;
  const named = view ? view.clients.filter((c) => !c.unlabelled).length : 0;
  const names = view ? knownNames(view.clients) : [];

  return (
    <main className="pp-main">
      <div className={css.wrap}>
        <p className={css.eyebrow}>Partner tools</p>
        <h1>Your clients</h1>
        <p className={css.lead}>Group the domains you manage under a client name. Each client shows its lowest Business Level, its open quests and any fault that has returned, with a link into each domain.</p>

        {phase === "loading" && <div role="status"><span className={css.sr}>Loading</span><div className={css.skel} /><div className={css.skel} /></div>}
        {phase === "signedout" && <p className={css.status}><Link href="/app/login">Sign in</Link> to group your domains under client names.</p>}

        {phase === "ready" && err && (
          <div className={css.err} role="alert">
            <h2>We could not load this</h2>
            <p className={css.meta}>{err}</p>
            <button type="button" className={BTN} onClick={() => { setPhase("loading"); load(); }}>Try again</button>
          </div>
        )}

        {phase === "ready" && !err && view && view.totalDomains === 0 && (
          <div className={css.empty}>
            <h2>No verified domains yet</h2>
            <p className={css.meta}>Add a domain and prove you control it. It appears here, ready to group under a client.</p>
            <Link className="pe-btn pe-btn--gold pe-btn--sm" href="/app/estate">Go to Domains</Link>
          </div>
        )}

        {phase === "ready" && !err && view && view.totalDomains > 0 && totals && (
          <>
            <div className={css.tiles}>
              <div className={css.tile}><span className={css.label}>Clients</span><span className={css.big}>{named}</span><p className={css.sub}>Named groups</p></div>
              <div className={css.tile}><span className={css.label}>Domains</span><span className={css.big}>{view.totalDomains}</span><p className={css.sub}>Verified</p></div>
              <div className={css.tile}><span className={css.label}>Open quests</span><span className={css.big}>{totals.quests}</span><p className={css.sub}>Across every client</p></div>
              <div className={css.tile}><span className={css.label}>Faults returned</span><span className={css.big}>{totals.faults}</span><p className={css.sub}>Across every client</p></div>
            </div>
            {msg && <p className={css.status} role="status">{msg}</p>}
            {view.clients.map((g) => <ClientCard key={groupKey(g)} g={g} names={names} onSave={save} busy={busy} />)}
            <p className={css.foot}>{view.note} We read public DNS records only and touch nothing on your servers. A client name is a label for you. It does not change a domain, a plan or a charge.</p>
          </>
        )}
        {phase === "ready" && !err && msg && !view && <p className={css.status} role="status">{msg}</p>}
      </div>
    </main>
  );
}
