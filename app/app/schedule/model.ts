// Pure helpers for /app/schedule. No React, no network: tested by scripts/test_schedule_page.mjs.
import type { Cadence, ScheduleRowView } from "@/lib/schedule";

export const SAVED_NOTE = "Your choice is saved. The monitor plan runs daily scans today; other cadences start when the scheduler is switched on.";
export const CADENCE_LABEL: Record<Cadence, string> = { off: "Off", daily: "Daily", weekly: "Weekly" };
export const CADENCE_HELP: Record<Cadence, string> = {
  off: "No planned re-scans. You can still scan by hand from your dashboard.",
  daily: "Needs the monitor plan on this domain.",
  weekly: "Open to every account.",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// 12 Nov 2026, 2:05 pm in Australia/Brisbane (UTC+10, no daylight saving), so the output never depends on the viewer's zone.
export function dateTimeAu(ms: number): string {
  const d = new Date(ms + 10 * 3_600_000);
  const h = d.getUTCHours(), m = d.getUTCMinutes();
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
export const lastText = (r: ScheduleRowView) => (r.lastScanAt ? dateTimeAu(r.lastScanAt) : "No scan recorded yet");
export function nextText(r: ScheduleRowView): string {
  if (r.cadence === "off") return "Nothing planned";
  if (!r.nextPlannedAt) return "Not known yet";
  return `${dateTimeAu(r.nextPlannedAt)} (planned)`;
}
export const monitorText = (r: ScheduleRowView): string =>
  r.monitorEntitled ? (r.monitorNextAt ? `Monitor plan on. Next daily scan ${dateTimeAu(r.monitorNextAt)}.` : "Monitor plan on. Its daily scan runs without this setting.") : "No monitor plan on this domain.";
export const canPick = (r: ScheduleRowView, c: Cadence) => c !== "daily" || r.dailyAllowed;
// What the person sees beside a daily choice they cannot use. Never worded as an error.
export const gateText = (r: ScheduleRowView) => (r.dailyAllowed ? "" : "Daily needs the monitor plan. See the shop for Compliance Monitor.");
// A saved choice that the scheduler does not act on yet. The monitor plan is the only live schedule.
export const actsToday = (r: ScheduleRowView) => r.monitorEntitled && r.cadence === "daily";
export const statusAfterSave = (r: ScheduleRowView) => (r.cadence === "off" ? "Saved. No planned re-scans for " + r.domain + "." : `Saved ${CADENCE_LABEL[r.cadence].toLowerCase()} for ${r.domain}. ${SAVED_NOTE}`);
