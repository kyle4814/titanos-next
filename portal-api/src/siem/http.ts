// The ONLY place in src/siem that calls fetch (a source scan test pins this). Redirects are never followed, 10 s timeout,
// at most 64 KiB of the response is read, no cookies, fixed User-Agent. Tests inject their own SiemHttp instead.
import type { HttpResult, SiemHttp } from "./types.ts";
import type { HostResolver } from "./urlguard.ts";

export const realHttp: SiemHttp = async (url, init) => {
  const res = await fetch(url, { method: init.method, headers: { ...init.headers, "user-agent": "TITANOS-Integrations/1" }, body: init.body, redirect: "manual", signal: AbortSignal.timeout(10_000), credentials: "omit" } as RequestInit);
  const reader = res.body?.getReader();
  let body = "", got = 0;
  if (reader) {
    const dec = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      got += value.length;
      body += dec.decode(value, { stream: true });
      if (got >= 65_536) { try { await reader.cancel(); } catch { /* ignore */ } break; }
    }
  }
  return { status: res.status, body: body.slice(0, 65_536) } as HttpResult;
};

// DNS over HTTPS (JSON), A and AAAA. Used before each push so a name that points at a private address is refused.
export const dohResolver = (http: SiemHttp = realHttp): HostResolver => async (host) => {
  const out: string[] = [];
  for (const type of ["A", "AAAA"]) {
    const r = await http(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, { method: "GET", headers: { accept: "application/dns-json" } });
    if (r.status !== 200) throw new Error("doh_failed");
    const j = JSON.parse(r.body);
    for (const a of j.Answer ?? []) if (a && (a.type === 1 || a.type === 28) && typeof a.data === "string") out.push(a.data);
  }
  return out;
};
