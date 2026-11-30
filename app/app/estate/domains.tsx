"use client";

import styles from "./estate.module.css";

export type EstateAsset = {
  id: string; label: string; group?: string; verified?: boolean; status?: string; grade?: string | null;
  findings?: { critical: number; high: number; medium: number; low: number };
};

export function gradeText(a: EstateAsset): string {
  return a.status === "UNKNOWN" ? "UNKNOWN" : a.grade ?? "not verified";
}
export function findingsText(a: EstateAsset): string {
  return a.status === "ASSESSED" && a.findings ? String(a.findings.critical + a.findings.high + a.findings.medium + a.findings.low) : "-";
}

// Table on desktop, stacked cards on phones (CSS only). Verify stays on each unverified row for admins.
export default function DomainList({ assets, admin, onVerify }: { assets: EstateAsset[]; admin: boolean; onVerify: (a: EstateAsset) => void }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table} aria-label="Domains">
        <thead><tr><th scope="col">Domain</th><th scope="col">Group</th><th scope="col" className={styles.num}>Grade</th><th scope="col" className={styles.num}>Findings</th><th scope="col"><span className={styles.hide}>Actions</span></th></tr></thead>
        <tbody>{assets.map((a) => (
          <tr key={a.id}>
            <td>{a.label}</td>
            <td><span className={styles.label}>Group</span> <span>{a.group || "-"}</span></td>
            <td className={styles.num}><span className={styles.label}>Grade</span> <span>{gradeText(a)}</span></td>
            <td className={styles.num}><span className={styles.label}>Findings</span> <span>{findingsText(a)}</span></td>
            <td className={styles.act}>{!a.verified && admin && <button className="pe-btn pe-btn--dark pe-btn--sm" onClick={() => onVerify(a)}>Verify</button>}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
