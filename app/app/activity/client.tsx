"use client";

import "@/app/app/portal.css";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { browserApi, errorText, signedIn } from "@/lib/portal";
import { listActivity, type ActivityFeed } from "@/lib/activity";
import { when } from "@/components/app/dash/helpers";
import { applyDomain, domainOptions, emptyNote, kindInfo } from "./model";
import s from "./activity.module.css";

export default function ActivityClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<ActivityFeed | null>(null);
  const [dom, setDom] = useState("all");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => { setData(await listActivity(browserApi(), 100)); }, []);
  useEffect(() => {
    const ok = signedIn(browserApi()); setAuthed(ok);
    if (ok) load().catch((e) => setMsg(errorText(e)));
  }, [load]);

  const rows = data?.events ?? [];
  const shown = useMemo(() => applyDomain(rows, dom), [rows, dom]);
  const opts = useMemo(() => domainOptions(rows, data?.domains ?? []), [rows, data]);
  const note = data ? emptyNote(data.domains.length, data.total, shown.length) : null;

  if (authed === false) return <main className="pp-main pp-main--narrow"><h1>Activity</h1><p><Link href="/app/login">Sign in</Link> to see your activity.</p></main>;
  return (
    <main className="pp-main">
      <h1>Activity</h1>
      <p className={s.sub}>Scans, fixes, undos, proofs and returned faults across your verified domains, newest first.</p>
      {msg && <p role="alert" className={s.status}>{msg}</p>}
      {authed === null || (authed && !data && !msg) ? <div className={s.skeleton} aria-busy="true" /> : null}
      {data && (<>
        <div className={s.filters}>
          <label className={s.sub} htmlFor="a-dom">Domain</label>
          <select id="a-dom" className={s.sel} value={dom} onChange={(e) => setDom(e.target.value)}>
            <option value="all">All domains</option>
            {opts.map((d) => <option key={d.id} value={d.id}>{d.domain}</option>)}
          </select>
        </div>
        {note && <p className={s.sub}>{note}</p>}
        <ol className={s.list} aria-label="Activity, newest first">
          {shown.map((e, i) => {
            const k = kindInfo(e.kind);
            return (
              <li key={`${e.domainId}-${e.at}-${i}`} className={s.item} data-kind={e.kind}>
                <span className={`${s.mark} ${s["t_" + k.tone]}`} aria-hidden="true">{k.mark}</span>
                <div className={s.body}>
                  <p className={s.head}><span className={`${s.kind} ${s["t_" + k.tone]}`}>{k.label}</span>{e.check ? <span className={s.check}>{e.check}</span> : null}</p>
                  <p className={s.detail}>{e.detail}</p>
                  <p className={s.meta}>{e.domain} <span aria-hidden="true">/</span> <time dateTime={new Date(e.at).toISOString()}>{when(e.at)}</time></p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className={s.sub}>Showing {shown.length}{dom === "all" && data.total > data.shown ? ` of the newest ${data.shown} (${data.total} stored)` : ""}. {data.note}</p>
      </>)}
    </main>
  );
}
