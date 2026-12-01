// Integrations console controller (w52/console). Pure: no React, no "@/" imports, so portal-api/test can drive it against the real
// handler. Reads the ONE route GET /app/integrations/console; it never writes, so there is nothing to confirm or undo here.
export type CallFn = (method: string, path: string, body?: Record<string, unknown>) => Promise<any>;
export type SectionId = "keys" | "webhooks" | "notifiers" | "psa" | "siem" | "dns" | "data";
export type Health = "healthy" | "failing" | "paused" | "disabled" | "idle";
export interface Section { id: SectionId; label: string; href: string; available: boolean; connected: number; failing: number; note: string }
export interface Item { section: SectionId; id: string; name: string; status: Health; enabled: boolean; lastDeliveryAt: number | null; lastDeliveryState: string | null; lastError: string | null; deadCount: number; pendingCount: number }
export interface ErrorRow { section: SectionId; targetId: string; at: number; state: string; status: number | null; message: string }
export type Status = "idle" | "loading" | "ready" | "closed" | "signedout" | "error";
export interface ConsoleState { status: Status; generatedAt: number; sections: Section[]; items: Item[]; recentErrors: ErrorRow[]; message: string }

export const CONSOLE_PATH = "/app/integrations/console";
export const HEALTH_LABEL: Record<Health, string> = { healthy: "Working", failing: "Needs attention", paused: "Paused", disabled: "Switched off", idle: "No activity yet" };
export const STATE_LABEL: Record<string, string> = { success: "Delivered", pending: "Waiting to retry", inflight: "Sending", dead: "Failed after every retry" };
const SECTION_IDS: SectionId[] = ["keys", "webhooks", "notifiers", "psa", "siem", "dns", "data"];
const HEALTHS: Health[] = ["healthy", "failing", "paused", "disabled", "idle"];

const TEXT: Record<string, string> = {
  store_unavailable: "The integrations console is not open yet. Nothing is connected and nothing has been sent.",
  unauthenticated: "Please sign in again.",
};
const FALLBACK = "Something went wrong. Try again or email {EMAIL}.";
export function consoleErrorText(e: unknown, email: string): string {
  const code = (e as { code?: string })?.code;
  const t = typeof code === "string" ? TEXT[code] ?? FALLBACK : "Could not reach the server. Try again or email {EMAIL}.";
  return t.replace("{EMAIL}", email);
}
const isClosed = (e: unknown) => { const x = e as { status?: number; code?: string }; return x?.status === 503 || x?.code === "store_unavailable"; };
const isSignedOut = (e: unknown) => (e as { status?: number })?.status === 401;
const n = (v: unknown, d = 0) => (typeof v === "number" && Number.isFinite(v) ? v : d);
const s = (v: unknown) => (typeof v === "string" ? v : "");

// Pages that exist to manage an area. A section whose own page is not built shows no Manage link rather than a 404.
export const MANAGE_PAGES: readonly string[] = ["/app/keys", "/app/webhooks", "/app/notifications", "/app/integrations/psa"];

// Only same-site paths are ever used as a link target, whatever the server sends.
export const safeHref = (v: unknown): string => (typeof v === "string" && /^\/app\/[a-z0-9\-/]*$/.test(v) ? v : "/app/integrations");

export function toSection(x: any): Section | null {
  if (!x || !SECTION_IDS.includes(x.id)) return null;
  return { id: x.id, label: s(x.label) || x.id, href: safeHref(x.href), available: !!x.available, connected: n(x.connected), failing: n(x.failing), note: s(x.note) };
}
export function toItem(x: any): Item | null {
  if (!x || !SECTION_IDS.includes(x.section)) return null;
  return { section: x.section, id: s(x.id), name: s(x.name) || "Unnamed", status: HEALTHS.includes(x.status) ? x.status : "idle", enabled: !!x.enabled,
    lastDeliveryAt: typeof x.lastDeliveryAt === "number" ? x.lastDeliveryAt : null, lastDeliveryState: typeof x.lastDeliveryState === "string" ? x.lastDeliveryState : null,
    lastError: typeof x.lastError === "string" && x.lastError ? x.lastError : null, deadCount: n(x.deadCount), pendingCount: n(x.pendingCount) };
}
export function toError(x: any): ErrorRow | null {
  if (!x || !SECTION_IDS.includes(x.section)) return null;
  return { section: x.section, targetId: s(x.targetId), at: n(x.at), state: s(x.state), status: typeof x.status === "number" ? x.status : null, message: s(x.message) };
}
const keep = <T,>(a: unknown, f: (x: any) => T | null): T[] => (Array.isArray(a) ? a.map(f).filter((x): x is T => x !== null) : []);

/** One line a person can read: "Delivered 3 Dec 2026", "No deliveries yet". */
export function lastDeliveryText(i: Pick<Item, "section" | "lastDeliveryAt" | "lastDeliveryState">): string {
  if (i.section === "keys") return "Keys are used on demand";
  if (!i.lastDeliveryState || i.lastDeliveryAt === null) return "No deliveries yet";
  const when = new Date(i.lastDeliveryAt).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return `${STATE_LABEL[i.lastDeliveryState] ?? i.lastDeliveryState}, ${when}`;
}

export class ConsoleController {
  state: ConsoleState = { status: "idle", generatedAt: 0, sections: [], items: [], recentErrors: [], message: "" };
  private subs = new Set<() => void>();
  private call: CallFn; private email: string; private signedIn: () => boolean;
  constructor(call: CallFn, email: string, signedIn: () => boolean) { this.call = call; this.email = email; this.signedIn = signedIn; }
  subscribe = (fn: () => void) => { this.subs.add(fn); return () => { this.subs.delete(fn); }; };
  getState = () => this.state;
  private set(p: Partial<ConsoleState>) { this.state = { ...this.state, ...p }; this.subs.forEach((f) => f()); }
  async load() {
    if (!this.signedIn()) return this.set({ status: "signedout", sections: [], items: [], recentErrors: [], message: "" });
    this.set({ status: "loading", message: "" });
    try {
      const r = await this.call("GET", CONSOLE_PATH);
      this.set({ status: "ready", generatedAt: n(r?.generatedAt), sections: keep(r?.sections, toSection), items: keep(r?.items, toItem), recentErrors: keep(r?.recentErrors, toError), message: "" });
    } catch (e) {
      if (isClosed(e)) return this.set({ status: "closed", sections: [], items: [], recentErrors: [], message: consoleErrorText({ code: "store_unavailable" }, this.email) });
      if (isSignedOut(e)) return this.set({ status: "signedout", sections: [], items: [], recentErrors: [], message: "" });
      this.set({ status: "error", message: consoleErrorText(e, this.email) });
    }
  }
  itemsFor(id: SectionId): Item[] { return this.state.items.filter((i) => i.section === id); }
}
