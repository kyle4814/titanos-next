// Renders OPS + SCHEMAS as an OpenAPI 3.1.0 document. Pure and deterministic: the same code always produces the same bytes, so
// lib/openapi_v1.json (the file the /developers page imports) can be checked for drift against it.
import { OPS, type Op } from "./ops.ts";
import { SCHEMAS } from "./schemas.ts";
import { API_SCOPES } from "./scopes.ts";
import { RATE_LIMITS } from "./ratelimit.ts";
import { SCOPES as AGENT_SCOPES } from "../agent/tools.ts";

export const API_VERSION = "1.0.0";
const ERR: Record<number, [string, string]> = {
  400: ["BadRequest", "The request is malformed. `code` says which part (invalid_request, invalid_limit, invalid_cursor, invalid_state, invalid_format, invalid_domain, invalid_idempotency_key, invalid_json, invalid_check)."],
  401: ["Unauthenticated", "No credential, or a bad, revoked or expired key, or a key used from an address outside its allow-list."],
  403: ["Forbidden", "The credential lacks the scope (insufficient_scope, with `needs`), the key may not touch this domain (domain_not_allowed), or the domain is not verified (domain_not_verified)."],
  404: ["NotFound", "No such resource on this account."],
  409: ["Conflict", "The request is valid but the current state refuses it."],
  422: ["Unprocessable", "The request was understood but cannot be done (txt_record_not_found, idempotency_key_reuse)."],
  429: ["TooManyRequests", "A rate limit was reached. Wait Retry-After seconds."],
  502: ["BadGateway", "A DNS lookup failed upstream. Safe to retry."],
};
const problem = (desc: string) => ({ description: desc, headers: { "x-request-id": { schema: { type: "string" } } }, content: { "application/problem+json": { schema: { $ref: "#/components/schemas/Problem" } } } });

function opObject(o: Op) {
  const responses: Record<string, unknown> = {};
  const ok = "text" in o.response
    ? { description: "OK", content: { "text/markdown": { schema: { type: "string" } } } }
    : { description: "OK", headers: { "x-request-id": { schema: { type: "string" } }, "RateLimit-Limit": { schema: { type: "integer" } }, "RateLimit-Remaining": { schema: { type: "integer" } }, "RateLimit-Reset": { schema: { type: "integer" } } }, content: { "application/json": { schema: o.response } } };
  responses[String(o.ok)] = o.id === "getReport" ? { description: "OK. JSON by default, Markdown with ?format=md.", content: { "application/json": { schema: o.response }, "text/markdown": { schema: { type: "string" } } } } : ok;
  for (const s of o.errors) responses[String(s)] = { $ref: `#/components/responses/${ERR[s][0]}` };
  return {
    operationId: o.id, tags: [o.tag], summary: o.summary, description: o.description,
    parameters: [
      ...o.params.map((p) => ({ name: p.name, in: p.in, ...(p.required ? { required: true } : {}), description: p.description, schema: p.schema })),
      ...(o.idempotent ? [{ name: "Idempotency-Key", in: "header", description: "Up to 64 characters of letters, digits, dot, dash or underscore. The same key with the same request returns the first answer (header Idempotent-Replayed: true); the same key with a different request is 422.", schema: { type: "string", pattern: "^[\\w.-]{1,64}$" } }] : []),
    ],
    ...(o.body ? { requestBody: { required: true, content: { "application/json": { schema: { $ref: `#/components/schemas/${o.body}` } } } } } : {}),
    responses,
    security: [{ bearer: [o.scope] }],
    "x-scopes": [o.scope], "x-rate-class": o.rate, "x-plan": o.plan,
    "x-mutates": o.method === "POST",
  };
}

export function buildSpec() {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const o of OPS) (paths[o.path.replace(/^\/v1/, "")] ??= {})[o.method.toLowerCase()] = opObject(o);
  paths["/openapi.json"] = { get: { operationId: "getOpenApi", tags: ["Meta"], summary: "This document", description: "The OpenAPI 3.1 description of this API. Public, no credential.", security: [], responses: { "200": { description: "OpenAPI 3.1 document", content: { "application/json": { schema: { type: "object" } } } } }, "x-scopes": [], "x-rate-class": "read", "x-plan": "free" } };
  const responses: Record<string, unknown> = {};
  for (const [k, [name, desc]] of Object.entries(ERR)) responses[name] = problem(desc);
  return {
    openapi: "3.1.0",
    jsonSchemaDialect: "https://json-schema.org/draft/2020-12/schema",
    info: {
      title: "TITANOS API", version: API_VERSION,
      summary: "Read and act on your email security posture from your own tools.",
      description: [
        "TITANOS scans a domain's public DNS (DMARC, SPF, DKIM), keeps every finding with the proof that moved it, and can apply one-tap fixes.",
        "This API is the same engine the app uses. Nothing here is a second implementation.",
        "Errors are RFC 9457 problem+json. Additive changes (new fields, new endpoints) are not breaking, so ignore fields you do not know.",
        `Rate limits per 60 second window: read ${RATE_LIMITS.read}, write ${RATE_LIMITS.write}, scan ${RATE_LIMITS.scan}, export ${RATE_LIMITS.export}. Counted per Worker instance.`,
        "Not in v1 yet: events and webhooks, notifiers, SIEM export, DNS connectors, exports and imports. Their scopes can be minted but no route accepts them until those layers ship.",
      ].join(" "),
      contact: { name: "TITANOS", url: "https://titanos.tech/contact" },
    },
    servers: [{ url: "https://titanos.tech/api/portal/v1", description: "Same origin as the site" }, { url: "https://portal-api.titanos.tech/v1", description: "API host" }],
    tags: [{ name: "Account" }, { name: "Domains" }, { name: "Scans" }, { name: "Findings" }, { name: "Reports" }, { name: "Meta" }],
    security: [{ bearer: [] }],
    paths,
    components: {
      securitySchemes: { bearer: { type: "http", scheme: "bearer", description: "A key from the Keys page (tk_ followed by 48 hex characters), or a signed-in session token (ss_...). Keys carry scopes; sessions hold every REST scope on their own account." } },
      schemas: SCHEMAS,
      responses,
    },
    "x-scopes-defined": [...API_SCOPES], "x-agent-scopes": [...AGENT_SCOPES],
  };
}
export type Spec = ReturnType<typeof buildSpec>;
export const specJson = () => JSON.stringify(buildSpec(), null, 2) + "\n";
