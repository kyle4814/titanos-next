// IP allow-list matching for keys v2. A leaf module (no imports) so service.ts, agent/mcp.ts and api/principal.ts can all use it without an import cycle.
// IPv4 address or a/b CIDR, or an exact IPv6 literal (compared as lower case text). Anything else is not a valid allow-list entry.
const v4 = (s: string): number | undefined => { const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s); if (!m) return undefined; const p = m.slice(1).map(Number); return p.some((x) => x > 255) ? undefined : ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0; };
export function validIpEntry(e: string): boolean {
  const [a, bits, extra] = e.split("/");
  if (extra !== undefined) return false;
  if (v4(a) !== undefined) return bits === undefined || (/^\d{1,2}$/.test(bits) && Number(bits) <= 32);
  return bits === undefined && /^[0-9a-f:]{2,39}$/i.test(a) && a.includes(":");
}
export function ipAllowed(ip: string | undefined, list: readonly string[]): boolean {
  if (!ip) return false;   // a key restricted to addresses never works from an unknown address
  const x = v4(ip);
  for (const e of list) {
    const [a, bits] = e.split("/");
    if (x !== undefined && v4(a) !== undefined) {
      const n = bits === undefined ? 32 : Number(bits), mask = n === 0 ? 0 : (0xffffffff << (32 - n)) >>> 0;
      if (((x & mask) >>> 0) === ((v4(a)! & mask) >>> 0)) return true;
    } else if (x === undefined && a.toLowerCase() === ip.toLowerCase()) return true;
  }
  return false;
}
