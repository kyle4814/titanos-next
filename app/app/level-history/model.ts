// Pure helpers for the level history page. No imports, so scripts/test_level_history.mjs can run them directly.
// Rules (docs/DASHBOARD_DESIGN.md section 7): step line, y axis L1 to L10, under 3 points show numbers not a chart, text twin always present.
export interface PointLike { day: string; level: number; grade: string | null; score: number | null }

export const MIN_CHART_POINTS = 3;
export const CHART = { w: 640, h: 280, left: 44, right: 56, top: 16, bottom: 36 } as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// "2026-11-12" -> "12 Nov 2026". Read as a calendar day with no timezone shift. Anything else comes back unchanged.
export function dayAu(day: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!m || +m[2] < 1 || +m[2] > 12) return day;
  return `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}`;
}
const dayNum = (day: string): number => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86_400_000 : NaN; };
const clampLevel = (n: number) => Math.min(10, Math.max(1, Math.round(n)));

// Oldest first, one entry per day (a later duplicate wins), unreadable days dropped. The API already does this; the page does not trust it.
export function cleanSeries(points: PointLike[]): PointLike[] {
  const byDay = new Map<string, PointLike>();
  for (const p of points) if (Number.isFinite(dayNum(p.day)) && Number.isFinite(p.level)) byDay.set(p.day, p);
  return [...byDay.values()].sort((a, b) => dayNum(a.day) - dayNum(b.day));
}

export interface ChartModel {
  kind: "chart" | "numbers" | "empty";
  startText: string;            // "History starts on 12 Nov 2026", or "" when there is nothing yet
  title: string;                // states the finding, not just the metric
  summary: string;              // aria-label text twin
  rows: { day: string; dayText: string; level: number; grade: string; score: string }[];
  path: string;                 // step line, empty unless kind is "chart"
  dots: { x: number; y: number; level: number; dayText: string }[];
  yTicks: { level: number; y: number }[];
  xTicks: { x: number; label: string; anchor: "start" | "end" }[];
  last: { x: number; y: number; label: string } | null;
}

export function buildChart(input: PointLike[]): ChartModel {
  const pts = cleanSeries(input);
  const rows = pts.map((p) => ({ day: p.day, dayText: dayAu(p.day), level: p.level, grade: p.grade ?? "Not scanned yet", score: p.score === null ? "Not recorded yet" : String(p.score) }));
  const empty: ChartModel = { kind: "empty", startText: "", title: "No level history yet", summary: "No level readings recorded yet.", rows, path: "", dots: [], yTicks: [], xTicks: [], last: null };
  if (pts.length === 0) return empty;
  const first = pts[0], last = pts[pts.length - 1];
  const startText = `History starts on ${dayAu(first.day)}`;
  const delta = last.level - first.level;
  const title = pts.length < MIN_CHART_POINTS ? `Your level is L${last.level} of 10`
    : delta > 0 ? `Your level went from L${first.level} to L${last.level} since ${dayAu(first.day)}`
    : delta < 0 ? `Your level went from L${first.level} down to L${last.level} since ${dayAu(first.day)}`
    : `Your level has stayed at L${last.level} since ${dayAu(first.day)}`;
  const summary = `Level history from ${dayAu(first.day)} to ${dayAu(last.day)}, ${pts.length} readings. First L${first.level}, latest L${last.level}.`;
  if (pts.length < MIN_CHART_POINTS) return { ...empty, kind: "numbers", startText, title, summary, rows };

  const { w, h, left, right, top, bottom } = CHART;
  const iw = w - left - right, ih = h - top - bottom;
  const t0 = dayNum(first.day), span = Math.max(1, dayNum(last.day) - t0);
  const X = (day: string) => Math.round((left + ((dayNum(day) - t0) / span) * iw) * 10) / 10;
  const Y = (lv: number) => Math.round((top + ((10 - clampLevel(lv)) / 9) * ih) * 10) / 10;
  // Step line: the level holds until the next reading, then steps. Nothing is drawn past the last reading.
  let path = `M${X(first.day)} ${Y(first.level)}`;
  for (let i = 1; i < pts.length; i++) path += ` H${X(pts[i].day)} V${Y(pts[i].level)}`;
  return {
    kind: "chart", startText, title, summary, rows, path,
    dots: pts.map((p) => ({ x: X(p.day), y: Y(p.level), level: clampLevel(p.level), dayText: dayAu(p.day) })),
    yTicks: Array.from({ length: 10 }, (_, i) => ({ level: i + 1, y: Y(i + 1) })),
    xTicks: [{ x: X(first.day), label: dayAu(first.day), anchor: "start" }, { x: X(last.day), label: dayAu(last.day), anchor: "end" }],
    last: { x: X(last.day), y: Y(last.level), label: `L${last.level}` },
  };
}

export const domainIdFromSearch = (search: string): string | null => {
  const v = new URLSearchParams(search).get("d");
  return v && /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : null;
};
