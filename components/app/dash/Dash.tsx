"use client";

import Link from "next/link";
import s from "@/app/app/dashboard.module.css";
import { levelBar, hoursLine, badgeLine, type OwnerFinding, type OwnerOverview, type OwnerQuest } from "@/lib/owner";
import { ago, PILL, when, xpProgress } from "./helpers";

export function LevelCard({ o }: { o: OwnerOverview }) {
  const p = xpProgress(o);
  return (
    <section className={s.card} aria-label="Business Level">
      <span className={s.label}>Business Level</span>
      <p className={s.big}>L{o.level} of L10</p>
      <p className={s.sub}>{o.levelName}</p>
      <div className={s.segs} role="img" aria-label={`Level ${o.level} of 10`}>{levelBar(o.level).map((on, i) => <span key={i} className={`${s.seg} ${on ? s.segOn : ""}`} />)}</div>
      <div className={s.track} role="progressbar" aria-valuemin={0} aria-valuemax={p.total} aria-valuenow={p.have} aria-label="Points earned"><div className={s.fill} style={{ width: `${p.pct}%` }} /></div>
      <p className={s.sub}>{p.have} of {p.total} points. The rest are on your open quests.</p>
      {o.next && <p className={s.sub}>Next, Level {o.next.level} ({o.next.name}): {o.next.why}.</p>}
      <p className={s.sub}>{badgeLine(o)}.</p>
      <div className={s.btns}>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/quests">ALL QUESTS</Link>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/findings">ALL FINDINGS</Link>
      </div>
    </section>
  );
}

export function HoursCard({ o, now, busy, onRescan, onReport }: { o: OwnerOverview; now: number; busy: boolean; onRescan: () => void; onReport: () => void }) {
  return (
    <section className={s.card} aria-label="Hours given back">
      <span className={s.label}>Hours given back</span>
      <p className={s.big}>{o.hours.hours} hours</p>
      <p className={s.sub}>{hoursLine(o.hours)}. Time saved versus doing the fixes by hand.</p>
      <span className={`${s.pill} ${o.lastScan ? s.pOk : s.pUnk}`}>{o.lastScan ? `Last re-scan: ${ago(o.lastScan.at, now)}, grade ${o.lastScan.grade}` : "No scan yet"}</span>
      {o.lastScan && <p className={s.sub}>{when(o.lastScan.at)}. We read public DNS records only and touch nothing on your servers.</p>}
      <div className={s.btns}>
        <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy} onClick={onRescan}>RE-SCAN NOW</button>
        <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={onReport}>SHOW MY REPORT</button>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/reports">ALL REPORTS</Link>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/scans">SCAN HISTORY</Link>
      </div>
    </section>
  );
}

export function QuestCard({ q, busy, onFix, onHire }: { q: OwnerQuest; busy: boolean; onFix: () => void; onHire: () => void }) {
  return (
    <div className={s.card}>
      <h3 className={s.qTitle}>{q.title}</h3>
      <p className={s.sub}>{q.evidence}</p>
      <p className={s.sub}>{q.severity === "FAIL" ? "Important" : "Improvement"}, +{q.xp} points, about {q.minutesWithPlan} min with our plan instead of {q.minutesByHand} by hand (our estimate).</p>
      <div className={s.btns}>
        {q.kind === "auto"
          ? <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy} onClick={onFix}>FIX IT, ONE TAP (UNDOABLE)</button>
          : <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/scan">OPEN GUIDE</Link>}
        <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busy} onClick={onHire}>HIRE A PRO</button>
      </div>
      <p className={s.sub}><Link href="/app/autofix">How one-tap fixes work</Link> · <Link href="/app/hire">Your hire requests</Link></p>
      <p className={s.sub}>{q.kind !== "auto" ? "Guided: we do not guess records only your provider knows. " : ""}A pro is paid only after our re-scan shows it fixed.</p>
    </div>
  );
}

export function FindingCard({ f }: { f: OwnerFinding }) {
  const p = PILL[f.state];
  return (
    <div className={s.card}>
      <span className={`${s.pill} ${s[p.cls]}`}>{p.text}</span>
      <h3 className={s.fTitle}>{f.check}</h3>
      <p className={s.sub}>{f.detail}{f.unreadable && !/could not read/i.test(f.detail) ? " The last scan could not read it." : ""}</p>
    </div>
  );
}

export function PlanCard({ plan, monitor, events }: { plan: string; monitor: boolean; events: OwnerOverview["events"] }) {
  return (
    <section className={s.card} aria-label="Plan">
      <span className={s.label}>Your plan</span>
      <p className={s.big} style={{ fontSize: "1.5rem" }}>{plan}</p>
      <p className={s.sub}>{monitor ? "Stays-fixed monitor is on. We re-scan every day and tell you the moment a fix stops holding." : "Stays-fixed monitor is off. You can re-scan by hand any time."}</p>
      <div className={s.btns}>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/billing">BILLING AND INVOICES</Link>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/hire">HIRE A PRO</Link>
        <Link className="pe-btn pe-btn--dark pe-btn--sm" href="/app/autofix">ONE-TAP FIXES</Link>
        {!monitor && <Link className="pe-btn pe-btn--gold pe-btn--sm" href="/order/monitor">TURN ON THE MONITOR</Link>}
      </div>
      {events.length > 0 && (
        <details className={s.more}><summary>Recent activity</summary>
          <div className={s.events}>{events.slice(0, 8).map((e, i) => <p key={i} className={s.sub}>{when(e.at)}: {e.detail}</p>)}</div>
        </details>
      )}
    </section>
  );
}
