"use client";

import "@/app/app/portal.css";
import css from "./audit.module.css";

import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { getAuditLog, type AuditEvent, type AuditLog } from "@/lib/auditview";
import { EmptyState, ErrorState, ResponsiveTable, Skeleton, type Column } from "@/components/app/ui";
import { GROUPS, KIND_GROUP, countText, filterEvents, formatWhen, type Group } from "./model";

const COLUMNS: Column<AuditEvent>[] = [
  { key: "when", header: "When", render: (e) => <span className={css.when}>{formatWhen(e.at)}</span> },
  { key: "type", header: "Type", render: (e) => <span className={css.kind}>{KIND_GROUP[e.kind]}</span> },
  { key: "what", header: "What happened", render: (e) => e.title },
  { key: "detail", header: "Detail", render: (e) => e.detail },
];

export default function AuditClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready" | "error">("loading");
  const [log, setLog] = useState<AuditLog | null>(null);
  const [err, setErr] = useState("");
  const [group, setGroup] = useState<Group>("All");

  const load = useCallback(async () => {
    setPhase("loading");
    try { setLog(await getAuditLog(browserApi(), 200)); setPhase("ready"); }
    catch (e) {
      if (e instanceof ApiError && e.status === 401) { setPhase("signedout"); return; }
      setErr(errorText(e)); setPhase("error");
    }
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const rows = log ? filterEvents(log.events, group) : [];
  return (
    <main className="pp-main">
      <header className={css.head}>
        <a className={`${css.back} ${css.link}`} href="/app/account">Back to Account</a>
        <span className={css.eyebrow}>Account</span>
        <h1>Account activity</h1>
        <p className={css.lead}>A read-only list of changes on your account, newest first. It is built from records we already keep, so nothing here can be edited.</p>
      </header>

      {phase === "loading" && <Skeleton count={3} height={72} />}
      {phase === "signedout" && <p>Sign in from the <a href="/app/login">login page</a> to see your account activity.</p>}
      {phase === "error" && <ErrorState message={err} onRetry={load} />}

      {phase === "ready" && log && (<>
        <section className={css.notice} aria-label="What is not recorded yet">
          <h2>Not recorded yet</h2>
          <p>This is not a full security log. We do not keep a record of these, so they cannot appear below:</p>
          <ul>{log.notRecorded.map((x) => <li key={x}>{x}</li>)}</ul>
          {log.sourcesUnavailable.length > 0 && <p role="status">Not available right now: {log.sourcesUnavailable.join(", ")}.</p>}
        </section>

        {log.events.length === 0 ? (
          <EmptyState title="No activity yet" body="When you create a key, verify a domain, buy a plan or ask us to do a job, it is listed here." />
        ) : (<>
          <div className={css.chips} role="group" aria-label="Filter by type">
            {GROUPS.map((g) => <button key={g} type="button" className={css.chip} aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}
          </div>
          {rows.length === 0
            ? <EmptyState title="Nothing of that type" body="Choose All to see every event." />
            : <ResponsiveTable caption="Account activity, newest first" columns={COLUMNS} rows={rows} rowKey={(e) => e.id} />}
          <p className={css.count} role="status">{countText(rows.length, group === "All" ? log : { total: rows.length, truncated: false })}</p>
        </>)}
        <p className={css.foot}>{log.note} Times are shown in Brisbane time.</p>
      </>)}
    </main>
  );
}
