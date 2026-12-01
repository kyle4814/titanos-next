// Outbound request safety for customer-supplied URLs (docs/INTEGRATIONS_ARCHITECTURE.md section 2.5). Every webhook delivery goes
// through safePost() and nothing else in src/webhooks calls fetch with a customer URL (test/webhooks_safe_fetch.test.ts scans for it).
// Rules: https only, port 443 or 8443, no userinfo, no fragment, no IP literal in ANY spelling, no internal-looking hostname, DNS answers
// vetted against the blocked ranges at creation AND before every send, redirects are never followed, 10 s timeout, 64 KiB read cap,
// 512 byte redacted snippet. Residual risk, stated plainly: a Worker cannot pin the socket to the vetted IP, so DNS rebinding between
// the check and the connect is narrowed, not removed. The platform does not route a Worker fetch to private networks, so this is
// defence in depth and the response handling below keeps it from becoming a read oracle.

export const MAX_URL = 2048;
export const SEND_TIMEOUT_MS = 10_000;
export const READ_CAP = 64 * 1024;
export const SNIPPET_MAX = 512;
const ALLOWED_PORTS = new Set(["", "443", "8443"]);

export type UrlCheck = { ok: true; url: URL; host: string } | { ok: false; reason: string };

// Loose IPv4 as a browser or libc would read it: 1 to 4 parts, each decimal, 0x hex or 0 octal, the last part filling the rest.
export function parseIpv4Loose(host: string): number | null {
  const parts = host.split(".");
  if (parts.length < 1 || parts.length > 4) return null;
  const nums: number[] = [];
  for (const p of parts) {
    if (p === "") return null;
    let n: number;
    if (/^0x[0-9a-f]*$/i.test(p)) n = p.length === 2 ? 0 : parseInt(p.slice(2), 16);
    else if (/^0[0-7]+$/.test(p)) n = parseInt(p, 8);
    else if (/^(0|[1-9][0-9]*)$/.test(p)) n = parseInt(p, 10);
    else return null;
    if (!Number.isFinite(n) || n < 0) return null;
    nums.push(n);
  }
  const last = nums[nums.length - 1];
  const head = nums.slice(0, -1);
  if (head.some((n) => n > 255)) return null;
  const room = 256 ** (4 - head.length);
  if (last >= room) return null;
  let v = last;
  head.forEach((n, i) => { v += n * 256 ** (3 - i); });
  return v;
}

// The IPv4 ranges a webhook must never reach, as [network, prefix length].
const V4_BLOCKED: [string, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24],
  ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
];
const v4num = (s: string) => parseIpv4Loose(s) as number;
export function blockedV4(n: number): boolean {
  for (const [net, bits] of V4_BLOCKED) {
    const base = v4num(net), size = 2 ** (32 - bits);
    if (n >= base && n < base + size) return true;
  }
  return false;
}
// Eight 16-bit groups, or null when the text is not an IPv6 address. Accepts :: and a dotted IPv4 tail.
export function parseIpv6(s: string): number[] | null {
  let t = s.toLowerCase();
  if (t.startsWith("[") && t.endsWith("]")) t = t.slice(1, -1);
  const zone = t.indexOf("%"); if (zone >= 0) t = t.slice(0, zone);
  if (!/^[0-9a-f:.]+$/.test(t) || !t.includes(":")) return null;
  let tail: number[] = [];
  const m = /(\d+\.\d+\.\d+\.\d+)$/.exec(t);
  if (m) {
    const v = parseIpv4Loose(m[1]); if (v === null) return null;
    tail = [Math.floor(v / 65536), v % 65536]; t = t.slice(0, -m[1].length) + "0:0";
  }
  const dbl = t.split("::");
  if (dbl.length > 2) return null;
  const grp = (x: string) => (x === "" ? [] : x.split(":"));
  const a = grp(dbl[0]), b = dbl.length === 2 ? grp(dbl[1]) : [];
  if (dbl.length === 1 && a.length !== 8) return null;
  if (dbl.length === 2 && a.length + b.length > 7) return null;
  const all = dbl.length === 1 ? a : [...a, ...Array(8 - a.length - b.length).fill("0"), ...b];
  if (all.length !== 8 || !all.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return null;
  const out = all.map((g) => parseInt(g, 16));
  if (tail.length) { out[6] = tail[0]; out[7] = tail[1]; }
  return out;
}
export function blockedV6(g: number[]): boolean {
  const zeros = (from: number, to: number) => g.slice(from, to).every((x) => x === 0);
  const emb = (i: number) => g[i] * 65536 + g[i + 1];
  if (zeros(0, 8)) return true;                                   // ::
  if (zeros(0, 7) && g[7] === 1) return true;                     // ::1
  if (zeros(0, 5) && g[5] === 0) return true;                     // ::a.b.c.d IPv4-compatible (deprecated): never a real receiver
  if (zeros(0, 5) && g[5] === 0xffff) return blockedV4(emb(6));   // ::ffff:a.b.c.d IPv4-mapped
  if (g[0] === 0x64 && g[1] === 0xff9b) return g[2] !== 0 || !zeros(2, 6) || blockedV4(emb(6));   // NAT64 64:ff9b::/96 (and the local-use /48)
  if (g[0] === 0x2002) return blockedV4(emb(1));                  // 6to4 embeds the IPv4 in groups 1 and 2
  if (g[0] === 0x2001 && g[1] === 0) return true;                 // Teredo
  if (g[0] === 0x2001 && g[1] === 0xdb8) return true;             // documentation
  if ((g[0] & 0xfe00) === 0xfc00) return true;                    // fc00::/7 unique local
  if ((g[0] & 0xffc0) === 0xfe80 || (g[0] & 0xffc0) === 0xfec0) return true;   // link-local, site-local
  if ((g[0] & 0xff00) === 0xff00) return true;                    // multicast
  if (g[0] === 0x100 && zeros(1, 4)) return true;                 // 100::/64 discard
  return false;
}
// True when `ip` (an address text from a DNS answer) is in a blocked range. Anything unparseable is treated as blocked.
export function blockedIp(ip: string): boolean {
  if (ip.includes(":")) { const g = parseIpv6(ip); return g === null ? true : blockedV6(g); }
  const n = parseIpv4Loose(ip);
  return n === null ? true : blockedV4(n);
}

const BAD_SUFFIX = [".localhost", ".local", ".internal", ".lan", ".home.arpa", ".intranet", ".corp", ".private"];
export function parseWebhookUrl(raw: unknown): UrlCheck {
  if (typeof raw !== "string" || raw.length === 0) return { ok: false, reason: "invalid_url" };
  if (raw.length > MAX_URL) return { ok: false, reason: "url_too_long" };
  if (/[\s\u0000-\u001f\u007f\\]/.test(raw)) return { ok: false, reason: "invalid_url" };
  if (raw.includes("#")) return { ok: false, reason: "url_fragment" };
  let u: URL;
  try { u = new URL(raw); } catch { return { ok: false, reason: "invalid_url" }; }
  if (u.protocol !== "https:") return { ok: false, reason: "https_required" };
  if (u.username || u.password || /^https:\/\/[^/?]*@/i.test(raw)) return { ok: false, reason: "url_userinfo" };
  if (!ALLOWED_PORTS.has(u.port)) return { ok: false, reason: "port_not_allowed" };
  let host = u.hostname.toLowerCase();
  while (host.endsWith(".")) host = host.slice(0, -1);
  if (!host) return { ok: false, reason: "invalid_url" };
  if (host.startsWith("[") || host.includes(":")) return { ok: false, reason: "ip_literal" };
  if (parseIpv4Loose(host) !== null) return { ok: false, reason: "ip_literal" };
  const last = host.slice(host.lastIndexOf(".") + 1);
  if (/^(0x[0-9a-f]*|[0-9]+)$/i.test(last)) return { ok: false, reason: "ip_literal" };
  if (!/^[a-z0-9.-]+$/.test(host) || host.includes("..") || host.startsWith("-") || host.startsWith(".")) return { ok: false, reason: "invalid_host" };
  if (!host.includes(".")) return { ok: false, reason: "host_not_public" };
  if (host === "localhost" || host === "metadata.google.internal" || host === "titanos.tech" || host.endsWith(".titanos.tech") || BAD_SUFFIX.some((s) => host.endsWith(s))) return { ok: false, reason: "host_not_public" };
  if (host.split(".").some((l) => l.length > 63 || l === "")) return { ok: false, reason: "invalid_host" };
  return { ok: true, url: u, host };
}

export type HostResolver = (host: string) => Promise<string[]>;
// Default resolver: Cloudflare DNS-over-HTTPS, A and AAAA, 3 s each. Same passive public-record lookup dns.ts already makes.
export function dohAddresses(fetchFn: typeof fetch = fetch): HostResolver {
  const one = async (host: string, type: "A" | "AAAA") => {
    const r = await fetchFn(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(3000) });
    if (!r.ok) throw new Error(`doh_${r.status}`);
    const j = (await r.json()) as { Status?: number; Answer?: { type: number; data: string }[] };
    if (j.Status !== undefined && j.Status !== 0) return [];
    return (j.Answer ?? []).filter((a) => a.type === (type === "A" ? 1 : 28)).map((a) => a.data);
  };
  return async (host) => { const [a, b] = await Promise.all([one(host, "A"), one(host, "AAAA")]); return [...a, ...b]; };
}
export type HostCheck = { ok: true; addresses: string[] } | { ok: false; reason: "dns_failed" | "blocked_address" };
export async function vetHost(host: string, resolve: HostResolver): Promise<HostCheck> {
  let addrs: string[];
  try { addrs = await resolve(host); } catch { return { ok: false, reason: "dns_failed" }; }
  if (!Array.isArray(addrs) || addrs.length === 0) return { ok: false, reason: "dns_failed" };
  if (addrs.some((a) => typeof a !== "string" || blockedIp(a))) return { ok: false, reason: "blocked_address" };   // ANY blocked answer refuses
  return { ok: true, addresses: addrs };
}

// Obvious secrets removed from anything stored from a receiver's answer.
const REDACT = /(whsec_|tk_|ss_|ll_|pr_|su_|sk_(?:live|test)_|rk_(?:live|test)_|tsl1\.)[A-Za-z0-9_.+/=-]+|Bearer\s+[A-Za-z0-9._~+/=-]+/g;
export function redactSnippet(s: string): string {
  const clean = s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ").replace(REDACT, "[redacted]");
  const enc = new TextEncoder().encode(clean);
  return enc.length <= SNIPPET_MAX ? clean : new TextDecoder().decode(enc.slice(0, SNIPPET_MAX)).replace(/�$/, "");
}
async function readCapped(res: Response, cap: number): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader(); const chunks: Uint8Array[] = []; let n = 0;
  try {
    while (n < cap) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      chunks.push(value); n += value.length;
    }
  } finally { try { await reader.cancel(); } catch { /* already closed */ } }
  const all = new Uint8Array(Math.min(n, cap)); let o = 0;
  for (const c of chunks) { const take = c.subarray(0, Math.max(0, all.length - o)); all.set(take, o); o += take.length; }
  return new TextDecoder().decode(all);
}

export interface SendResult { ok: boolean; status?: number; error?: string; snippet: string; retryAfterSec?: number; ms: number }
export interface SendDeps { fetchFn: typeof fetch; resolve: HostResolver }
// The ONE function that sends to a customer URL. Re-validates the URL and re-resolves the host on every call (also on replay).
export async function safePost(deps: SendDeps, rawUrl: string, headers: Record<string, string>, body: string, now: () => number = Date.now): Promise<SendResult> {
  const t0 = now();
  const done = (r: Omit<SendResult, "ms">): SendResult => ({ ...r, ms: Math.max(0, now() - t0) });
  const chk = parseWebhookUrl(rawUrl);
  if (!chk.ok) return done({ ok: false, error: chk.reason, snippet: "" });
  const vet = await vetHost(chk.host, deps.resolve);
  if (!vet.ok) return done({ ok: false, error: vet.reason, snippet: "" });
  let res: Response;
  try {
    res = await deps.fetchFn(chk.url.toString(), { method: "POST", headers: { ...headers, "user-agent": "TITANOS-Integrations/1" }, body, redirect: "manual", credentials: "omit", signal: AbortSignal.timeout(SEND_TIMEOUT_MS) } as RequestInit);
  } catch (e) {
    const name = (e as { name?: string })?.name;
    return done({ ok: false, error: name === "TimeoutError" || name === "AbortError" ? "timeout" : "network_error", snippet: "" });
  }
  let snippet = "";
  try { snippet = redactSnippet(await readCapped(res, READ_CAP)); } catch { snippet = ""; }
  const ra = Number(res.headers.get("retry-after"));
  const retryAfterSec = Number.isFinite(ra) && ra > 0 ? Math.min(3600, Math.floor(ra)) : undefined;
  if (res.status >= 200 && res.status < 300) return done({ ok: true, status: res.status, snippet });
  if (res.status >= 300 && res.status < 400) return done({ ok: false, status: res.status, error: "redirect_not_followed", snippet: "" });   // never followed, so a Location to a private address is never contacted
  return done({ ok: false, status: res.status, error: `http_${res.status}`, snippet, retryAfterSec });
}
