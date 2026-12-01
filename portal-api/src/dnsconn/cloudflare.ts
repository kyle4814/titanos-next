// Cloudflare DNS writer behind owner consent (lane dns). CloudflareZone is one more DnsWriter: the owner engine and its proof loop are unchanged.
// Only TXT and MX records are ever read or written (the record type is fixed in this file, never taken from input). The owner's scoped token
// (Zone:DNS:Edit + Zone:Zone:Read) is passed in per call and never stored, logged or echoed here. The host is a constant; ids are validated.
import type { DnsWriter } from "../owner/dnsw.ts";

export const CF_API = "https://api.cloudflare.com/client/v4";
const TIMEOUT_MS = 8000;
export class CfError extends Error { code: string; status: number; constructor(code: string, status = 0) { super(code); this.code = code; this.status = status; } }
export interface CfRecord { id: string; type: string; name: string; content: string; priority?: number; ttl?: number }

const isId = (s: unknown): s is string => typeof s === "string" && /^[a-f0-9]{32}$/.test(s);

// Cloudflare presents TXT content in quotes, long values as `"chunk1" "chunk2"` (255 bytes each). Join the chunks back into one value.
export function parseTxtContent(c: string): string {
  const t = c.trim();
  if (!t.startsWith('"')) return t;
  const parts = [...t.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1].replace(/\\(["\\])/g, "$1"));
  return parts.length ? parts.join("") : t;
}
// Values over 255 characters must be sent as quoted 255-character chunks; shorter values go as they are.
export function formatTxtContent(v: string): string {
  if (v.length <= 255) return v;
  const chunks = v.match(/.{1,255}/gs) ?? [v];
  return chunks.map((c) => `"${c.replace(/(["\\])/g, "\\$1")}"`).join(" ");
}
const stripDot = (n: string) => n.toLowerCase().replace(/\.$/, "");

export class CloudflareClient {
  private token: string; private fetchFn: typeof fetch;
  constructor(token: string, fetchFn: typeof fetch = fetch) { this.token = token; this.fetchFn = fetchFn; }
  private async call<T>(method: string, path: string, body?: unknown): Promise<T> {
    let res: Response;
    try {
      res = await this.fetchFn(CF_API + path, {
        method, redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { authorization: `Bearer ${this.token}`, ...(body === undefined ? {} : { "content-type": "application/json" }) },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch { throw new CfError("cloudflare_unreachable"); }
    if (res.status === 401 || res.status === 403) throw new CfError("token_rejected", res.status);
    let j: { success?: boolean; result?: T; errors?: { code?: number }[] } | undefined;
    try { j = (await res.json()) as typeof j; } catch { throw new CfError("cloudflare_bad_response", res.status); }
    if (!res.ok || !j || j.success === false) throw new CfError(`cloudflare_error_${j?.errors?.[0]?.code ?? res.status}`, res.status);
    return j.result as T;
  }
  /** GET /user/tokens/verify: proves the token is a live, active token. Says nothing about which zones it can reach. */
  async verifyToken(): Promise<boolean> {
    const r = await this.call<{ status?: string }>("GET", "/user/tokens/verify");
    return r?.status === "active";
  }
  /** The zone id for the domain or its nearest parent the token can see (needs Zone:Zone:Read). */
  async zoneIdFor(domain: string): Promise<string | undefined> {
    const labels = stripDot(domain).split(".");
    for (let i = 0; i <= labels.length - 2; i++) {
      const name = labels.slice(i).join(".");
      const r = await this.call<{ id: string; name: string }[]>("GET", `/zones?name=${encodeURIComponent(name)}&per_page=5`);
      const z = (r ?? []).find((x) => stripDot(x.name) === name && isId(x.id));
      if (z) return z.id;
    }
    return undefined;
  }
  async list(zoneId: string, type: "TXT" | "MX", name: string): Promise<CfRecord[]> {
    if (!isId(zoneId)) throw new CfError("bad_zone_id");
    const r = await this.call<CfRecord[]>("GET", `/zones/${zoneId}/dns_records?type=${type}&name=${encodeURIComponent(stripDot(name))}&per_page=100`);
    return (r ?? []).filter((x) => x.type === type && stripDot(x.name) === stripDot(name) && isId(x.id));
  }
  async create(zoneId: string, rec: { type: "TXT" | "MX"; name: string; content: string; priority?: number }): Promise<void> {
    await this.call("POST", `/zones/${zoneId}/dns_records`, { ...rec, ttl: 1 });
  }
  async update(zoneId: string, id: string, rec: { type: "TXT" | "MX"; name: string; content: string; priority?: number }): Promise<void> {
    if (!isId(id)) throw new CfError("bad_record_id");
    await this.call("PUT", `/zones/${zoneId}/dns_records/${id}`, { ...rec, ttl: 1 });
  }
  async remove(zoneId: string, id: string): Promise<void> {
    if (!isId(id)) throw new CfError("bad_record_id");
    await this.call("DELETE", `/zones/${zoneId}/dns_records/${id}`);
  }
}

// Minimal diff for "replace the whole set at this name": keep equal values untouched, turn leftovers into updates, then creates, then deletes.
export function diffSet<T extends { id: string }>(existing: T[], valueOf: (r: T) => string, want: string[]) {
  const left = [...want]; const unmatched: T[] = [];
  for (const r of existing) { const i = left.indexOf(valueOf(r)); if (i >= 0) left.splice(i, 1); else unmatched.push(r); }
  const updates: { rec: T; value: string }[] = [];
  while (unmatched.length && left.length) updates.push({ rec: unmatched.shift()!, value: left.shift()! });
  return { updates, creates: left, deletes: unmatched };
}

export class CloudflareZone implements DnsWriter {
  private cf: CloudflareClient; private zoneId: string;
  constructor(cf: CloudflareClient, zoneId: string) { this.cf = cf; this.zoneId = zoneId; }
  async getTxt(name: string): Promise<string[]> { return (await this.cf.list(this.zoneId, "TXT", name)).map((r) => parseTxtContent(r.content)); }
  async setTxt(name: string, values: string[]): Promise<void> {
    const ex = await this.cf.list(this.zoneId, "TXT", name);
    const d = diffSet(ex, (r) => parseTxtContent(r.content), values);
    for (const u of d.updates) await this.cf.update(this.zoneId, u.rec.id, { type: "TXT", name, content: formatTxtContent(u.value) });
    for (const v of d.creates) await this.cf.create(this.zoneId, { type: "TXT", name, content: formatTxtContent(v) });
    for (const r of d.deletes) await this.cf.remove(this.zoneId, r.id);
    const now = (await this.getTxt(name)).map((x) => x).sort();   // confirm by reading back: the zone must hold exactly what we meant
    if (JSON.stringify(now) !== JSON.stringify([...values].sort())) throw new CfError("readback_mismatch");
  }
  async getMx(name: string): Promise<string[]> { return (await this.cf.list(this.zoneId, "MX", name)).map((r) => `${r.priority ?? 0} ${r.content}`); }
  async setMx(name: string, values: string[]): Promise<void> {
    const parse = (v: string) => { const m = /^(\d{1,5})\s+(\S+)$/.exec(v.trim()); if (!m) throw new CfError("bad_mx_value"); return { priority: Number(m[1]), content: m[2] }; };
    const want = values.map((v) => { const p = parse(v); return `${p.priority} ${p.content}`; });
    const ex = await this.cf.list(this.zoneId, "MX", name);
    const d = diffSet(ex, (r) => `${r.priority ?? 0} ${r.content}`, want);
    for (const u of d.updates) await this.cf.update(this.zoneId, u.rec.id, { type: "MX", name, ...parse(u.value) });
    for (const v of d.creates) await this.cf.create(this.zoneId, { type: "MX", name, ...parse(v) });
    for (const r of d.deletes) await this.cf.remove(this.zoneId, r.id);
    const now = (await this.getMx(name)).sort();
    if (JSON.stringify(now) !== JSON.stringify([...want].sort())) throw new CfError("readback_mismatch");
  }
  async setDs(): Promise<void> { throw new CfError("ds_is_registrar_side"); }   // DS lives at the registrar for most customers: a guided step, never written here
}
