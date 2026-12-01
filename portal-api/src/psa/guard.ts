// SSRF guard for customer-supplied PSA base URLs (architecture 2.5). Self-contained until the shared src/net/safe_fetch.ts lands;
// the engine takes it as `deps.guard`, so swapping in the shared module is one line. Rules: https only, ports 443 and 8443, no
// userinfo, no fragment, no IP-literal host in any spelling (the WHATWG parser canonicalises 2130706433, 0x7f.1, 127.1 and the like
// to dotted form first, and every dotted or bracketed host is refused outright), blocked suffixes and single-label hosts refused,
// and (when a resolver is supplied) every A and AAAA answer must be public. redirect: manual, 10 s timeout, 64 KiB read cap,
// 512 byte redacted snippet, fixed User-Agent. Residual risk, stated honestly: a Worker cannot pin the connection to the vetted
// address, so DNS rebinding between check and connect is narrowed, not removed.
import type { Call, PsaHttpResult } from "./types.ts";

const BLOCKED_SUFFIX = [".localhost", ".local", ".internal", ".lan", ".home.arpa", ".titanos.tech"];
const BLOCKED_HOST = new Set(["localhost", "metadata.google.internal", "titanos.tech"]);
export const UA = "TITANOS-Integrations/1";

export function checkBaseUrl(raw: unknown): { ok: true; url: URL } | { ok: false; code: string } {
  if (typeof raw !== "string" || !raw || raw.length > 2048) return { ok: false, code: "invalid_url" };
  if (/[\u0000- \u007f-\u009f\\]/.test(raw)) return { ok: false, code: "invalid_url" };
  let u: URL;
  try { u = new URL(raw); } catch { return { ok: false, code: "invalid_url" }; }
  if (u.protocol !== "https:") return { ok: false, code: "https_required" };
  if (u.username || u.password) return { ok: false, code: "userinfo_not_allowed" };
  if (u.hash) return { ok: false, code: "fragment_not_allowed" };
  if (u.search) return { ok: false, code: "query_not_allowed" };
  if (u.port && u.port !== "8443") return { ok: false, code: "port_not_allowed" };   // 443 parses to ""
  let h = u.hostname.toLowerCase().replace(/\.+$/, "");
  if (!h) return { ok: false, code: "invalid_url" };
  if (h.startsWith("[") || h.includes(":")) return { ok: false, code: "ip_literal_not_allowed" };
  if (/^[0-9.]+$/.test(h) || /^(0x[0-9a-f]*|\d+)$/i.test(h.split(".").pop() ?? "")) return { ok: false, code: "ip_literal_not_allowed" };
  if (!h.includes(".")) return { ok: false, code: "host_not_allowed" };
  if (BLOCKED_HOST.has(h) || BLOCKED_SUFFIX.some((s) => h.endsWith(s))) return { ok: false, code: "host_not_allowed" };
  if (!/^[a-z0-9.-]+$/.test(h)) return { ok: false, code: "invalid_url" };   // the parser already punycoded unicode
  u.pathname = u.pathname.replace(/\/+$/, "");
  return { ok: true, url: u };
}

const v4 = (a: string) => { const p = a.split(".").map(Number); return p.length === 4 && p.every((n) => Number.isInteger(n) && n >= 0 && n <= 255) ? p : null; };
export function isBlockedIp(addr: string): boolean {
  const a = addr.toLowerCase().trim();
  const p = v4(a);
  if (p) {
    const [x, y, z] = p;
    return x === 0 || x === 10 || x === 127 || (x === 100 && y >= 64 && y <= 127) || (x === 169 && y === 254) || (x === 172 && y >= 16 && y <= 31)
      || (x === 192 && y === 0 && (z === 0 || z === 2)) || (x === 192 && y === 168) || (x === 198 && (y === 18 || y === 19)) || (x === 198 && y === 51 && z === 100)
      || (x === 203 && y === 0 && z === 113) || x >= 224;
  }
  if (!a.includes(":")) return true;                       // not an address at all: refuse
  const mapped = /^(?:::ffff:|64:ff9b::)(\d+\.\d+\.\d+\.\d+)$/.exec(a);
  if (mapped) return isBlockedIp(mapped[1]);
  if (a === "::" || a.startsWith("::") || a.startsWith("fc") || a.startsWith("fd") || /^fe[89ab]/.test(a) || a.startsWith("ff") || a.startsWith("2001:db8") || a.startsWith("2002:") || a.startsWith("2001:0:") || a.startsWith("::ffff:") || a.startsWith("64:ff9b:")) return true;
  return false;
}

export type Resolve = (host: string) => Promise<string[] | null>;
// DoH A and AAAA lookup (Cloudflare resolver, constant URL). null = resolution failed, which the caller treats as a refusal.
export function dohAddresses(fetchFn: typeof fetch): Resolve {
  return async (host) => {
    const out: string[] = [];
    for (const type of ["A", "AAAA"]) {
      try {
        const r = await fetchFn(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(3000) });
        if (!r.ok) return null;
        const j: any = await r.json();
        for (const x of j?.Answer ?? []) if (x?.type === (type === "A" ? 1 : 28) && typeof x.data === "string") out.push(x.data);
      } catch { return null; }
    }
    return out;
  };
}

export async function vetHost(url: URL, resolve?: Resolve): Promise<string | null> {
  if (!resolve) return null;
  const ans = await resolve(url.hostname);
  if (!ans || ans.length === 0) return "host_unresolvable";
  return ans.some(isBlockedIp) ? "host_not_allowed" : null;
}

const SECRET_RE = /(authorization|secret|password|token|api[_-]?key|private[_-]?key|clientsecret)("?\s*[:=]\s*"?)(?:(?:Bearer|Basic)\s+)?[^"\s,}&]+/gi;
export const redact = (s: string) => s.replace(SECRET_RE, "$1$2[redacted]").slice(0, 512);

// Reads at most `cap` bytes of the body and then cancels the stream, so a hostile PSA host cannot stream gigabytes into the Worker (rev-sec).
async function readCapped(r: Response, cap: number): Promise<string> {
  if (!r.body) return "";
  const rd = r.body.getReader(), chunks: Uint8Array[] = []; let n = 0;
  try { while (n < cap) { const { done, value } = await rd.read(); if (done || !value) break; chunks.push(value); n += value.length; } }
  finally { try { await rd.cancel(); } catch { /* already closed */ } }
  const all = new Uint8Array(Math.min(n, cap)); let o = 0;
  for (const c of chunks) { const take = c.subarray(0, Math.max(0, all.length - o)); all.set(take, o); o += take.length; }
  return new TextDecoder().decode(all);
}

// The ONLY place the psa layer touches the network. `fetchFn` is injected (tests pass a fake PSA server).
export function makeCall(fetchFn: typeof fetch, resolve?: Resolve, timeoutMs = 10_000): Call {
  return async (req): Promise<PsaHttpResult> => {
    const c = checkBaseUrl(req.url.split("?")[0]);
    if (!c.ok) return { ok: false, status: 0, snippet: "", networkError: c.code };
    const bad = await vetHost(c.url, resolve);
    if (bad) return { ok: false, status: 0, snippet: "", networkError: bad };
    try {
      const r = await fetchFn(req.url, { method: req.method, headers: { ...req.headers, "user-agent": UA }, body: req.body, redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
      let txt = "";
      try { txt = await readCapped(r, 65536); } catch { /* unreadable body */ }
      let json: any; try { json = txt ? JSON.parse(txt) : undefined; } catch { /* not json */ }
      const ra = Number(r.headers.get("retry-after"));
      const redirected = r.status >= 300 && r.status < 400;
      return { ok: r.status >= 200 && r.status < 300, status: r.status, json, snippet: redact(txt), retryAfterMs: Number.isFinite(ra) && ra > 0 ? Math.min(ra, 3600) * 1000 : undefined, networkError: redirected ? "redirect_refused" : undefined };
    } catch (e) {
      return { ok: false, status: 0, snippet: "", networkError: (e as Error)?.name === "TimeoutError" ? "timeout" : "network_error" };
    }
  };
}
