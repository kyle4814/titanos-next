// Pure helpers for the key usage page. No React, no imports, so the page logic is readable and testable on its own.
export const NOT_RECORDED = "Not recorded";

/** Whole percent of a cap used, clamped 0 to 100. A cap of 0 cannot be divided by, so it reads 0 (the key cannot spend at all). */
export function pct(used: number, cap: number): number {
  if (!(cap > 0)) return 0;
  return Math.max(0, Math.min(100, Math.round((used / cap) * 100)));
}
export type BarLevel = "ok" | "near" | "full";
export const barLevel = (p: number): BarLevel => (p >= 100 ? "full" : p >= 80 ? "near" : "ok");
export const barWord = (l: BarLevel) => (l === "full" ? "At the limit" : l === "near" ? "Close to the limit" : "Within the limit");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** 12 Nov 2026 in UTC, the same days the daily cap uses. */
export const dayLabel = (ms: number): string => { const d = new Date(ms); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
/** 12 Nov 2026, 2:05 pm in Australia/Brisbane (UTC+10, no daylight saving). */
export function stamp(ms: number | null | undefined): string {
  if (ms == null || !Number.isFinite(ms)) return NOT_RECORDED;
  const b = new Date(ms + 10 * 3_600_000), h = b.getUTCHours(), m = String(b.getUTCMinutes()).padStart(2, "0");
  return `${b.getUTCDate()} ${MONTHS[b.getUTCMonth()]} ${b.getUTCFullYear()}, ${h % 12 || 12}:${m} ${h < 12 ? "am" : "pm"}`;
}
export const credits = (n: number) => `${n.toLocaleString("en-AU")} ${n === 1 ? "credit" : "credits"}`;
/** AU$ at the example rate of 1 credit = AU$0.01. Always captioned as an example rate beside it. */
export const dollars = (n: number) => `AU$${(n / 100).toFixed(2)}`;
export const callsWord = (n: number, capped: boolean) => `${n.toLocaleString("en-AU")}${capped ? "+" : ""} ${n === 1 && !capped ? "call" : "calls"}`;

/** Bar heights for the 7 day column chart: the tallest day is 100, zero days stay at 0 (the axis starts at zero). */
export function dayBars(days: { calls: number; credits: number }[], field: "calls" | "credits"): number[] {
  const max = Math.max(0, ...days.map((d) => d[field]));
  return days.map((d) => (max > 0 ? Math.round((d[field] / max) * 100) : 0));
}
export const keyName = (k: { prefix: string | null; id: string }) => k.prefix ?? k.id.slice(0, 11);

export const ERRORS: Record<string, string> = {
  not_found: "That key was not found on your account.",
  unauthenticated: "Please sign in again.",
  store_unavailable: "Key usage is not open yet. Nothing has been recorded against your account.",
};
