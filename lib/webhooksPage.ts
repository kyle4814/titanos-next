// Signed-in Webhooks page controller (settings for signed outbound webhooks). Pure: no React, no "@/" imports, so a test can drive it against
// the real handler. It talks to the portal-api /webhooks routes (portal-api/src/webhooks/routes.ts) through the same `call` shape lib/portal.ts uses.
//
// Secret handling: a signing secret exists in `state.fresh` only, from create or rotate until dismiss() or the next action. It is never put in the
// endpoint list, never written to storage, never logged and never rebuilt from the server (the server shows it once).

export type CallFn = (method: string, path: string, body?: Record<string, unknown>) => Promise<any>;
export interface EndpointView { id: string; url: string; description: string; eventTypes: string[]; domainFilter: string[]; status: "active" | "paused" | "disabled"; disabledReason: string | null; failingSince: string | null; lastSuccessAt: string | null; previousSecretUntil: string | null; createdAt: string }
export interface EventView { type: string; summary: string; data: string[]; emitted: boolean }
export interface DeliveryView { id: string; eventId: string; eventType: string; state: "pending" | "inflight" | "success" | "dead"; attempt: number; nextAttemptAt: string | null; lastStatus: number | null; lastError: string | null; replayOf: string | null; createdAt: string }
export interface FreshSecret { endpointId: string; secret: string; kind: "created" | "rotated" }
export type Status = "idle" | "loading" | "ready" | "closed" | "signedout" | "error";
export interface WebhooksState { status: Status; endpoints: EndpointView[]; events: EventView[]; fresh: FreshSecret | null; deliveries: Record<string, { rows: DeliveryView[]; next: string | null }>; message: string; busy: boolean }

export const WEBHOOKS_TEXT: Record<string, string> = {
  webhooks_unavailable: "Webhooks are not open yet. Nothing has been created and nothing will be sent. Email {EMAIL} and we will tell you when they are.",
  store_unavailable: "Webhooks are not open yet. Email {EMAIL} and we will set you up by hand.",
  unauthenticated: "Please sign in again.",
  invalid_url: "Enter a full address that starts with https://.",
  https_required: "The address must start with https://. Plain http is not allowed.",
  ip_literal: "Use a hostname, not an IP address.",
  host_not_public: "That address points at a private or internal name. Use a public hostname.",
  url_userinfo: "Remove the username and password from the address.",
  url_fragment: "Remove the part after the # from the address.",
  port_not_allowed: "Only port 443 or 8443 can be used.",
  invalid_host: "That hostname is not valid.",
  url_too_long: "That address is too long.",
  blocked_address: "That hostname points at a private network address, so we will not send there.",
  dns_failed: "We could not look that hostname up. Check the spelling and try again.",
  invalid_event_types: "Choose at least one event from the list.",
  invalid_domain_filter: "One of those domains is not on your account.",
  invalid_description: "The note can be up to 200 characters.",
  paid_seat_required: "Your plan includes one endpoint. More endpoints need an active monitor plan.",
  endpoint_limit: "You already have 20 endpoints. Delete one first.",
  endpoint_not_active: "Turn the endpoint on first.",
  test_event_not_replayable: "A test event cannot be replayed. Send a new test instead.",
  nothing_to_change: "Change something first.",
  not_found: "That endpoint was not found.",
  too_many_requests: "Slow down a moment and try again.",
};
const FALLBACK = "Something went wrong. Try again or email {EMAIL}.";
export function webhooksErrorText(e: unknown, email: string): string {
  const code = (e as { code?: string })?.code;
  const t = typeof code === "string" ? WEBHOOKS_TEXT[code] ?? FALLBACK : "Could not reach the server. Try again or email {EMAIL}.";
  return t.replace("{EMAIL}", email);
}
const isClosed = (e: unknown) => { const x = e as { status?: number; code?: string }; return x?.status === 503 || x?.code === "store_unavailable"; };
const isSignedOut = (e: unknown) => (e as { status?: number })?.status === 401;

const toEndpoint = (e: any): EndpointView => ({
  id: String(e.id), url: String(e.url), description: String(e.description ?? ""), eventTypes: Array.isArray(e.event_types) ? e.event_types.map(String) : [], domainFilter: Array.isArray(e.domain_filter) ? e.domain_filter.map(String) : [],
  status: e.status, disabledReason: e.disabled_reason ?? null, failingSince: e.failing_since ?? null, lastSuccessAt: e.last_success_at ?? null, previousSecretUntil: e.previous_secret_active_until ?? null, createdAt: String(e.created_at ?? ""),
});
const toDelivery = (d: any): DeliveryView => ({
  id: String(d.id), eventId: String(d.event_id), eventType: String(d.event_type), state: d.state, attempt: Number(d.attempt) || 0, nextAttemptAt: d.next_attempt_at ?? null,
  lastStatus: typeof d.last_status === "number" ? d.last_status : null, lastError: d.last_error ?? null, replayOf: d.replay_of ?? null, createdAt: String(d.created_at ?? ""),
});
const toEvent = (e: any): EventView => ({ type: String(e.type), summary: String(e.summary), data: Array.isArray(e.data) ? e.data.map(String) : [], emitted: !!e.emitted });

export class WebhooksController {
  state: WebhooksState = { status: "idle", endpoints: [], events: [], fresh: null, deliveries: {}, message: "", busy: false };
  private subs = new Set<() => void>();
  private call: CallFn; private email: string; private signedIn: () => boolean;
  constructor(call: CallFn, email: string, signedIn: () => boolean) { this.call = call; this.email = email; this.signedIn = signedIn; }
  subscribe = (fn: () => void) => { this.subs.add(fn); return () => { this.subs.delete(fn); }; };
  getState = () => this.state;
  private set(p: Partial<WebhooksState>) { this.state = { ...this.state, ...p }; this.subs.forEach((f) => f()); }
  private fail(e: unknown) {
    if (isClosed(e)) return this.set({ status: "closed", endpoints: [], fresh: null, busy: false, message: webhooksErrorText({ code: "webhooks_unavailable" }, this.email) });
    if (isSignedOut(e)) return this.set({ status: "signedout", endpoints: [], fresh: null, busy: false, message: "" });
    this.set({ message: webhooksErrorText(e, this.email), busy: false, status: this.state.status === "loading" ? "error" : this.state.status });
  }
  private async act<T>(fn: () => Promise<T>): Promise<T | undefined> {
    if (this.state.status === "closed") return undefined;
    this.set({ busy: true, message: "" });
    try { const r = await fn(); this.set({ busy: false }); return r; } catch (e) { this.fail(e); return undefined; }
  }

  async load(keepFresh = false) {
    if (!this.signedIn()) return this.set({ status: "signedout", endpoints: [], fresh: null, message: "" });
    this.set({ status: "loading", ...(keepFresh ? {} : { fresh: null }) });
    try {
      const [l, c] = await Promise.all([this.call("GET", "/webhooks"), this.call("GET", "/webhooks/catalogue")]);
      this.set({ status: "ready", endpoints: (l.endpoints as any[]).map(toEndpoint), events: (c.events as any[]).map(toEvent), message: "" });
    } catch (e) { this.fail(e); }
  }
  dismissFresh() { this.set({ fresh: null }); }

  async create(input: { url: string; description?: string; eventTypes?: string[] }) {
    const body: Record<string, unknown> = { url: input.url.trim() };
    if (input.description?.trim()) body.description = input.description.trim();
    if (input.eventTypes && input.eventTypes.length > 0) body.event_types = input.eventTypes;
    this.set({ fresh: null });
    const r = await this.act(() => this.call("POST", "/webhooks", body));
    if (r) { this.set({ fresh: { endpointId: String(r.id), secret: String(r.secret), kind: "created" } }); await this.load(true); }
  }
  async rotate(id: string) {
    this.set({ fresh: null });
    const r = await this.act(() => this.call("POST", `/webhooks/${id}/rotate-secret`));
    if (r) { this.set({ fresh: { endpointId: id, secret: String(r.secret), kind: "rotated" } }); await this.load(true); }
  }
  async setStatus(id: string, status: "active" | "paused", replayDead = false) {
    const r = await this.act(() => this.call("PATCH", `/webhooks/${id}`, { status, ...(replayDead ? { replay_dead: true } : {}) }));
    if (r) { await this.load(true); if (r.replayed) this.set({ message: `Sent ${r.replayed} missed event${r.replayed === 1 ? "" : "s"} again.` }); }
  }
  async remove(id: string) {
    const r = await this.act(() => this.call("DELETE", `/webhooks/${id}`));
    if (r) await this.load(true);
  }
  async test(id: string) {
    const r = await this.act(() => this.call("POST", `/webhooks/${id}/test`));
    if (r) {
      this.set({ message: r.delivery?.state === "success" ? `Test delivered. Your server answered ${r.status}.` : `Test failed: ${r.status ? "your server answered " + r.status : String(r.error ?? "no answer")}.` });
      await this.loadDeliveries(id);
    }
  }
  async loadDeliveries(id: string, more = false) {
    const cur = this.state.deliveries[id];
    const q = more && cur?.next ? `?limit=25&cursor=${encodeURIComponent(cur.next)}` : "?limit=25";
    try {
      const r = await this.call("GET", `/webhooks/${id}/deliveries${q}`);
      const rows = (r.data as any[]).map(toDelivery);
      this.set({ deliveries: { ...this.state.deliveries, [id]: { rows: more && cur ? [...cur.rows, ...rows] : rows, next: r.next_cursor ?? null } } });
    } catch (e) { this.fail(e); }
  }
  async replay(endpointId: string, deliveryId: string) {
    const r = await this.act(() => this.call("POST", `/deliveries/${deliveryId}/replay`));
    if (r) { this.set({ message: r.state === "success" ? "Sent again and your server accepted it." : "Sent again. Your server did not accept it yet; it will be retried." }); await this.loadDeliveries(endpointId); }
  }
}
