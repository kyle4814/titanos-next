// URL guard for customer-supplied notifier destinations. Two layers: the generic outbound rules (https, 443 or 8443, no userinfo, no IP
// literals, no private suffixes) AND a per-vendor host allow-list, so a notifier can only ever talk to the vendor it claims to be.
// The Telegram host is a constant: the customer supplies a bot token and chat id, never a URL.
import type { NotifierKind } from "./types.ts";

export class GuardError extends Error { code: string; constructor(code: string) { super(code); this.code = code; } }

const SUFFIX_BLOCK = [/\.local$/, /\.localhost$/, /\.internal$/, /\.lan$/, /\.home\.arpa$/, /(^|\.)titanos\.tech$/];
const NAME_BLOCK = new Set(["localhost", "metadata.google.internal"]);

// Vendor allow-lists. A "*." entry matches any subdomain (one or more labels). Teams Workflows URLs live on logic.azure.com or the
// Power Platform API host; the retired Office 365 connector host (webhook.office.com) is kept so an old URL gets a clear refusal
// from Microsoft rather than ours, and the docs only describe the Workflows route.
export const VENDOR_HOSTS: Record<Exclude<NotifierKind, "telegram" | "email">, { hosts: string[]; path: RegExp }> = {
  slack: { hosts: ["hooks.slack.com"], path: /^\/services\/T[A-Z0-9]{2,}\/B[A-Z0-9]{2,}\/[A-Za-z0-9]{16,64}$/ },
  discord: { hosts: ["discord.com", "ptb.discord.com", "canary.discord.com", "discordapp.com"], path: /^\/api\/webhooks\/\d{5,25}\/[A-Za-z0-9_-]{16,128}$/ },
  teams: { hosts: ["*.logic.azure.com", "*.webhook.office.com", "*.api.powerplatform.com"], path: /^\/[A-Za-z0-9._~!$&'()*+,;=:@%\/-]{4,1500}$/ },
};

const hostOk = (host: string, list: string[]) => list.some((p) => (p.startsWith("*.") ? host.endsWith(p.slice(1)) && host.length > p.length - 1 : host === p));

// IPv4 spellings and any IPv6 literal are refused outright: no notifier host is ever an address.
function looksLikeIp(host: string): boolean {
  if (host.includes(":") || host.startsWith("[")) return true;
  if (/^[0-9.]+$/.test(host)) return true;                    // dotted, decimal, short forms
  if (/^0x[0-9a-f]+(\.|$)/i.test(host) || /(^|\.)0x[0-9a-f]+(\.|$)/i.test(host)) return true;   // hex forms
  return false;
}
export function isPrivateIp(ip: string): boolean {
  const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])];
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224;
  }
  const s = ip.toLowerCase();
  if (s === "::" || s === "::1" || s.startsWith("fe8") || s.startsWith("fe9") || s.startsWith("fea") || s.startsWith("feb") || /^f[cd]/.test(s) || s.startsWith("ff") || s.startsWith("2001:db8")) return true;
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(s);
  return mapped ? isPrivateIp(mapped[1]) : false;
}

// Throws GuardError(code) on any refusal; returns the normalised URL string. `extra` is the optional sovereign-cloud host list.
export function checkWebhookUrl(kind: Exclude<NotifierKind, "telegram" | "email">, raw: unknown, extra: string[] = []): string {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > 2048) throw new GuardError("invalid_url");
  if (/[\u0000-\u001f\u007f\s]/.test(raw)) throw new GuardError("invalid_url");
  let u: URL;
  try { u = new URL(raw); } catch { throw new GuardError("invalid_url"); }
  if (u.protocol !== "https:") throw new GuardError("url_not_https");
  if (u.username || u.password) throw new GuardError("url_userinfo");
  if (u.hash) throw new GuardError("url_fragment");
  if (u.search && kind !== "teams") throw new GuardError("url_query");        // Slack and Discord hooks carry no query; Teams Workflows URLs always do
  if (u.port && u.port !== "443" && u.port !== "8443") throw new GuardError("url_port");
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  if (!host || !host.includes(".") || looksLikeIp(host)) throw new GuardError("url_host");
  if (NAME_BLOCK.has(host) || SUFFIX_BLOCK.some((r) => r.test(host))) throw new GuardError("url_host");
  const v = VENDOR_HOSTS[kind];
  if (!hostOk(host, [...v.hosts, ...extra.map((x) => x.toLowerCase())])) throw new GuardError("url_host_not_" + kind);
  if (!v.path.test(u.pathname)) throw new GuardError("url_path_not_" + kind);
  return u.toString();
}

// Optional second layer: every address the host resolves to must be public. A failed resolution refuses (fail closed).
export async function assertPublicResolution(host: string, resolve: (h: string) => Promise<string[]>): Promise<void> {
  let ips: string[];
  try { ips = await resolve(host); } catch { throw new GuardError("resolve_failed"); }
  if (!ips.length) throw new GuardError("resolve_failed");
  if (ips.some(isPrivateIp)) throw new GuardError("resolved_private");
}
