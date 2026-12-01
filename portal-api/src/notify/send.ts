// The ONLY file in src/notify that calls fetch. It posts one JSON body to a vetted destination and returns a small, redacted result.
// Rules (same as the shared outbound baseline of the architecture, section 2.5): redirect "manual" so a 3xx is a failure and never followed,
// a 10 second timeout, at most 64 KiB of the reply read, a 512 byte snippet with secrets masked, no cookies, a fixed User-Agent,
// and the destination URL never reaches an error message or a log (it can carry the secret).
export interface SendResult { ok: boolean; status: number; retry: boolean; retryAfterMs?: number; snippet: string; gone?: boolean }

const MAX_READ = 64 * 1024, MAX_SNIPPET = 512, TIMEOUT_MS = 10_000;

export function redact(s: string): string {
  return s
    .replace(/bot\d{5,}:[A-Za-z0-9_-]{20,}/g, "bot[token]")
    .replace(/\b\d{5,}:[A-Za-z0-9_-]{30,}\b/g, "[token]")
    .replace(/https?:\/\/[^\s"'<>]+/g, "[url]")
    .replace(/\b(tsl1|tk_|whsec_|xox[a-z]-|ss_)[A-Za-z0-9._-]*/g, "[secret]")
    .replace(/\b[A-Za-z0-9_-]{32,}\b/g, "[secret]");
}

async function readCapped(res: Response): Promise<string> {
  try {
    const rd = res.body?.getReader();
    if (!rd) return (await res.text()).slice(0, MAX_READ);
    let out = "", n = 0;
    const dec = new TextDecoder();
    for (;;) {
      const { done, value } = await rd.read();
      if (done || !value) break;
      n += value.length; out += dec.decode(value, { stream: true });
      if (n >= MAX_READ) { await rd.cancel().catch(() => undefined); break; }
    }
    return out.slice(0, MAX_READ);
  } catch { return ""; }
}

export async function postJson(fetchFn: typeof fetch, url: string, body: unknown, headers: Record<string, string> = {}): Promise<SendResult> {
  let res: Response;
  try {
    res = await fetchFn(url, {
      method: "POST", redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS), credentials: "omit",
      headers: { "content-type": "application/json", "user-agent": "TITANOS-Integrations/1", ...headers }, body: JSON.stringify(body),
    });
  } catch { return { ok: false, status: 0, retry: true, snippet: "unreachable" }; }   // the thrown error can carry the URL, so it is dropped
  const status = res.status;
  const snippet = redact(await readCapped(res)).slice(0, MAX_SNIPPET);
  if (status >= 200 && status < 300) return { ok: true, status, retry: false, snippet };
  if (status >= 300 && status < 400) return { ok: false, status, retry: false, snippet: "redirect_refused" };   // never followed; a moved hook needs the owner to fix it
  const ra = Number(res.headers.get("retry-after"));
  const retryAfterMs = Number.isFinite(ra) && ra > 0 ? Math.min(ra, 3600) * 1000 : undefined;
  if (status === 404 || status === 410) return { ok: false, status, retry: false, snippet, gone: true };   // the hook was deleted on their side
  if (status === 401 || status === 403) return { ok: false, status, retry: false, snippet, gone: true };   // revoked or wrong token: retrying cannot fix it
  if (status === 429 || status >= 500 || status === 408) return { ok: false, status, retry: true, retryAfterMs, snippet };
  return { ok: false, status, retry: false, snippet };                                                      // other 4xx: the payload was refused; a retry sends the same payload
}
