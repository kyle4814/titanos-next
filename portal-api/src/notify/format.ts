// Message building and the five channel serialisers. One neutral Msg is built from the events, then rendered per channel, so every channel
// says the same thing in the same calm words. Copy rules: Australian English, no em or en dashes, no hype or fear wording (a test lints
// every template), no secrets, no raw DNS dumps. Customer-visible data is sanitised: control characters stripped, dashes normalised,
// lengths capped, links limited to our own site, mentions neutralised per channel.
import type { NotifyEvent, Severity } from "./types.ts";

export interface Msg { title: string; lines: string[]; url?: string; urlLabel: string; tone: Severity | "ok"; footer: string }

export const LIMITS = { slackSection: 3000, discordDesc: 2000, discordTitle: 256, telegram: 3500, teamsText: 4000, emailSubject: 120, line: 220, digestLines: 10 };

const clean = (s: unknown, max = LIMITS.line): string =>
  String(s ?? "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ").trim().slice(0, max);
const cap = (s: string, n: number) => (s.length <= n ? s : s.slice(0, Math.max(0, n - 3)).trimEnd() + "...");
const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

function safeUrl(u: unknown, origin: string): string | undefined {
  if (typeof u !== "string" || u.length > 1024) return undefined;
  try {
    const x = new URL(u);
    if (x.protocol !== "https:" || x.username || x.password) return undefined;
    const o = new URL(origin);
    return x.origin === o.origin || x.hostname === "titanos.tech" ? x.toString() : undefined;
  } catch { return undefined; }
}

function one(ev: NotifyEvent, origin: string): { title: string; lines: string[]; url?: string; urlLabel: string; tone: Msg["tone"] } {
  const dom = clean(ev.domain?.name ?? "your domain", 120);
  const what = clean(ev.data.title ?? ev.data.check ?? "a check", 120);
  const d = ev.data;
  switch (ev.type) {
    case "finding.opened":
      return { title: `New finding on ${dom}: ${what}`, lines: [d.detail ? clean(d.detail) : "", "TITANOS has the proof and a fix ready to review."].filter(Boolean), url: safeUrl(d.proofUrl, origin), urlLabel: "View the proof", tone: d.severity ?? "medium" };
    case "finding.regressed":
      return { title: `A fixed finding has returned on ${dom}: ${what}`, lines: [d.detail ? clean(d.detail) : "A re-scan shows this check failing again."], url: safeUrl(d.proofUrl, origin), urlLabel: "View the proof", tone: d.severity ?? "high" };
    case "finding.fixed":
      return { title: `Fixed and proven on ${dom}: ${what}`, lines: ["A re-scan shows this check passing.", ...(typeof d.minutesGivenBack === "number" && d.minutesGivenBack > 0 ? [`About ${plural(Math.round(d.minutesGivenBack), "minute")} of work given back.`] : [])], url: safeUrl(d.proofUrl, origin), urlLabel: "View the proof", tone: "ok" };
    case "scan.completed": {
      const c = d.counts ?? {}, open = (c.open ?? 0) + (c.fail ?? 0) + (c.warn ?? 0), pass = c.pass ?? c.passing ?? 0;
      return { title: `Scan finished for ${dom}${d.grade ? `: grade ${clean(d.grade, 4)}` : ""}`, lines: [`${open} open and ${pass} passing.`], url: safeUrl(d.reportUrl ?? d.proofUrl, origin), urlLabel: "Open the results", tone: open > 0 ? "low" : "ok" };
    }
    case "scan.failed":
      return { title: `Scan could not read the DNS for ${dom}`, lines: ["Nothing was changed. TITANOS will try again on the next check."], url: undefined, urlLabel: "", tone: "info" };
    case "report.ready":
      return { title: `Report ready for ${dom}`, lines: [d.grade ? `Grade ${clean(d.grade, 4)}.` : "The report has finished generating."], url: safeUrl(d.reportUrl, origin), urlLabel: "Open the report", tone: "info" };
    default:
      return { title: `${clean(ev.type, 60)} on ${dom}`, lines: [], url: safeUrl(d.proofUrl ?? d.reportUrl, origin), urlLabel: "Open in TITANOS", tone: "info" };
  }
}

export function testEvent(now: number): NotifyEvent { return { id: "evt_test", type: "notifier.test", occurredAt: now, data: {} }; }

export function buildMsg(events: NotifyEvent[], origin: string, opts: { digest?: boolean } = {}): Msg {
  const footer = "Sent by TITANOS. Change what you receive in the app under Notifications.";
  if (events.length === 1 && events[0].type === "notifier.test") {
    return { title: "TITANOS test message", lines: ["This channel is connected. Real alerts follow the routing rules you set."], url: `${origin}/app/notifications`, urlLabel: "Open notification settings", tone: "ok", footer };
  }
  if (events.length === 1 && !opts.digest) { const m = one(events[0], origin); return { ...m, footer }; }
  const shown = events.slice(0, LIMITS.digestLines);
  const lines = shown.map((e) => { const m = one(e, origin); return cap(m.title, LIMITS.line); });
  if (events.length > shown.length) lines.push(`and ${events.length - shown.length} more.`);
  return { title: `TITANOS digest: ${plural(events.length, "update")}`, lines, url: `${origin}/app/findings`, urlLabel: "Open your findings", tone: "info", footer };
}

// ---- channel serialisers ----
const slackPlain = (s: string) => s.replace(/[<>]/g, "");   // plain_text is never parsed for mentions, but no angle bracket ever goes out raw
const slackEsc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function toSlack(m: Msg) {
  const body = cap(m.lines.map((l) => (m.lines.length > 2 ? "• " : "") + slackEsc(l)).join("\n"), LIMITS.slackSection);
  const blocks: any[] = [{ type: "header", text: { type: "plain_text", text: cap(slackPlain(m.title), 150) } }];
  if (body) blocks.push({ type: "section", text: { type: "mrkdwn", text: body } });
  if (m.url) blocks.push({ type: "actions", elements: [{ type: "button", text: { type: "plain_text", text: cap(m.urlLabel || "Open", 75) }, url: m.url }] });
  blocks.push({ type: "context", elements: [{ type: "mrkdwn", text: slackEsc(m.footer) }] });
  return { text: cap(slackEsc(m.title), 300), blocks, unfurl_links: false };   // text is the notification fallback
}

export function toTeams(m: Msg) {
  const body: any[] = [{ type: "TextBlock", text: cap(m.title, 300), weight: "Bolder", size: "Medium", wrap: true }];
  const t = cap(m.lines.join("\n\n"), LIMITS.teamsText);
  if (t) body.push({ type: "TextBlock", text: t, wrap: true });
  body.push({ type: "TextBlock", text: m.footer, isSubtle: true, size: "Small", wrap: true });
  const content: Record<string, unknown> = { $schema: "http://adaptivecards.io/schemas/adaptive-card.json", type: "AdaptiveCard", version: "1.4", body };
  if (m.url) content.actions = [{ type: "Action.OpenUrl", title: cap(m.urlLabel || "Open", 60), url: m.url }];
  return { type: "message", attachments: [{ contentType: "application/vnd.microsoft.card.adaptive", contentUrl: null, content }] };
}

const COLOR: Record<string, number> = { ok: 0x2e9e5b, info: 0x4a6fa5, low: 0x4a6fa5, medium: 0xd9a21b, high: 0xd9731b, critical: 0xc0392b };
export function toDiscord(m: Msg, now: number) {
  return {
    username: "TITANOS",
    // allowed_mentions with an empty parse list: nothing in the data can ping @everyone, @here, a role or a person.
    allowed_mentions: { parse: [] as string[] },
    embeds: [{ title: cap(m.title, LIMITS.discordTitle), description: cap(m.lines.join("\n"), LIMITS.discordDesc), color: COLOR[m.tone] ?? COLOR.info, ...(m.url ? { url: m.url } : {}), footer: { text: cap(m.footer, 200) }, timestamp: new Date(now).toISOString() }],
  };
}

export function toTelegram(m: Msg, chatId: string) {
  const text = [m.title, ...(m.lines.length ? ["", ...m.lines] : []), ...(m.url ? ["", `${m.urlLabel}: ${m.url}`] : []), "", m.footer].join("\n");
  return { chat_id: chatId, text: cap(text, LIMITS.telegram), disable_web_page_preview: true };   // no parse_mode: the text is never interpreted as markup
}

export function toEmail(m: Msg, unsubUrl: string): { subject: string; text: string } {
  const text = [m.title, "", ...m.lines, ...(m.url ? ["", `${m.urlLabel}: ${m.url}`] : []), "", m.footer, `Stop these emails: ${unsubUrl}`].join("\n");
  return { subject: cap(m.title, LIMITS.emailSubject), text };
}
