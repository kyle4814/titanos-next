// Destination URL guard for SIEM push. Mirrors docs/INTEGRATIONS_ARCHITECTURE.md section 2.5 for the pieces that can be
// checked without the network. The shared src/net/safe_fetch.ts belongs to lane L01 and is not in the tree yet; when it lands,
// http.ts switches to it and this file keeps only the SIEM-specific host rules.
export class GuardError extends Error { code: string; constructor(code: string) { super(code); this.code = code; } }

const BAD_SUFFIX = [".localhost", ".local", ".internal", ".lan", ".home.arpa", ".titanos.tech"];
const BAD_EXACT = new Set(["localhost", "titanos.tech", "metadata.google.internal"]);

export function parseDestinationUrl(raw: unknown, o: { ports?: number[]; hostSuffix?: string; allowQuery?: boolean; allowPath?: boolean } = {}): URL {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > 2048) throw new GuardError("invalid_url");
  if (/[\u0000- \u007f]/.test(raw.trim()) ) throw new GuardError("invalid_url");
  let u: URL;
  try { u = new URL(raw.trim()); } catch { throw new GuardError("invalid_url"); }
  if (u.protocol !== "https:") throw new GuardError("https_required");
  if (u.username || u.password) throw new GuardError("userinfo_not_allowed");
  if (u.hash) throw new GuardError("fragment_not_allowed");
  const ports = o.ports ?? [443, 8443];
  const port = u.port === "" ? 443 : Number(u.port);
  if (!ports.includes(port)) throw new GuardError("port_not_allowed");
  let host = u.hostname.toLowerCase().replace(/\.$/, "");
  if (!host || host.startsWith("[") || host.includes(":")) throw new GuardError("ip_literal_not_allowed");    // every IPv6 spelling
  if (BAD_EXACT.has(host) || BAD_SUFFIX.some((s) => host.endsWith(s))) throw new GuardError("host_not_allowed");
  const labels = host.split(".");
  if (labels.length < 2) throw new GuardError("host_not_allowed");                                          // single label
  // WHATWG URL already rewrites decimal, hex and octal IPv4 to dotted form; a public name always ends in an alphabetic TLD.
  if (!/^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/.test(labels[labels.length - 1])) throw new GuardError("ip_literal_not_allowed");
  if (labels.some((l) => !/^[a-z0-9_]([a-z0-9_-]{0,61}[a-z0-9_])?$/.test(l))) throw new GuardError("host_not_allowed");
  if (o.hostSuffix && !host.endsWith(o.hostSuffix)) throw new GuardError("host_not_allowed");
  if (!o.allowQuery && u.search) throw new GuardError("query_not_allowed");
  if (!o.allowPath && u.pathname !== "/" && u.pathname !== "") throw new GuardError("path_not_allowed");
  return u;
}

const v4 = (s: string): number[] | null => { const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s); return m ? m.slice(1).map(Number) : null; };
const inCidr = (a: number[], b: number[], bits: number) => {
  const x = ((a[0] << 24) | (a[1] << 16) | (a[2] << 8) | a[3]) >>> 0, y = ((b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3]) >>> 0;
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  return (x & mask) === (y & mask);
};
const BLOCKED_V4: [number[], number][] = [[[0,0,0,0],8],[[10,0,0,0],8],[[100,64,0,0],10],[[127,0,0,0],8],[[169,254,0,0],16],[[172,16,0,0],12],[[192,0,0,0],24],[[192,0,2,0],24],[[192,168,0,0],16],[[198,18,0,0],15],[[198,51,100,0],24],[[203,0,113,0],24],[[224,0,0,0],4],[[240,0,0,0],4]];
// True when an address (from DNS resolution) must never be contacted. IPv6 is conservative: only global unicast 2000::/3 passes,
// minus the documentation range and the transition prefixes that wrap an IPv4 address (6to4, Teredo, NAT64, mapped).
export function isBlockedIp(ip: string): boolean {
  const s = ip.trim().toLowerCase();
  const a = v4(s);
  if (a) return a.some((n) => n > 255) || BLOCKED_V4.some(([b, bits]) => inCidr(a, b, bits));
  if (!s.includes(":")) return true;
  if (s.startsWith("::ffff:") || s.startsWith("64:ff9b:") || s.startsWith("2002:") || s.startsWith("2001:0:") || s.startsWith("2001:db8")) return true;
  return !/^[23]/.test(s);   // 2000::/3 starts with hex digit 2 or 3
}
export type HostResolver = (host: string) => Promise<string[]>;
export async function assertResolvesPublic(resolve: HostResolver, host: string): Promise<void> {
  let ips: string[];
  try { ips = await resolve(host); } catch { throw new GuardError("dns_failed"); }
  if (!ips.length) throw new GuardError("dns_failed");
  if (ips.some(isBlockedIp)) throw new GuardError("host_resolves_private");
}
