"use client";

import Link from "next/link";
import styles from "./estate.module.css";

// One row per domain on the page. `level` and `openQuests` come from the owner API (GET /app/domains) and are undefined
// when that call did not return a row for the domain: the page then says "not recorded yet", never 0.
export type EstateAsset = {
  id: string; label: string; domain?: string; group?: string; verified?: boolean; status?: string; grade?: string | null;
  findings?: { critical: number; high: number; medium: number; low: number };
  level?: number; levelName?: string; openQuests?: number;
};

export function gradeText(a: EstateAsset): string {
  return a.status === "UNKNOWN" ? "UNKNOWN" : a.grade ?? "not verified";
}
export function findingsText(a: EstateAsset): string {
  return a.status === "ASSESSED" && a.findings ? String(a.findings.critical + a.findings.high + a.findings.medium + a.findings.low) : "-";
}
export const levelSegments = (level: number) => Array.from({ length: 10 }, (_, i) => i < level);

type Tone = "ok" | "open" | "unk";
export function verifyState(a: EstateAsset): { label: string; long: string; tone: Tone; icon: string } {
  if (a.status === "UNKNOWN") return { label: "COULD NOT BE READ", long: "Verified, but the scan could not be read just now", tone: "unk", icon: "?" };
  if (a.verified === true) return { label: "VERIFIED", long: "Ownership proven", tone: "ok", icon: "✓" };
  if (a.verified === false) return { label: "NOT VERIFIED", long: "Ownership not proven yet", tone: "open", icon: "○" };
  return { label: "UNKNOWN", long: "Verification status not available", tone: "unk", icon: "?" };
}

function StatePill({ a }: { a: EstateAsset }) {
  const v = verifyState(a);
  const tone = v.tone === "ok" ? styles.pOk : v.tone === "open" ? styles.pOpen : styles.pUnk;
  return <span className={`${styles.pill} ${tone}`} title={v.long}><span aria-hidden="true">{v.icon}</span>{v.label}<span className={styles.hide}>. {v.long}</span></span>;
}

function LevelBar({ a }: { a: EstateAsset }) {
  if (a.level === undefined) return <p className={styles.sub}>Level not recorded yet. It appears after the first scan of this domain.</p>;
  return (<>
    <div className={styles.segs} role="img" aria-label={`Level ${a.level} of 10`}>{levelSegments(a.level).map((on, i) => <span key={i} className={`${styles.seg} ${on ? styles.segOn : ""}`} />)}</div>
    <p className={styles.sub}>Level {a.level} of 10{a.levelName ? `, ${a.levelName}` : ""}</p>
  </>);
}

function Counts({ a }: { a: EstateAsset }) {
  const f = a.status === "ASSESSED" ? a.findings : undefined;
  const cells: [string, string][] = f
    ? [["Critical", String(f.critical)], ["High", String(f.high)], ["Medium", String(f.medium)], ["Low", String(f.low)]]
    : [["Critical", "-"], ["High", "-"], ["Medium", "-"], ["Low", "-"]];
  return (
    <dl className={styles.counts} aria-label="Findings by severity">
      {cells.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

type Props = { assets: EstateAsset[]; admin: boolean; onVerify: (a: EstateAsset) => void; busyId?: string };
const canVerify = (a: EstateAsset, admin: boolean) => a.verified === false && admin;

export function DomainCards({ assets, admin, onVerify, busyId }: Props) {
  return (
    <ul className={styles.cards} aria-label="Domains">
      {assets.map((a) => (
        <li key={a.id} className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.domain}>{a.label}</h3>
            <StatePill a={a} />
          </div>
          {a.group && <p className={styles.sub}>Group: {a.group}</p>}
          <LevelBar a={a} />
          <Counts a={a} />
          <p className={styles.sub}>Grade: {gradeText(a)}. Open quests: {a.openQuests === undefined ? "not recorded yet" : a.openQuests}.</p>
          <div className={styles.btns}>
            {canVerify(a, admin) && <button type="button" className="pe-btn pe-btn--gold pe-btn--sm" disabled={busyId === a.id} onClick={() => onVerify(a)}>{busyId === a.id ? "Checking..." : "Verify"}</button>}
            <Link href="/app" className="pe-btn pe-btn--dark pe-btn--sm">Open overview</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

// Table on desktop, stacked cards on phones (CSS only, data-label gives each value its column name). Real table semantics stay.
export function DomainTable({ assets, admin, onVerify, busyId }: Props) {
  return (
    <div className={styles.wrap} tabIndex={0} role="region" aria-label="Domains table">
      <table className={styles.table}>
        <caption className={styles.hide}>Domains with ownership state, grade, findings and open quests</caption>
        <thead><tr><th scope="col">Domain</th><th scope="col">State</th><th scope="col" className={styles.num}>Level</th><th scope="col" className={styles.num}>Grade</th><th scope="col" className={styles.num}>Findings</th><th scope="col" className={styles.num}>Open quests</th><th scope="col"><span className={styles.hide}>Actions</span></th></tr></thead>
        <tbody>{assets.map((a) => (
          <tr key={a.id}>
            <th scope="row" className={styles.rowhead}>{a.label}</th>
            <td data-label="State">{verifyState(a).label}</td>
            <td data-label="Level" className={styles.num}>{a.level === undefined ? "Not recorded yet" : `${a.level} of 10`}</td>
            <td data-label="Grade" className={styles.num}>{gradeText(a)}</td>
            <td data-label="Findings" className={styles.num}>{findingsText(a)}</td>
            <td data-label="Open quests" className={styles.num}>{a.openQuests === undefined ? "Not recorded yet" : a.openQuests}</td>
            <td className={styles.act}>{canVerify(a, admin) && <button type="button" className="pe-btn pe-btn--dark pe-btn--sm" disabled={busyId === a.id} onClick={() => onVerify(a)}>Verify</button>}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export default function DomainList(p: Props & { view: "cards" | "table" }) {
  return p.view === "table" ? <DomainTable {...p} /> : <DomainCards {...p} />;
}
