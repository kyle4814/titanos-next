"use client";

import "@/app/app/portal.css";
import css from "./changelog.module.css";

import { useEffect, useState } from "react";
import { CHANGELOG_SEEN_KEY, formatDate, isNew, latestDate, sortedChangelog } from "@/lib/changelog";

const readSeen = (): string | null => { try { return window.localStorage.getItem(CHANGELOG_SEEN_KEY); } catch { return null; } };
const writeSeen = (v: string) => { try { window.localStorage.setItem(CHANGELOG_SEEN_KEY, v); } catch { /* storage blocked: the dots simply show again next visit */ } };

export default function ChangelogClient() {
  const entries = sortedChangelog();
  // null until mounted, so the first paint matches the static export. A stored date marks what the person has already seen.
  const [seen, setSeen] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    setSeen(readSeen());
    const latest = latestDate();
    if (latest) writeSeen(latest); // the dots show for this visit only, then clear
  }, []);
  const ready = seen !== undefined;
  const fresh = ready ? entries.filter((e) => isNew(e, seen ?? null)).length : 0;

  return (
    <main className="pp-main pp-main--narrow">
      <h1>What is new</h1>
      <p>Changes to your app, newest first. Each one links to the page it affects. Only things that are live are listed.</p>
      <p className={css.count} role="status">{ready ? (fresh > 0 ? `${fresh} new since your last visit` : "Nothing new since your last visit") : " "}</p>
      <ol className={css.list} aria-label="Changes">
        {entries.map((e) => {
          const isFresh = ready && isNew(e, seen ?? null);
          return (
            <li key={e.id} className={css.item} data-new={isFresh ? "true" : "false"}>
              <div className={css.head}>
                <time dateTime={e.date} className={css.date}>{formatDate(e.date)}</time>
                {isFresh && <span className={css.badge}><span className={css.dot} aria-hidden="true" />New</span>}
              </div>
              <h2>{e.title}</h2>
              <p className={css.body}>{e.body}</p>
              <a className={css.link} href={e.href}>{e.linkLabel}</a>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
