// The component schemas of the v1 OpenAPI document. Plain JSON Schema 2020-12 (the subset api/validate.ts understands).
// Responses are checked against these by test/api_v1_conformance.test.ts on real handler output, so a drift between code and spec fails a test.
import type { Schema } from "./validate.ts";

const S = { type: "string" } as const, I = { type: "integer" } as const, B = { type: "boolean" } as const;
const nullable = (t: string) => ({ type: [t, "null"] });
const STATES = ["OPEN", "PROVEN_FIXED", "REGRESSED", "UNKNOWN", "MONITORING"];

export const SCHEMAS: Record<string, Schema> = {
  Problem: {
    description: "RFC 9457 problem details. `code` is the stable machine-readable error; `request_id` matches the x-request-id header.",
    type: "object", required: ["type", "title", "status", "code", "detail", "request_id"],
    properties: { type: S, title: S, status: I, code: S, detail: S, request_id: S, needs: { ...S, description: "On insufficient_scope: the scope the call requires." }, plan: { type: ["object", "null"] }, errors: { type: "array", items: S } },
  },
  VerificationRecord: { type: "object", required: ["type", "name", "value"], properties: { type: { const: "TXT" }, name: S, value: S } },
  Domain: {
    description: "A domain on the account. level, levelName, lastScanAt and openFindings are null until the domain is verified and has been scanned.",
    type: "object", required: ["id", "domain", "verified", "verifiedAt", "record", "level", "levelName", "lastScanAt", "openFindings"],
    properties: { id: S, domain: S, verified: B, verifiedAt: nullable("integer"), record: { $ref: "#/components/schemas/VerificationRecord" }, level: nullable("integer"), levelName: nullable("string"), lastScanAt: nullable("integer"), openFindings: nullable("integer") },
  },
  Finding: {
    description: "One check on one domain. `state` is the proof state: PROVEN_FIXED only after a re-scan read the corrected record.",
    type: "object", required: ["domainId", "domain", "check", "state", "status", "detail", "unreadable", "firstSeenAt", "provenAt", "regressedAt", "proof"],
    properties: { domainId: S, domain: S, check: { ...S, description: "Check id, for example SPF, DMARC, DKIM." }, state: { type: "string", enum: STATES }, status: S, detail: S, unreadable: B, firstSeenAt: I, provenAt: nullable("integer"), regressedAt: nullable("integer"), proof: { type: ["object", "null"] } },
  },
  Scan: {
    type: "object", required: ["domainId", "domain", "scannedAt", "grade", "score", "level", "levelName", "openFindings", "findings"],
    properties: { domainId: S, domain: S, scannedAt: nullable("integer"), grade: nullable("string"), score: nullable("number"), level: I, levelName: S, openFindings: I, findings: { type: "array", items: { $ref: "#/components/schemas/Finding" } } },
  },
  ScanSummary: { type: "object", required: ["at", "scanId", "cause", "grade", "score", "detail"], properties: { at: I, scanId: nullable("string"), cause: nullable("string"), grade: nullable("string"), score: nullable("number"), detail: S } },
  FixResult: {
    type: "object", required: ["result", "detail", "fixId", "plan", "finding", "level", "levelName"],
    properties: { result: { ...S, description: "proven, partial or guided. A refusal is a 409 problem instead." }, detail: S, fixId: nullable("string"), plan: { type: ["object", "null"] }, finding: { type: ["object", "null"], description: "The finding after the attempt (a Finding), or null." }, level: I, levelName: S },
  },
  UndoResult: { type: "object", required: ["domainId", "domain", "level", "levelName", "findings"], properties: { domainId: S, domain: S, level: I, levelName: S, findings: { type: "array", items: { $ref: "#/components/schemas/Finding" } } } },
  ReportJson: { type: "object", description: "The same report model the app renders.", required: ["domain", "date", "level", "levelName", "findings", "fixes"], properties: { domain: S, date: S, level: I, levelName: S, findings: { type: "array" }, fixes: { type: "array" } } },
  AuthInfo: { type: "object", required: ["via", "keyId", "keyName", "scopes", "domainIds", "expiresAt"], properties: { via: { type: "string", enum: ["session", "key"] }, keyId: nullable("string"), keyName: nullable("string"), scopes: { type: "array", items: S }, domainIds: { type: ["array", "null"], items: S }, expiresAt: nullable("integer") } },
  Me: { type: "object", required: ["id", "email", "seat", "auth"], properties: { id: S, email: S, seat: S, auth: { $ref: "#/components/schemas/AuthInfo" } } },
  RateWindow: { type: "object", required: ["limit", "remaining", "resetSeconds"], properties: { limit: I, remaining: I, resetSeconds: I } },
  Usage: { type: "object", required: ["window", "rate"], properties: { window: { ...S, description: "Fixed 60 second window, counted per Worker instance." }, rate: { type: "object", required: ["read", "write", "scan", "export"], properties: { read: { $ref: "#/components/schemas/RateWindow" }, write: { $ref: "#/components/schemas/RateWindow" }, scan: { $ref: "#/components/schemas/RateWindow" }, export: { $ref: "#/components/schemas/RateWindow" } } } } },
  AddDomainRequest: { type: "object", required: ["domain"], additionalProperties: false, properties: { domain: { type: "string", minLength: 3, maxLength: 253, description: "A registrable domain such as example.com.au." } } },
};
export function listOf(ref: string): Schema {
  return { type: "object", required: ["data", "next_cursor"], properties: { data: { type: "array", items: { $ref: `#/components/schemas/${ref}` } }, next_cursor: { ...nullable("string"), description: "Opaque. Pass as ?cursor= to get the next page; null on the last page." } } };
}
SCHEMAS.DomainList = listOf("Domain"); SCHEMAS.FindingList = listOf("Finding"); SCHEMAS.ScanSummaryList = listOf("ScanSummary");
