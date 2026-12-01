// Pure helpers for the scan history page. No imports, so scripts/test_scans_history.mjs can run them directly.
export interface ScanRowLike { at: number; scanId: string | null; cause: string | null; grade: string | null; score: number | null; detail: string }
export type Change = "up" | "down" | "same" | "first" | "unknown";
export interface TimelineRow { row: ScanRowLike; change: Change; from: string | null; scoreDelta: number | null }

// A+ highest, F lowest. Anything that is not a letter grade has no rank (null), never a guess.
const LETTERS = "FDCBA";
export function gradeRank(g: string | null | undefined): number | null {
  if (!g) return null;
  const m = /^([A-F])([+-])?$/.exec(g.trim().toUpperCase());
  if (!m) return null;
  const base = LETTERS.indexOf(m[1]);
  return base * 3 + (m[2] === "+" ? 1 : m[2] === "-" ? -1 : 0);
}

// scans arrive newest first. Each row is compared with the next older scan that has a readable grade.
export function buildTimeline(scans: ScanRowLike[], complete: boolean): TimelineRow[] {
  return scans.map((row, i) => {
    let prev: ScanRowLike | undefined;
    for (let j = i + 1; j < scans.length; j++) if (gradeRank(scans[j].grade) !== null) { prev = scans[j]; break; }
    const r = gradeRank(row.grade);
    if (r === null) return { row, change: "unknown" as Change, from: null, scoreDelta: null };
    if (!prev) return { row, change: complete ? ("first" as Change) : ("unknown" as Change), from: null, scoreDelta: null };
    const p = gradeRank(prev.grade) as number;
    const scoreDelta = row.score !== null && prev.score !== null ? row.score - prev.score : null;
    return { row, change: r > p ? "up" : r < p ? "down" : "same", from: prev.grade, scoreDelta };
  });
}

export function changeText(t: TimelineRow): string {
  if (t.change === "up") return `Grade up from ${t.from} to ${t.row.grade}`;
  if (t.change === "down") return `Grade down from ${t.from} to ${t.row.grade}`;
  if (t.change === "same") return `Grade unchanged at ${t.row.grade}`;
  if (t.change === "first") return `First scan on record, graded ${t.row.grade}`;
  return t.row.grade ? `Graded ${t.row.grade}. Earlier scans are no longer stored, so no comparison.` : "No grade could be read from this scan.";
}

export const CAUSE_TEXT = (c: string | null): string => (c ? c.charAt(0).toUpperCase() + c.slice(1) : "Scan");
// d is a domain id from the query string. Only the id shape the API issues is accepted.
export const domainIdFromSearch = (search: string): string | null => {
  const v = new URLSearchParams(search).get("d");
  return v && /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : null;
};
export const dateTimeAu = (ms: number): string => new Date(ms).toLocaleString("en-AU", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
