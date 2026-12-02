// Pure helpers for /app/notifications. No network. SENT_TODAY is the honest list of what the product actually does today, read from the code:
//  - fault: owner/service.ts runMonitor mails the owner when a fixed problem returns (once the monitor schedule is deployed); components/app/noticesModel.ts shows "Fault returned" in the app.
//  - scan: noticesModel.ts shows "Scan finished" in the app. No scan email exists.
//  - invoice: service.ts sendReceipt emails a receipt when a payment lands; noticesModel.ts shows "Payment received" in the app.
//  - weekly: nothing builds a weekly summary yet, by email or in the app.
// None of the senders reads the saved choices yet, so every saved choice is "saved" and only the channels below are live at all.
import type { ChannelKey, NoticeKindKey, NotifyPrefs } from "@/lib/prefs";

export const KINDS: { key: NoticeKindKey; title: string; blurb: string }[] = [
  { key: "fault", title: "A fault returned", blurb: "A problem that was proven fixed fails a later re-scan." },
  { key: "scan", title: "A scan finished", blurb: "A scan on one of your domains has completed." },
  { key: "invoice", title: "An invoice or receipt", blurb: "A payment was received for an order." },
  { key: "weekly", title: "Weekly summary", blurb: "One short message a week with your level and open fixes." },
];
export const CHANNELS: { key: ChannelKey; label: string }[] = [{ key: "email", label: "Email" }, { key: "inapp", label: "In the app" }];

export const SENT_TODAY: Record<NoticeKindKey, Record<ChannelKey, boolean>> = {
  fault: { email: true, inapp: true },
  scan: { email: false, inapp: true },
  invoice: { email: true, inapp: true },
  weekly: { email: false, inapp: false },
};

export type ChannelState = "sent" | "not_sent";
export const channelState = (k: NoticeKindKey, c: ChannelKey): ChannelState => (SENT_TODAY[k][c] ? "sent" : "not_sent");
export const stateLabel = (s: ChannelState): string => (s === "sent" ? "Sent today" : "Saved, not sent yet");

export const clone = (p: NotifyPrefs): NotifyPrefs => JSON.parse(JSON.stringify(p));
export const toggled = (p: NotifyPrefs, k: NoticeKindKey, c: ChannelKey): NotifyPrefs => { const n = clone(p); n[k][c] = !n[k][c]; return n; };
export const changed = (a: NotifyPrefs, b: NotifyPrefs): boolean => KINDS.some((k) => CHANNELS.some((c) => a[k.key][c.key] !== b[k.key][c.key]));

export const EXPLAINER = "Your choices are saved against your account. Today's notices are still sent as listed below, whether or not a box is ticked, because the senders do not read these choices yet. When they do, this page will not need changing.";
export const SAVED_TEXT = "Saved. Nothing was sent.";

export function errMsg(e: unknown, fallback: (e: unknown) => string): string {
  const code = (e as { code?: string } | null)?.code;
  if (code === "invalid_prefs") return "Those choices were not accepted. Reload the page and try again.";
  if (code === "prefs_unavailable") return "Saving choices is not switched on yet. Nothing was changed.";
  return fallback(e);
}
