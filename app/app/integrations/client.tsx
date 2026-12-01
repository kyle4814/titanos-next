"use client";

import "@/app/app/portal.css";
import css from "./integrations.module.css";

import Link from "next/link";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { browserApi, call, signedIn } from "@/lib/portal";
import { SITE } from "@/lib/config";
import { ConsoleController, HEALTH_LABEL, MANAGE_PAGES, lastDeliveryText, type Item, type Section } from "@/lib/integrationsConsole";

const PILL: Record<Item["status"], string> = { healthy: css.pillOn, failing: css.pillBad, paused: css.pillOff, disabled: css.pillOff, idle: css.pillOff };
const when = (t: number) => new Date(t).toLocaleString("en-AU", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" });

export default function ConsoleClient() {
  const ctl = useMemo(() => new ConsoleController((m, p, b) => call(browserApi(), m, p, b as any), SITE.KYLE_EMAIL, () => signedIn(browserApi())), []);
  const s = useSyncExternalStore(ctl.subscribe, ctl.getState, ctl.getState);
  useEffect(() => { ctl.load(); }, [ctl]);
  const failing = s.sections.reduce((t, x) => t + x.failing, 0);

  return (
    <main className="pp-main pp-main--narrow">
      <h1>Integrations</h1>
      <p>Everything connected to your TITANOS account in one place: whether it is working, when it last delivered, and what went wrong. This page only shows status. Changes are made on each integration&apos;s own page. You can also browse <Link href="/integrations">the full integrations list</Link>.</p>
      {s.message && <p role="status">{s.message}</p>}
      {s.status === "loading" && <p role="status">Loading your integrations.</p>}
      {s.status === "signedout" && <p>Sign in from any <Link href="/order/monitor">order page</Link> to see your integrations.</p>}
      {s.status === "closed" && <p data-state="closed">The integrations console is not open yet. Nothing is connected and nothing has been sent.</p>}
      {s.status === "error" && <p><button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => ctl.load()}>Try again</button></p>}
      {s.status === "ready" && (<>
        <p className={css.summary} role="status" data-failing={failing}>{failing === 0 ? "Nothing needs attention." : `${failing} ${failing === 1 ? "integration needs" : "integrations need"} attention.`}</p>
        <section className={css.grid} aria-label="Areas">
          {s.sections.map((x) => <AreaCard key={x.id} x={x} />)}
        </section>
        {s.sections.filter((x) => x.available).map((x) => {
          const rows = ctl.itemsFor(x.id);
          return (
            <section key={x.id} className={css.stack} aria-label={x.label} data-section={x.id}>
              <h2>{x.label}</h2>
              {rows.length === 0 && <p className={css.meta}>Nothing connected here yet.</p>}
              {rows.map((i) => (
                <div key={`${i.section}-${i.id}`} className={css.card} data-status={i.status}>
                  <div className={css.head}>
                    <strong className={css.name}>{i.name}</strong>
                    <span className={`${css.pill} ${PILL[i.status]}`}>{HEALTH_LABEL[i.status]}</span>
                  </div>
                  <p className={css.meta}>{lastDeliveryText(i)}{i.pendingCount > 0 ? `. ${i.pendingCount} waiting.` : ""}{i.deadCount > 0 ? ` ${i.deadCount} failed.` : ""}</p>
                  {i.lastError && <p className={css.err}>Last error: {i.lastError}</p>}
                </div>
              ))}
            </section>
          );
        })}
        <section className={css.stack} aria-label="Recent errors">
          <h2>Recent errors</h2>
          {s.recentErrors.length === 0 && <p className={css.meta}>No delivery errors in recent history.</p>}
          {s.recentErrors.map((e, k) => (
            <div key={`${e.targetId}-${e.at}-${k}`} className={css.card}>
              <p className={css.meta}>{when(e.at)}{e.status !== null ? `, HTTP ${e.status}` : ""}</p>
              <p className={css.err}>{e.message}</p>
            </div>
          ))}
        </section>
        <p className={css.note}>Delivery history is kept for 30 days. Each failed delivery is retried on a schedule before it is marked failed, and you can replay it from the integration&apos;s page once that page is open.</p>
      </>)}
    </main>
  );
}

function AreaCard({ x }: { x: Section }) {
  return (
    <div className={css.card} data-area={x.id} data-available={x.available}>
      <div className={css.head}>
        <strong>{x.label}</strong>
        <span className={`${css.pill} ${x.available ? (x.failing > 0 ? css.pillBad : css.pillOn) : css.pillOff}`}>{x.available ? (x.failing > 0 ? `${x.failing} failing` : `${x.connected} connected`) : "Not open yet"}</span>
      </div>
      <p className={css.meta}>{x.note}</p>
      {x.available && MANAGE_PAGES.includes(x.href) && <Link href={x.href} className="pe-btn pe-btn--dark pe-btn--sm">Manage</Link>}
    </div>
  );
}
