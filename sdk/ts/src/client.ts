import { DEFAULT_BASE_URL, GeneratedClient, type OperationSpec, type RequestArgs } from "./generated.ts";
import { TitanosError, TitanosNetworkError } from "./errors.ts";

export interface TitanosClientOptions {
  /** A key from the Keys page (tk_...) or a session token. Falls back to the TITANOS_API_KEY environment variable where one exists. */
  apiKey?: string;
  /** Defaults to the API host. Set it to point at a mock server or a staging host. No trailing slash needed. */
  baseUrl?: string;
  /** Per attempt, in milliseconds. Default 30000. */
  timeoutMs?: number;
  /** Retries after the first attempt on 429, 502, 503, 504 and network errors. Default 2. Writes are only retried because they carry an idempotency key. */
  maxRetries?: number;
  /** Longest wait between attempts in milliseconds, whatever Retry-After says. Default 30000. */
  maxRetryDelayMs?: number;
  /** Swap in another fetch (tests, proxies, older runtimes). */
  fetch?: typeof fetch;
  /** Swap the sleep used between retries (tests). */
  sleep?: (ms: number) => Promise<void>;
}

const RETRY_STATUS = new Set([429, 502, 503, 504]);
const SDK_VERSION = "0.1.0";

function envKey(): string | undefined {
  try {
    const p = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
    return p?.env?.TITANOS_API_KEY;
  } catch {
    return undefined;
  }
}

function newKey(): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  return "sdk-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
}

/** The TITANOS API client. Every operation in the OpenAPI file is a typed method (see generated.ts). */
export class TitanosClient extends GeneratedClient {
  readonly baseUrl: string;
  readonly #apiKey: string | undefined;
  readonly #timeoutMs: number;
  readonly #maxRetries: number;
  readonly #maxRetryDelayMs: number;
  readonly #fetch: typeof fetch;
  readonly #sleep: (ms: number) => Promise<void>;

  constructor(opts: TitanosClientOptions = {}) {
    super();
    this.#apiKey = opts.apiKey ?? envKey();
    this.baseUrl = (opts.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.#timeoutMs = opts.timeoutMs ?? 30000;
    this.#maxRetries = opts.maxRetries ?? 2;
    this.#maxRetryDelayMs = opts.maxRetryDelayMs ?? 30000;
    const f = opts.fetch ?? globalThis.fetch;
    if (!f) throw new Error("No fetch available. Pass one in TitanosClientOptions.fetch.");
    this.#fetch = f.bind(globalThis);
    this.#sleep = opts.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  }

  /** The key is never printed by JSON.stringify, console.log or error messages. */
  toJSON(): { baseUrl: string } {
    return { baseUrl: this.baseUrl };
  }

  protected async request<T>(op: OperationSpec, args: RequestArgs): Promise<T> {
    let path = op.path;
    for (const [k, v] of Object.entries(args.path ?? {})) path = path.replace(`{${k}}`, encodeURIComponent(v));
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(args.query ?? {})) if (v !== undefined && v !== null) qs.set(k, String(v));
    const url = this.baseUrl + path + (qs.toString() ? "?" + qs.toString() : "");

    const headers: Record<string, string> = { accept: "application/json, text/markdown" };
    if (typeof (globalThis as { window?: unknown }).window === "undefined") headers["user-agent"] = `titanos-sdk-js/${SDK_VERSION}`;
    if (op.auth) {
      if (!this.#apiKey) throw new Error("No API key. Pass apiKey or set TITANOS_API_KEY (create a key on the Keys page in the TITANOS app).");
      headers.authorization = `Bearer ${this.#apiKey}`;
    }
    let body: string | undefined;
    if (args.body !== undefined) {
      headers["content-type"] = "application/json";
      body = JSON.stringify(args.body);
    }
    // One key for the whole call: a retried write replays the first answer instead of doing the work twice.
    if (op.idempotent) headers["idempotency-key"] = args.options?.idempotencyKey ?? newKey();
    const canRetry = op.method === "GET" || op.idempotent;

    let lastNetwork: unknown;
    for (let attempt = 0; ; attempt++) {
      let res: Response | undefined;
      try {
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), this.#timeoutMs);
        const outer = args.options?.signal;
        const onAbort = () => ac.abort();
        if (outer?.aborted) ac.abort();
        outer?.addEventListener("abort", onAbort, { once: true });
        try {
          res = await this.#fetch(url, { method: op.method, headers, body, signal: ac.signal });
        } finally {
          clearTimeout(timer);
          outer?.removeEventListener("abort", onAbort);
        }
      } catch (e) {
        if (args.options?.signal?.aborted) throw e;
        lastNetwork = e;
      }
      if (res) {
        if (res.ok) return (await parse(res)) as T;
        const parsed = await parse(res);
        const err = new TitanosError(res.status, parsed, res.headers);
        if (!(canRetry && RETRY_STATUS.has(res.status) && attempt < this.#maxRetries)) throw err;
        await this.#sleep(this.#delay(attempt, err.retryAfter));
        continue;
      }
      if (!(canRetry && attempt < this.#maxRetries)) throw new TitanosNetworkError(`No answer from ${this.baseUrl} after ${attempt + 1} attempt(s)`, lastNetwork);
      await this.#sleep(this.#delay(attempt, null));
    }
  }

  #delay(attempt: number, retryAfter: number | null): number {
    const base = retryAfter !== null ? retryAfter * 1000 : Math.min(500 * 2 ** attempt, 8000);
    return Math.min(base, this.#maxRetryDelayMs);
  }
}

async function parse(res: Response): Promise<unknown> {
  const ct = res.headers.get("content-type") ?? "";
  const text = await res.text();
  if (/json/.test(ct)) {
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }
  return text;
}
