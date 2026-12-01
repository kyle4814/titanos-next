// Batch senders for the three push kinds. Each takes a batch of envelopes and returns ok, or an error class the pump understands:
// "too_large" (HTTP 413, the pump halves the batch and retries) or any other failure string (the pump backs off, cursor stays).
import { assertResolvesPublic, type HostResolver } from "./urlguard.ts";
import { renderLine } from "./format.ts";
import type { DestRow, Envelope, SiemHttp } from "./types.ts";
import type { GenericCfg, SentinelCfg, SplunkCfg } from "./dest.ts";

export type PushResult = { ok: true } | { ok: false; error: string; tooLarge?: boolean };
export interface PushDeps { http: SiemHttp; resolve?: HostResolver }

const redact = (s: string, secrets: string[]): string => {
  let o = s.slice(0, 160);
  for (const x of secrets) if (x) o = o.split(x).join("[redacted]");
  return o.replace(/(tk_[0-9a-f]{8,}|tsl1\.\S+|(?:Bearer|Splunk)\s+\S+)/gi, "[redacted]").replace(/[\u0000-\u001f]+/g, " ").trim();
};
const status = (r: { status: number; body: string }, secrets: string[], what: string): PushResult => {
  if (r.status >= 200 && r.status < 300) return { ok: true };
  if (r.status === 413) return { ok: false, error: `${what} http 413`, tooLarge: true };
  if (r.status >= 300 && r.status < 400) return { ok: false, error: `${what} http ${r.status} redirect refused` };
  const snippet = redact(r.body, secrets);
  return { ok: false, error: `${what} http ${r.status}${snippet ? ": " + snippet : ""}` };
};
async function guard(d: PushDeps, url: string): Promise<PushResult | null> {
  if (!d.resolve) return null;
  try { await assertResolvesPublic(d.resolve, new URL(url).hostname); return null; }
  catch (e) { return { ok: false, error: `destination refused: ${(e as { code?: string }).code ?? "guard"}` }; }
}

export const hecBody = (cfg: SplunkCfg, batch: Envelope[]): string =>
  batch.map((e) => JSON.stringify({ time: Date.parse(e.created) / 1000, host: cfg.host ?? "titanos.tech", source: "titanos", sourcetype: "titanos:event", ...(cfg.index ? { index: cfg.index } : {}), event: e })).join("\n");

export async function pushSplunk(d: PushDeps, cfg: SplunkCfg, batch: Envelope[]): Promise<PushResult> {
  const url = `${cfg.url}/services/collector/event`;
  const g = await guard(d, url); if (g) return g;
  try {
    return status(await d.http(url, { method: "POST", headers: { authorization: `Splunk ${cfg.token}`, "content-type": "application/json" }, body: hecBody(cfg, batch) }), [cfg.token], "splunk");
  } catch { return { ok: false, error: "splunk network error" }; }
}

// Logs Ingestion API rows. Column names match the table in integrations/siem/sentinel/titanos-events-table.json.
export const sentinelRow = (e: Envelope) => ({ TimeGenerated: e.created, EventId: e.id, EventType: e.type, ApiVersion: e.api_version, AccountId: e.account_id, TenantId: e.tenant_id ?? "", DomainId: e.domain?.id ?? "", Domain: e.domain?.name ?? "", Seq: e.seq, Data: e.data });
export async function pushSentinel(d: PushDeps, cfg: SentinelCfg, batch: Envelope[]): Promise<PushResult> {
  const dceUrl = `${cfg.dce}/dataCollectionRules/${cfg.dcr_immutable_id}/streams/${cfg.stream}?api-version=2023-01-01`;
  const g = await guard(d, dceUrl); if (g) return g;
  const secrets = [cfg.client_secret];
  let token: string;
  try {
    const form = new URLSearchParams({ client_id: cfg.client_id, client_secret: cfg.client_secret, scope: "https://monitor.azure.com//.default", grant_type: "client_credentials" }).toString();
    const t = await d.http(`https://login.microsoftonline.com/${cfg.tenant_id}/oauth2/v2.0/token`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: form });
    if (t.status !== 200) return { ok: false, error: `entra token http ${t.status}: ${redact(t.body, secrets)}` };
    token = JSON.parse(t.body).access_token;
    if (typeof token !== "string" || !token) return { ok: false, error: "entra token missing" };
  } catch { return { ok: false, error: "entra token network error" }; }
  try {
    return status(await d.http(dceUrl, { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify(batch.map(sentinelRow)) }), [...secrets, token], "sentinel");
  } catch { return { ok: false, error: "sentinel network error" }; }
}

export async function pushGeneric(d: PushDeps, cfg: GenericCfg, format: DestRow["format"], batch: Envelope[]): Promise<PushResult> {
  const g = await guard(d, cfg.url); if (g) return g;
  try {
    const headers: Record<string, string> = { "content-type": format === "cef" ? "text/plain; charset=utf-8" : "application/x-ndjson" };
    if (cfg.authorization) headers.authorization = cfg.authorization;
    return status(await d.http(cfg.url, { method: "POST", headers, body: batch.map((e) => renderLine(e, format)).join("\n") + "\n" }), cfg.authorization ? [cfg.authorization] : [], "generic");
  } catch { return { ok: false, error: "generic network error" }; }
}
