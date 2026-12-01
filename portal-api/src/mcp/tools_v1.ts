// MCP tools for the agent door, one per owner operation (lane mcp). Each tool calls the SAME service function the signed-in app route calls
// (src/owner/service.ts), so the app, the HTTP routes and the agent door cannot hold two copies of a business rule. Domain and account
// checks (the domain must be yours and verified) live in that service layer and are not repeated here.
// Cost: none of these debit credits (they read or write the caller's own domain state; no model is involved). Rate limit: the door's
// 60 calls a minute per key still applies, and a manual scan is limited to one a minute per domain by the owner service.
import { HttpError } from "../util.ts";
import * as own from "../owner/service.ts";
import { ToolError, type ToolDef } from "../agent/tools.ts";

const idArg = { type: "string" as const, maxLength: 60, description: "A domain id from titanos_list_domains." };
// Owner-service refusals become stable tool error codes; anything unexpected stays "tool_failed" (the caller sees no internals).
async function mapped<T>(f: () => Promise<T>): Promise<T> {
  try { return await f(); }
  catch (e) {
    if (e instanceof HttpError) throw new ToolError(e.code);
    throw e;
  }
}
const READ = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

export const V1_TOOLS: ToolDef[] = [
  { name: "titanos_list_domains", title: "List my domains", scope: "domains:read", credits: 0, modelBacked: false, annotations: READ,
    description: "The verified domains on your account, each with its id, security level, open finding count and last scan time. Start here: the other tools take a domain id from this list.",
    input: { required: [], properties: {} },
    async run({ d, account }) { return mapped(() => own.listDomains(d, account)); } },
  { name: "titanos_list_findings", title: "List findings for a domain", scope: "findings:read", credits: 0, modelBacked: false, annotations: READ,
    description: "The findings for one of your verified domains: each check, its proof state (OPEN, PROVEN_FIXED, REGRESSED, UNKNOWN or MONITORING), the evidence read from public DNS and the fix. Reads stored results; it does not scan.",
    input: { required: ["domain_id"], properties: { domain_id: idArg, state: { type: "string", maxLength: 16, enum: ["OPEN", "PROVEN_FIXED", "REGRESSED", "UNKNOWN", "MONITORING"], description: "Optional: only findings in this proof state." } } },
    async run({ d, account, args }) {
      const o = await mapped(() => own.getOverview(d, account, args.domain_id));
      const rows = o.findings.filter((f) => !args.state || f.state === args.state)
        .map((f) => ({ check: f.check, state: f.state, evidence: f.detail, fix: f.fix, unreadable: !!f.unreadable, firstSeenAt: f.firstSeenAt, provenAt: f.provenAt ?? null, regressedAt: f.regressedAt ?? null }));
      return { domain: o.domain, level: o.level, levelName: o.levelName, lastScan: o.lastScan ? { id: o.lastScan.id, at: o.lastScan.at, grade: o.lastScan.grade, score: o.lastScan.score } : null, findings: rows };
    } },
  { name: "titanos_run_scan", title: "Start a scan", scope: "scans:run", credits: 0, modelBacked: false,
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    description: "Runs a fresh passive scan of one of your verified domains now (public DNS records only, nothing on your servers is touched) and returns the new findings. Limited to one scan per domain per minute; a second call inside that minute returns scan_too_soon.",
    input: { required: ["domain_id"], properties: { domain_id: idArg } },
    async run({ d, account, args }) {
      const o = await mapped(() => own.scan(d, account, args.domain_id));
      return { domain: o.domain, level: o.level, levelName: o.levelName, lastScan: o.lastScan ? { id: o.lastScan.id, at: o.lastScan.at, grade: o.lastScan.grade, score: o.lastScan.score } : null, openFindings: o.findings.filter((f) => f.state === "OPEN" || f.state === "REGRESSED").map((f) => ({ check: f.check, state: f.state, evidence: f.detail })) };
    } },
  { name: "titanos_get_report", title: "Get the report", scope: "reports:read", credits: 0, modelBacked: false, annotations: READ,
    description: "The security report for one of your verified domains: findings with their proof, changes made, hours given back and the badge. Returns structured data and, with format markdown, the same report as text for a person to read.",
    input: { required: ["domain_id"], properties: { domain_id: idArg, format: { type: "string", maxLength: 10, enum: ["json", "markdown"], description: "json (default) or markdown." } } },
    async run({ d, account, args }) {
      const r = await mapped(() => own.getReport(d, account, args.domain_id));
      return args.format === "markdown" ? { format: "markdown", markdown: r.markdown } : { format: "json", report: r.json };
    } },
];
