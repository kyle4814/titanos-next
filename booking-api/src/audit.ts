// POST /audit: free-audit form handler. Validates, honeypot, per-IP rate limit,
// stores the request in KV (AUDITS) with a timestamp, then calls notify (Telegram).
// notify is injected so this lane does not depend on the notify module's file layout.

export interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}

export interface AuditEnv {
  AUDITS: KV;
  RATE?: KV; // optional separate namespace; falls back to AUDITS with a "rl:" prefix
}

export interface AuditRecord {
  id: string;
  url: string;
  name: string;
  email: string;
  business_type: string;
  message: string;
  created_at: string;
}

export type NotifyFn = (
  env: unknown,
  event: { kind: "audit"; record: AuditRecord },
) => Promise<unknown>;

export interface AuditDeps {
  notify: NotifyFn;
  now?: () => number;
  randomId?: () => string;
}

export const AUDIT_LIMITS = {
  maxBodyBytes: 8 * 1024,
  name: 100,
  email: 254,
  url: 300,
  businessType: 100,
  message: 2000,
  perIpPerHour: 5,
  rateTtlSeconds: 3600,
};

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function str(v: unknown): string | null {
  return typeof v === "string" ? v.trim() : null;
}

function stripControl(s: string): string {
  // eslint-disable-next-line no-control-regex
  return s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
}

export function normaliseSiteUrl(raw: string): string | null {
  let s = raw.trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (u.username || u.password) return null;
    if (!u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function validateAudit(
  body: unknown,
): { ok: true; value: Omit<AuditRecord, "id" | "created_at"> } | { ok: false; error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "invalid_body" };
  }
  const b = body as Record<string, unknown>;
  const name = str(b.name);
  const email = str(b.email);
  const rawUrl = str(b.url);
  const businessType = b.business_type === undefined ? "" : str(b.business_type);
  const message = b.message === undefined ? "" : str(b.message);
  if (name === null || !name) return { ok: false, error: "name_required" };
  if (email === null || !email) return { ok: false, error: "email_required" };
  if (rawUrl === null || !rawUrl) return { ok: false, error: "url_required" };
  if (businessType === null) return { ok: false, error: "business_type_invalid" };
  if (message === null) return { ok: false, error: "message_invalid" };
  const L = AUDIT_LIMITS;
  if (name.length > L.name) return { ok: false, error: "name_too_long" };
  if (email.length > L.email || !EMAIL_RE.test(email)) return { ok: false, error: "email_invalid" };
  if (rawUrl.length > L.url) return { ok: false, error: "url_too_long" };
  if (businessType.length > L.businessType) return { ok: false, error: "business_type_too_long" };
  if (message.length > L.message) return { ok: false, error: "message_too_long" };
  const url = normaliseSiteUrl(rawUrl);
  if (!url) return { ok: false, error: "url_invalid" };
  return {
    ok: true,
    value: {
      name: stripControl(name),
      email,
      url,
      business_type: stripControl(businessType),
      message: stripControl(message),
    },
  };
}

function clientIp(req: Request): string {
  return req.headers.get("cf-connecting-ip") || "unknown";
}

async function rateLimited(env: AuditEnv, ip: string, nowMs: number): Promise<boolean> {
  const kv = env.RATE ?? env.AUDITS;
  const hour = Math.floor(nowMs / 3_600_000);
  const key = `rl:audit:${ip}:${hour}`;
  const cur = parseInt((await kv.get(key)) ?? "0", 10) || 0;
  if (cur >= AUDIT_LIMITS.perIpPerHour) return true;
  await kv.put(key, String(cur + 1), { expirationTtl: AUDIT_LIMITS.rateTtlSeconds });
  return false;
}

export async function handleAudit(
  req: Request,
  env: AuditEnv,
  deps: AuditDeps,
): Promise<Response> {
  if (req.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);

  const declared = parseInt(req.headers.get("content-length") ?? "0", 10) || 0;
  if (declared > AUDIT_LIMITS.maxBodyBytes) return json({ ok: false, error: "too_large" }, 413);
  const text = await req.text();
  if (new TextEncoder().encode(text).length > AUDIT_LIMITS.maxBodyBytes) {
    return json({ ok: false, error: "too_large" }, 413);
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  // Honeypot: a filled hidden field gets a fake success so bots learn nothing. Nothing stored or sent.
  if (body && typeof body === "object" && !Array.isArray(body)) {
    const hp = (body as Record<string, unknown>).website;
    if (typeof hp === "string" && hp.trim() !== "") return json({ ok: true }, 200);
  }

  const now = (deps.now ?? Date.now)();
  if (await rateLimited(env, clientIp(req), now)) {
    return json({ ok: false, error: "rate_limited" }, 429);
  }

  const v = validateAudit(body);
  if (!v.ok) return json({ ok: false, error: v.error }, 400);

  const id = (deps.randomId ?? (() => crypto.randomUUID()))();
  const record: AuditRecord = { id, ...v.value, created_at: new Date(now).toISOString() };
  // 90 days; PII is kept only as long as needed to run the audit.
  await env.AUDITS.put(`audit:${id}`, JSON.stringify(record), { expirationTtl: 90 * 86400 });

  try {
    await deps.notify(env, { kind: "audit", record });
  } catch {
    // The request is stored; notify handles its own retry/pending. Never fail the visitor.
  }
  return json({ ok: true }, 200);
}
