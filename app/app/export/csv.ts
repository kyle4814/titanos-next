// Pure CSV builder for the findings export. No React, no network, so scripts/test_findings_export.mjs can run it.
// Every field is quoted, embedded quotes are doubled, and a field that starts with = + - @ (or a tab or carriage return)
// gets a leading apostrophe so a spreadsheet never runs it as a formula. The file starts with a UTF-8 BOM so Excel reads accents.
import type { OwnerFindingRow, ProofState } from "@/lib/owner";

export const BOM = "﻿";
export const COLUMNS = ["Domain", "Check", "State", "State meaning", "Detail", "First seen", "Proven fixed at", "Fault returned at", "Proof detail", "Could not be read"] as const;
export const STATE_MEANING: Record<ProofState, string> = {
  PROVEN_FIXED: "Proven fixed by re-scan",
  REGRESSED: "Fault returned",
  OPEN: "Not fixed yet",
  UNKNOWN: "Could not be read",
  MONITORING: "Passing, watched",
};

/** Formula injection guard: neutralise a leading = + - @ tab or CR. */
export const guard = (v: string): string => (/^[=+\-@\t\r]/.test(v) ? "'" + v : v);
/** One quoted CSV field. */
export const field = (v: unknown): string => '"' + guard(v == null ? "" : String(v)).replace(/"/g, '""') + '"';
const iso = (t: number | null | undefined): string => (typeof t === "number" && t > 0 ? new Date(t).toISOString() : "");

export function rowCells(f: OwnerFindingRow): string[] {
  return [f.domain, f.check, f.state, STATE_MEANING[f.state] ?? "", f.detail, iso(f.firstSeenAt), iso(f.provenAt), iso(f.regressedAt), f.proof?.detail ?? "", f.unreadable ? "yes" : "no"];
}

export function filterRows(rows: OwnerFindingRow[], domainId: string, state: "all" | ProofState): OwnerFindingRow[] {
  return rows.filter((f) => (domainId === "all" || f.domainId === domainId) && (state === "all" || f.state === state));
}

/** BOM, header, then one line per finding, CRLF line ends. An empty set gives the header only. */
export function buildCsv(rows: OwnerFindingRow[]): string {
  const lines = [COLUMNS.map(field).join(",")];
  for (const f of rows) lines.push(rowCells(f).map(field).join(","));
  return BOM + lines.join("\r\n") + "\r\n";
}

export function fileName(domainLabel: string, now: Date = new Date()): string {
  const slug = domainLabel.toLowerCase().replace(/[^a-z0-9.-]+/g, "-").replace(/^-+|-+$/g, "") || "all-domains";
  return `titanos-findings-${slug}-${now.toISOString().slice(0, 10)}.csv`;
}
