"use client";

import css from "./status.module.css";

import { useEffect, useState } from "react";
import { browserApi } from "@/lib/portal";
import { LEVELS_TOTAL, dateAu, getPublicStatus, gradeLabel, levelLabel, slugFromSearch, type PublicStatus } from "@/lib/statuspage";

type Phase = { k: "idle" } | { k: "loading" } | { k: "ok"; s: PublicStatus } | { k: "gone" } | { k: "error" };

// Public status page for ONE owner domain, opt-in. Static export, so the slug comes from ?s=<slug>, read in the browser.
// With no ?s= this renders nothing and the platform status page below it is unchanged. With ?s= the platform status is hidden.
export default function OwnerStatusClient() {
  const [phase, setPhase] = useState<Phase>({ k: "idle" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("s");
    if (raw === null) return;                              // a plain /status visit: leave the platform page alone
    const platform = document.querySelector("[data-platform-status]");
    platform?.setAttribute("hidden", "");
    const slug = slugFromSearch(window.location.search);
    if (!slug) { setPhase({ k: "gone" }); return; }        // a wrong shape is the same answer as an unknown or switched-off page
    let live = true;
    setPhase({ k: "loading" });
    getPublicStatus(browserApi(), slug)
      .then((s) => { if (live) setPhase({ k: "ok", s }); })
      .catch((e) => { if (live) setPhase({ k: (e as { status?: number })?.status === 404 ? "gone" : "error" }); });
    return () => { live = false; };
  }, [attempt]);

  if (phase.k === "idle") return null;
  return (
    <main className={css.main} data-owner-status={phase.k}>
      {phase.k === "loading" && <div className={css.card} role="status" aria-live="polite"><span className={css.sr}>Loading</span><div className={css.skel} aria-hidden="true" /></div>}
      {phase.k === "gone" && (
        <div className={css.card} data-testid="status-gone">
          <h1 className={css.h1}>This status page is not available</h1>
          <p className={css.meta}>The link may be wrong, or the owner has switched the page off.</p>
        </div>
      )}
      {phase.k === "error" && (
        <div className={`${css.card} ${css.err}`} role="alert" data-testid="status-error">
          <h1 className={css.h1}>We could not load this</h1>
          <p className={css.meta}>You look offline, or the service did not answer. Check the connection and try again.</p>
          <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
        </div>
      )}
      {phase.k === "ok" && <Ready s={phase.s} />}
    </main>
  );
}

function Ready({ s }: { s: PublicStatus }) {
  const lvl = s.level;
  return (
    <div className={css.card} data-testid="status-ready">
      <span className={css.eyebrow}>Status</span>
      <h1 className={css.h1}>{s.domain}</h1>
      <p className={css.meta}>The owner of this domain chose to share this page. It shows the Business Level and the latest grade, and nothing else.</p>
      <dl className={css.grid}>
        <div className={css.tile}>
          <dt className={css.label}>Business Level</dt>
          <dd className={css.big} data-testid="level">{lvl === null ? "Unknown" : lvl}</dd>
          {lvl !== null && (
            <dd className={css.segs} role="img" aria-label={levelLabel(lvl)}>
              {Array.from({ length: LEVELS_TOTAL }, (_, i) => <span key={i} className={i < lvl ? css.segOn : css.seg} />)}
            </dd>
          )}
          <dd className={css.sub}>{lvl === null ? "Not recorded yet" : `${levelLabel(lvl)}${s.levelName ? `: ${s.levelName}` : ""}`}</dd>
        </div>
        <div className={css.tile}>
          <dt className={css.label}>Grade</dt>
          <dd className={css.big} data-testid="grade">{s.grade ?? "Unknown"}</dd>
          <dd className={css.sub}>{s.grade ? "From the most recent scan" : gradeLabel(null)}</dd>
        </div>
        <div className={`${css.tile} ${css.wide}`}>
          <dt className={css.label}>Last scan</dt>
          <dd className={css.date} data-testid="last-scan">{dateAu(s.lastScanAt)}</dd>
        </div>
      </dl>
      <p className={css.caption}>Level and grade come from TITANOS scans of public records only. This page does not say a domain is safe, only what the last scan found.</p>
    </div>
  );
}
