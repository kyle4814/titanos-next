// Signed-in Notifications page controller (lane ntf). Pure: no React, no "@/" imports, so portal-api/test can drive it against the real
// handler. It uses the same `call` shape as lib/keysPage.ts. Secrets: a webhook URL, bot token or email address typed into the form goes to
// the server once and is never kept in state, never listed back (the server returns only a safe target hint), never written to storage.

export type CallFn = (method: string, path: string, body?: Record<string, unknown>) => Promise<any>;
export type Kind = "slack" | "teams" | "discord" | "telegram" | "email";
export type Status = "idle" | "loading" | "ready" | "closed" | "signedout" | "error";
export interface Rules { events: string[]; minSeverity: string; domains: string[]; quietHours: { start: string; end: string } | null; tz: string; mode: "instant" | "hourly" | "daily" }
export interface Channel { id: string; kind: Kind; name: string; status: "pending" | "active" | "paused" | "failing"; target: string; rules: Rules; lastOkAt: number | null; lastError: string | null; createdAt: number }
export interface NState { status: Status; channels: Channel[]; limit: number; message: string; tokenMessage: string }

export const KIND_LABEL: Record<Kind, string> = { slack: "Slack", teams: "Microsoft Teams", discord: "Discord", telegram: "Telegram", email: "Email" };
// How to get the destination, in the words a person needs. Each is a route the customer sets up in their own account: we register no app and hold no account with these vendors.
export const KIND_HELP: Record<Kind, { field: string; how: string }> = {
  slack: { field: "Incoming webhook URL", how: "In Slack, create an incoming webhook for the channel you want and paste its URL here. TITANOS never asks for your Slack password." },
  teams: { field: "Workflows webhook URL", how: "In Teams, make a Workflow that posts to a channel when a webhook request is received, then paste its URL here. The old Office 365 connector is being retired by Microsoft." },
  discord: { field: "Channel webhook URL", how: "In Discord, open the channel settings, choose Integrations, create a webhook and copy its URL." },
  telegram: { field: "Bot token and chat id", how: "Create your own bot with BotFather and paste its token, then add it to your chat and paste the chat id. The bot is yours; TITANOS only sends messages through it." },
  email: { field: "Email address", how: "We email that address a confirmation link first. Nothing else is sent until that person confirms, and every alert has a stop link." },
};
export const EVENT_CHOICES: { id: string; label: string }[] = [
  { id: "finding.opened", label: "A new finding is opened" }, { id: "finding.regressed", label: "A fixed finding returns" },
  { id: "finding.fixed", label: "A finding is fixed and proven" }, { id: "scan.completed", label: "A scan finishes" }, { id: "report.ready", label: "A report is ready" },
];
export const SEVERITY_CHOICES = ["info", "low", "medium", "high", "critical"];

export const N_TEXT: Record<string, string> = {
  notifier_unavailable: "Notifications are not open yet. Email {EMAIL} and we will set them up by hand.",
  store_unavailable: "Notifications are not open yet. Email {EMAIL} and we will set them up by hand.",
  mailer_unavailable: "We could not send the confirmation email just now. Try again shortly.",
  unauthenticated: "Please sign in again.",
  channel_limit: "You already have 20 channels. Remove one first.",
  not_found: "That channel was not found.",
  not_confirmed: "That address has not confirmed yet. Ask them to use the link in the email.",
  recipient_unsubscribed: "That person unsubscribed from these emails, so this channel cannot be switched back on. Use a different address, and that person will be asked to confirm it first.",
  invalid_name: "Give the channel a name of up to 60 characters.",
  invalid_kind: "Choose a channel type.",
  invalid_config: "Fill in the destination details.",
  invalid_url: "That does not look like a valid webhook URL.",
  url_not_https: "The webhook URL must start with https://.",
  url_host: "That address is not allowed.",
  url_host_not_slack: "That is not a Slack incoming webhook URL (hooks.slack.com).",
  url_host_not_discord: "That is not a Discord webhook URL (discord.com).",
  url_host_not_teams: "That is not a Teams Workflows URL.",
  url_path_not_slack: "That Slack URL is not in the incoming webhook format.",
  url_path_not_discord: "That Discord URL is not in the webhook format.",
  url_path_not_teams: "That Teams URL is not in the Workflows format.",
  url_userinfo: "The webhook URL cannot contain a username or password.", url_port: "The webhook URL cannot use that port.", url_fragment: "The webhook URL cannot contain a # part.", url_query: "That webhook URL has extra parts we do not accept.",
  invalid_bot_token: "That does not look like a Telegram bot token. It looks like 123456789:AA... and comes from BotFather.",
  invalid_chat_id: "The chat id is a number (often starting with a minus sign) or @channelname.",
  invalid_email: "Enter a valid email address.",
  invalid_token: "That link has expired or was already used.",
  invalid_tz: "Choose a valid time zone, for example Australia/Brisbane.", invalid_quiet_hours: "Quiet hours need a start and a different end, like 22:00 and 07:00.",
  invalid_status: "A channel can be turned on or paused.", invalid_domains: "The domain list is not valid.",
  invalid_events: "Choose at least one event.", invalid_min_severity: "Choose a minimum severity.", invalid_mode: "Choose instant, hourly or daily.", invalid_rules: "Those routing rules are not valid.",
  body_too_large: "That is too long to send. Shorten it and try again.", invalid_json: "That could not be read. Reload the page and try again.",
  too_many_requests: "Too many attempts. Try again shortly.",
};
const FALLBACK = "Something went wrong. Try again or email {EMAIL}.";
export function notifyErrorText(e: unknown, email: string): string {
  const code = (e as { code?: string })?.code;
  return (typeof code === "string" ? N_TEXT[code] ?? FALLBACK : "Could not reach the server. Try again or email {EMAIL}.").replace("{EMAIL}", email);
}
const isClosed = (e: unknown) => { const x = e as { status?: number; code?: string }; return x?.code === "notifier_unavailable" || x?.code === "store_unavailable" || (x?.status === 503 && x?.code !== "mailer_unavailable"); };
const isSignedOut = (e: unknown) => (e as { status?: number })?.status === 401;

const toChannel = (c: any): Channel => ({
  id: String(c.id), kind: c.kind, name: String(c.name), status: c.status, target: String(c.target ?? ""), rules: c.rules, lastOkAt: typeof c.lastOkAt === "number" ? c.lastOkAt : null,
  lastError: typeof c.lastError === "string" ? c.lastError : null, createdAt: Number(c.createdAt) || 0,
});
export const statusLabel = (c: Pick<Channel, "status" | "lastError">): string =>
  c.status === "pending" ? "Waiting for confirmation" : c.status === "paused" ? (c.lastError === "unsubscribed" ? "Stopped by the recipient" : "Paused") : c.status === "failing" ? "Not delivering" : "Active";

export class NotificationsController {
  state: NState = { status: "idle", channels: [], limit: 20, message: "", tokenMessage: "" };
  private subs = new Set<() => void>();
  private call: CallFn; private publicCall: CallFn; private email: string; private signedIn: () => boolean;
  constructor(call: CallFn, publicCall: CallFn, email: string, signedIn: () => boolean) { this.call = call; this.publicCall = publicCall; this.email = email; this.signedIn = signedIn; }
  subscribe = (fn: () => void) => { this.subs.add(fn); return () => { this.subs.delete(fn); }; };
  getState = () => this.state;
  private set(p: Partial<NState>) { this.state = { ...this.state, ...p }; this.subs.forEach((f) => f()); }
  private fail(e: unknown) {
    if (isClosed(e)) return this.set({ status: "closed", channels: [], message: notifyErrorText({ code: "notifier_unavailable" }, this.email) });
    if (isSignedOut(e)) return this.set({ status: "signedout", channels: [], message: "" });
    this.set({ message: notifyErrorText(e, this.email), status: this.state.status === "loading" ? "error" : this.state.status });
  }
  async load() {
    if (!this.signedIn()) return this.set({ status: "signedout", channels: [], message: "" });
    this.set({ status: "loading" });
    try { const r = await this.call("GET", "/app/notifiers"); this.set({ status: "ready", channels: (r.channels as any[]).map(toChannel), limit: Number(r.limit) || 20, message: "" }); }
    catch (e) { this.fail(e); }
  }
  // config is whatever the form collected: { url } | { token, chatId } | { to }. It is sent and dropped.
  async create(kind: Kind, name: string, config: Record<string, unknown>, rules?: Partial<Rules>): Promise<boolean> {
    if (this.state.status === "closed") return false;
    this.set({ message: "" });
    try {
      const c = await this.call("POST", "/app/notifiers", { kind, name, config, ...(rules ? { rules } : {}) });
      await this.load();
      this.set({ message: c.status === "pending" ? `We emailed ${c.target}. Alerts start once they confirm.` : `${KIND_LABEL[kind]} channel added. Send a test message to check it.` });
      return true;
    } catch (e) { this.fail(e); return false; }
  }
  async test(id: string) {
    this.set({ message: "" });
    try {
      const r = await this.call("POST", `/app/notifiers/${encodeURIComponent(id)}/test`);
      await this.load();
      this.set({ message: r.ok ? "Test message sent." : `The test did not go through (${r.error ?? "unknown"}). Check the destination and try again.` });
    } catch (e) { this.fail(e); }
  }
  async setStatus(id: string, status: "active" | "paused") {
    this.set({ message: "" });
    try { await this.call("PATCH", `/app/notifiers/${encodeURIComponent(id)}`, { status }); await this.load(); } catch (e) { this.fail(e); }
  }
  async saveRules(id: string, rules: Partial<Rules>) {
    this.set({ message: "" });
    try { await this.call("PATCH", `/app/notifiers/${encodeURIComponent(id)}`, { rules }); await this.load(); this.set({ message: "Routing saved." }); } catch (e) { this.fail(e); }
  }
  async remove(id: string) {
    this.set({ message: "" });
    try { await this.call("DELETE", `/app/notifiers/${encodeURIComponent(id)}`); await this.load(); this.set({ message: "Channel removed." }); } catch (e) { this.fail(e); }
  }
  // The two email links work without signing in: the token in the address bar is the proof.
  async confirm(token: string) {
    try { const r = await this.publicCall("POST", "/notify/confirm", { token }); this.set({ tokenMessage: `Confirmed. Security alerts for "${r.name}" will now come to this address.` }); }
    catch (e) { this.set({ tokenMessage: notifyErrorText(e, this.email) }); }
  }
  async unsubscribe(token: string) {
    try { await this.publicCall("POST", "/notify/unsubscribe", { token }); this.set({ tokenMessage: "Done. TITANOS will not email security alerts to this address any more." }); }
    catch (e) { this.set({ tokenMessage: notifyErrorText(e, this.email) }); }
  }
}
export const tokenFromHash = (hash: string): { kind: "confirm" | "unsubscribe"; token: string } | null => {
  const c = /(?:^|[#&])confirm=(nc_[0-9a-f]{32})\b/.exec(hash), u = /(?:^|[#&])unsubscribe=(nu_[0-9a-f]{32})\b/.exec(hash);
  return c ? { kind: "confirm", token: c[1] } : u ? { kind: "unsubscribe", token: u[1] } : null;
};
