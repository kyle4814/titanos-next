"use client";

import Link from "next/link";
import { Check, Circle, Eye, HelpCircle, RotateCcw } from "lucide-react";
import s from "@/app/app/dashboard.module.css";
import { levelBar, hoursLine, badgeLine, type OwnerFinding, type OwnerOverview, type OwnerQuest, type ProofState } from "@/lib/owner";
import { ago, hoursValue, MODEL_TAG, PILL, when, xpProgress } from "./helpers";

// Local primitives. components/app/ui does not exist on this base yet, so these four live here and
// move across when it lands. Each one follows docs/DASHBOARD_DESIGN.md section 5.

const ICONS = { check: Check, rotate: RotateCcw, eye: Eye, circle: Circle, help: HelpCircle };

export function StatePill({ state }: { state: ProofState }) {
  const p = PILL[state]; const Icon = ICONS[p.icon];
  return <span className={`${s.pill} ${s[p.cls]}`} data-state={state} aria-label={p.long}><Icon size={14} aria-hidden="true" />{p.text}</span>;
}

export function Skeleton({ h = 120 }: { h?: number }) {
  return <div className={s.skel} style={{ height: h }} role="status"><span className={s.sr}>Loading</span></div>;
}

export function ErrorState({ text, onRetry }: { text: string; onRetry: () => void }) {
  return (
    <div className={s.err} role="alert">
      <h3 className={s.fTitle}>We could not load this</h3>
      <p className={s.sub}>{text}</p>
      <div className={s.btns}><button type="button" className="pe-btn pe-btn--dark pe-btn--sm" onClick={onRetry}>Try again</button></div>
    </div>
  );
}

export function LevelCard({ o }: { o: OwnerOverview }) {
  const p = xpProgress(o);
  return (
    <section className={`${s.card} ${s.tile}`} aria-label="Business Level" data-tile="level">
      <span className={s.label}>Business Level</span>
      <p className={s.big}>L{o.level} of L10</p>
      <p className={s.sub}>{o.levelName}</p>
      <div className={s.segs} role="img" aria-label={`Level ${o.level} of 10`}>{levelBar(o.level).map((on, i) => <span key={i} className={`${s.seg} ${on ? s.segOn : ""}`} />)}</div>
      {p.total > 0 && <>
        <div className={s.track} role="progressbar" aria-valuemin={0} aria-valuemax={p.total} aria-valuenow={p.have} aria-label="Points earned"><div className={s.fill} style={{ width: `${p.pct}%` }} /></div>
        <p className={s.sub}>{p.have} of {p.total} points. The rest are on your open quests.</p>
      </>}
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
  const v = hoursValue(o);
  return (
    <section className={`${s.card} ${s.tile}`} aria-label="Hours given back" data-tile="hours">
      <span className={s.label}>Hours given back <span className={s.tag} data-tag="estimate">{MODEL_TAG}</span></span>
      {v ? <p className={s.big}>{v}</p> : <p className={`${s.big} ${s.unknown}`}>Not recorded yet</p>}
      <p className={s.sub}>{v ? `${hoursLine(o.hours)}. Time saved versus doing the fixes by hand.` : "Run a scan and fix a finding and the hours we save you are counted here."}</p>
      {o.lastScan
        ? <span className={`${s.pill} ${s.pOk}`}>Last re-scan: {ago(o.lastScan.at, now)}, grade {o.lastScan.grade}</span>
        : <span className={`${s.pill} ${s.pUnk}`}>No scan yet</span>}
      {o.lastScan && <p className={s.sub}>{when(o.lastScan.at)}. We read public DNS records only and touch nothing on your servers.</p>}
      <div className={s.btns}>
        <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busy} onClick={onRescan}>{busy ? "Working..." : "RE-SCAN NOW"}</button>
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

export function DoneQuest({ q }: { q: OwnerQuest }) {
  return <div className={`${s.card} ${s.quiet}`}><h3 className={s.fTitle}>{q.title}</h3><p className={s.sub}>+{q.xp} points earned.</p></div>;
}

export function FindingCard({ f }: { f: OwnerFinding }) {
  return (
    <div className={s.card}>
      <StatePill state={f.state} />
      <h3 className={s.fTitle}>{f.check}</h3>
      <p className={s.sub}>{f.detail}{f.unreadable && !/could not read/i.test(f.detail) ? " The last scan could not read it." : ""}</p>
    </div>
  );
}

export function PlanCard({ plan, monitor, events }: { plan: string; monitor: boolean; events: OwnerOverview["events"] }) {
  return (
    <section className={s.card} aria-label="Plan">
      <span className={s.label}>Your plan</span>
      <p className={`${s.big} ${s.bigSm}`}>{plan}</p>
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
