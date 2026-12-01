# TITANOS integrations architecture: the "integrate anything" layer

Status: DESIGNED (nothing in this document is built). Written 2026-12-01 on branch `w52/arch`, base `origin/main` at 7965e9aa1 (`origin/w51/base` does not exist yet, so main is the base).
Goal (Kyle): anyone can integrate anything into TITANOS, and the integrations list is the most comprehensive one a customer will find.
Rule above every other rule: the catalogue never shows PLANNED as working (section 7).

## 0. The idea in one paragraph

Build ONE generic layer, not thousands of connectors. TITANOS emits a small, stable, signed stream of events (finding.opened, finding.fixed, finding.regressed, scan.completed, report.ready, domain.verified, billing.*) and exposes the same things as a public REST API described by one OpenAPI 3.1 file. Everything else is a generated or thin adapter over those two surfaces: the MCP server for agents, the Zapier, Make, n8n, Power Automate and Pipedream packages, the Slack, Teams, Discord, Telegram and email notifiers, the SIEM feeds, the PSA ticket push, the CSV/JSON export and import. A tool with an inbound webhook or a REST client then works with TITANOS without us writing a connector for it, and the catalogue records, per tool, exactly which route works and how it was checked.

```
                         owner engine (scan, observe, fix, monitor)         Stripe webhook (billing)
                                   |                                               |
                                   v                                               v
                          EVENT SPINE: event_log (append-only, seq, deterministic ids)
                          |            |              |               |               |
              pull feeds  |   outbound_delivery (ONE retry engine)     |  cursor pumps |
   REST /v1/events  <-----+   |         |         |         |        +-> SIEM push (Splunk HEC, Sentinel)
   SIEM jsonl, CEF           webhook   notifier   psa     (drivers)
                             endpoints  channels  tickets
                                   ^
   REST API v1 (OpenAPI 3.1) ------+---> MCP tools (1:1 operations) ---> iPaaS packages (generated)
   keys v2 (scopes) , session auth       DNS connectors (consent-gated) , CSV/JSON export + import
```

## 1. What exists today and is reused (read from `portal-api/src` at 7965e9aa1)

| Existing piece | Where | How the new layer uses it |
|---|---|---|
| API keys: `tk_` + 48 hex, SHA-256 at rest, shown once, scopes allow-list, per-key credit caps, prefix handle, 10 keys per account | `src/service.ts createKey`, `agent/d1agent.ts`, `migrations/0001`, `0014`, `0023`, `app/app/keys`, `lib/keysPage.ts`, routes `POST/GET /keys`, `PATCH/DELETE /keys/:id` | Keys v2 is an additive migration on `api_keys`. Same hash, same prefix, same create-once flow, same keys page. Old keys keep working and keep their six agent scopes. |
| `authenticateKey(d, bearer)` returns `{key, account}` | `src/agent/mcp.ts` | Becomes the single REST and MCP authenticator through a `Principal` wrapper (section 3.1). |
| MCP over HTTP, `POST /mcp`, JSON-RPC 2.0, 7 tools, scopes, receipts, idempotency | `src/agent/*`, `AGENT_DOOR.md`, `lib/agentTools.generated.json` | Extended, never replaced (section 3.3). `TOOLS` stays the legacy list; new tools are generated from OpenAPI. |
| Idempotency reservations `idem_reservations(key_id, idem, rid, owner, expires_at)` | `migrations/0023_agent_d1.sql`, `agent/d1agent.ts` | Reused for `Idempotency-Key` on REST writes (operationId plays the role of the tool name). |
| Owner engine: `observe()` is the only place a finding changes state; `OwnerEvent` kinds scan, proven_fixed, regressed, badge_earned, badge_lost, level_up, level_down, fix_applied, fix_rolled_back, fix_undone, fix_refused, monitor_on, monitor_off; `ProofState` OPEN / PROVEN_FIXED / REGRESSED / UNKNOWN / MONITORING | `src/owner/engine.ts` | The event source. Event emission reads `s.events.slice(mark)` after the existing `casTx` commit, the same way `monitorTick` already builds alerts. |
| Domain routes `/app/domains/:id/{scan,fix,fixes/:fid/undo,report}`, `/domains`, `/domains/:id/verify` | `src/index.ts`, `src/owner/service.ts`, `src/service.ts` | The REST v1 handlers call these same service functions; no second implementation of any business rule. |
| Scheduled monitor with duplicate-fire claim (`claimEvent`) and per-tick caps and time budget | `src/owner/cron.ts` | The pattern for the integrations tick. Cron triggers are NOT registered live (GATE5), so every "runs on a schedule" claim below is conditional on that card. |
| `ZoneProvider { zoneFor(domain): DnsWriter | undefined }`, `DnsWriter { getTxt, setTxt, getMx, setMx, setDs }`, default `noZones`, comment "real provider adapter needs the owner's DNS credentials: GATE2" | `src/owner/engine.ts`, `src/owner/dnsw.ts`, `src/build_deps.ts` | The Cloudflare connector is one more `DnsWriter` behind `zoneFor` (section 3.8). Nothing in the engine changes. |
| Sealed secrets: AES-256-GCM, versioned envelope `tsl1.<kid>.<iv>.<ct>`, AAD context binding, keyring rotation | `src/enterprise/seal.ts`, binding `SSO_SEAL_KEYS` | Webhook signing secrets, notifier tokens, SIEM tokens, PSA credentials and DNS tokens are sealed with this, AAD = `account_id|kind|row id`. A second binding `INTEGRATION_SEAL_KEYS` is added so SSO and integrations rotate independently (deploy card, GATE2). |
| Tenants, members, partner/client kinds, `tenant_audit`, partner ledger | `migrations/0003_enterprise.sql`, `src/enterprise/*` | MSP model: a partner tenant manages client tenants; keys and connections carry an optional `tenant_id`. |
| Throttle (failure lockout), `counted()` (per-IP, every attempt), `counter_buckets` (hourly, names only) | `src/throttle.ts`, `src/index.ts`, `migrations/0002` | Failure lockouts stay for auth. Per-key request limiting is new (section 3.1). |
| One Response builder with five security headers, CORS pinned to the site origin | `src/http.ts`, `cors()` in `src/index.ts` | All new handlers use `json/text/empty`. CORS is NOT widened: the API is server to server. A test pins that no integrations route emits `access-control-allow-origin: *`. |
| Resend mailer, Telegram notifier (Kyle's booking alert) | `src/service.ts` mailer seam, `src/booking/telegram.ts` | Email notifier uses the mailer seam. The Telegram secrets in `env.ts` are Kyle's own and are NEVER used for customer messages; customers bring their own bot token. |
| Migration lint (unique prefixes, TS union vs SQL CHECK pairs, in-order apply) and `test/fake_d1.ts` over real SQLite, `PORTAL_STORE=d1agent` parity run | `scripts/migration_lint.mjs`, `test/*` | Every new table gets a lint pair for each status union and runs in both the memory and the D1-fake suites. |
| Trades guides `/integrations/{servicem8,tradify,simpro,fergus,jobber}` and `lib/integrations.ts`, with a tested disclaimer `scripts/test_integrations.mjs` | `app/integrations/*` | Kept verbatim, same URLs. Note they are about the customer's trades software, a different axis from the security product; the new catalogue links to them (section 7, point 6). |

Gaps found in the existing code that the layer must close first: there is no event log (events live inside `DomainState` JSON, capped by the store), no public REST namespace beyond `/v1/subscribe`, no per-request rate limiter, no outbound HTTP safety module (the only outbound fetches are DoH, Stripe, Resend and Telegram), no scan history table (only `lastScan` per domain), and findings have no stable id (they are keyed `domainId + check`).

## 2. Cross-cutting design decisions

### 2.1 Surfaces and hosts
- REST base: `https://portal-api.titanos.tech/v1/` (existing custom domain) and the same-origin mount `https://titanos.tech/api/portal/v1/`. `/v1/subscribe` already exists and is untouched. A nicer `api.titanos.tech` host is a Cloudflare route change: GATE5 card, not a dependency.
- Versioning: URL major version (`/v1`). Additive changes (new fields, new event types, new endpoints) are not breaking; clients must ignore unknown fields. Event payloads carry `api_version` (a date, `2026-12-01`); a breaking change ships as a new date and endpoints pin theirs at creation. Deprecation: `Deprecation` and `Sunset` headers plus 12 months minimum.
- Errors: `application/problem+json` (RFC 9457): `{type, title, status, code, detail, request_id}`. Existing legacy routes keep `{error: code}`; only `/v1/*` uses problem+json. Every response carries `x-request-id`.
- Pagination: `?limit=` (default 25, max 100) and opaque `cursor`; response `{data: [], next_cursor}`. Events use the monotonic `seq` as the cursor so a consumer never misses or repeats an event.
- Idempotency: `Idempotency-Key` header on every POST that creates or acts. Same key and body returns the first result; same key with a different body is 422 `idempotency_key_reuse` (same behaviour as the agent door).
- Time: ISO 8601 UTC in payloads, epoch milliseconds in D1 (as the rest of portal-api).

### 2.2 Who pays for what (DECISIONS FOR KYLE, defaults chosen so nothing blocks)
- D1. Read endpoints, the API itself and 1 webhook endpoint are free on any verified account; more endpoints, notifiers, SIEM, PSA and DNS connectors require an active paid seat (the existing `monitorEntitled` check). Default chosen; the numbers are EXAMPLE limits in config, not a price list.
- D2. REST and MCP-mapped tools are not credit-metered. Only the existing `explain_finding` stays metered (BYOK costs 0), which keeps CORE fence 21 intact: no model cost fronted by us.
- D3. MSP access: a partner tenant key with scope `tenant:read` can read child (client) tenants it manages; it can never write a client's DNS (the client owner grants that, section 3.8).

### 2.3 The event spine (lane L01)
Tables (provisional migration 0030, renumbered at merge by the merge lane as done before):
```
event_log(
  seq        INTEGER PRIMARY KEY AUTOINCREMENT,      -- pull cursor, never reused
  id         TEXT NOT NULL UNIQUE,                   -- "evt_" + sha256(account|domain|kind|check|scanId|episode) first 24 hex: DETERMINISTIC, so re-emission is INSERT OR IGNORE
  account_id TEXT NOT NULL, tenant_id TEXT, domain_id TEXT, domain TEXT,
  type       TEXT NOT NULL, api_version TEXT NOT NULL,
  occurred_at INTEGER NOT NULL, data_json TEXT NOT NULL CHECK (length(data_json) <= 65536)
);  INDEX (account_id, seq), INDEX (domain_id, seq), INDEX (type, seq)
domain_emit_cursor(domain_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, emitted_idx INTEGER NOT NULL)
```
Emission points (L01 owns the only edits to `owner/service.ts` and the Stripe branch of `index.ts`): after each committed `casTx` in `scan`, `fix`, `undo`, `runMonitor`, `verifyDomain`, report generation, and after the verified Stripe event handler. The emitter maps `OwnerEvent` kinds and diffs findings (`OPEN` appearing = `finding.opened`). Crash safety: ids are deterministic and `domain_emit_cursor.emitted_idx` records how far the state's event list has been turned into log rows, so the integrations tick re-emits anything a crash left behind without duplicating it. Delivery is at-least-once everywhere; consumers dedupe by `id`.

Retention: `event_log` keeps 400 days (config), then a tick deletes in bounded batches. `data_json` never holds a secret, a raw DNS dump or customer email content: only check ids, grades, states, counts, public record text already shown in the app, and URLs.

### 2.4 Event catalogue (public contract, documented in OpenAPI `webhooks`)
Envelope: `{id, type, api_version, created, account_id, tenant_id?, domain: {id, name}?, data, seq}`.

| Type | Fires when | `data` (stable fields) |
|---|---|---|
| `domain.added`, `domain.verified`, `domain.removed` | domain row created, DNS ownership proven, deleted | domain, verified_at |
| `scan.completed`, `scan.failed` | a manual or monitor scan finished or could not read DNS | scan_id, cause (manual, monitor), grade, score, counts by state, duration_ms |
| `finding.opened` | a check turns FAIL or WARN with no open episode | finding_id, check, severity, detail, fix_available, fix_kind (auto, guided), proof_url |
| `finding.fixed` | a re-scan shows PASS after being open (PROVEN_FIXED) | finding_id, check, proof (scan_id, at, detail), minutes_given_back |
| `finding.regressed` | a proven finding fails again | finding_id, check, detail, episodes |
| `fix.applied`, `fix.rolled_back`, `fix.undone`, `fix.refused` | one-tap fix lifecycle | fix_id, check, edits (name, kind, before, after), result |
| `report.ready` | a report was generated or the scheduled one completed | report_id, format list, url (authenticated), grade |
| `badge.earned`, `badge.lost`, `level.changed` | levels engine | level, name, reason |
| `monitor.enabled`, `monitor.disabled` | monitoring toggled | interval_ms |
| `dns.change.proposed`, `dns.change.applied`, `dns.change.reverted` | DNS connector (section 3.8) | plan_hash, names, provider |
| `billing.subscription.created`, `.cancelled`, `billing.payment.succeeded`, `.failed`, `billing.invoice.created`, `billing.refund.issued` | verified Stripe events already handled in `service.ts` only | ids and amounts in AUD cents; account owner and `billing:read` only |
| `key.created`, `key.revoked`, `webhook.endpoint.disabled`, `integration.connection.failed` | security and health audit | ids only, never secrets |
| `import.completed`, `export.ready` | section 3.9 | counts, id |

`finding_id` is the stable composite `fnd_<domain_id>_<check>`; episode counts distinguish repeats. A test fails when an event type is emitted that is not in the catalogue, when a catalogue type is never emitted by any fixture, or when the OpenAPI `webhooks` section drifts from the TypeScript list.

### 2.5 Security baseline shared by every outbound call (lane L01, module `src/net/safe_fetch.ts`)
Every outbound request to a customer-supplied URL (webhooks, notifiers, SIEM push, PSA base URLs) goes through ONE function, and a source scan test fails if any other file calls `fetch` with a non-constant URL.
- https only; port 443 by default, allow-list 443 and 8443; no userinfo in the URL; no fragments; max URL length 2048; punycode normalised; trailing dot stripped.
- Reject by hostname: `localhost`, `*.localhost`, `*.local`, `*.internal`, `*.lan`, `*.home.arpa`, any `*.titanos.tech` (no loops back into ourselves), `metadata.google.internal`, single-label hosts.
- Reject IP-literal hosts in every spelling: dotted, decimal (`2130706433`), hex (`0x7f.1`), octal (`0177.0.0.1`), short forms (`127.1`), IPv6 (`[::1]`), IPv4-mapped (`[::ffff:127.0.0.1]`), NAT64, 6to4 and Teredo wrappers. Blocked ranges: 0.0.0.0/8, 10/8, 100.64/10 (CGNAT), 127/8, 169.254/16 (cloud metadata), 172.16/12, 192.0.0/24, 192.0.2/24, 192.168/16, 198.18/15, 198.51.100/24, 203.0.113/24, 224/4, 240/4, ::/128, ::1/128, fc00::/7, fe80::/10, ff00::/8, 2001:db8::/32.
- Resolve the hostname over DoH (the existing `dohResolver` pattern) at endpoint creation AND before each send; refuse if ANY A/AAAA answer is in a blocked range, or if resolution fails. Residual risk stated honestly: a Worker cannot pin the connection to the vetted IP, so DNS rebinding between check and connect is narrowed, not eliminated. The platform itself does not route a Worker `fetch` to private networks, so this is defence in depth, and the response handling below stops it becoming a read oracle.
- `redirect: "manual"`: any 3xx is a delivery failure (never followed). Timeout 10 s. Read at most 64 KiB of the response, store at most 512 bytes of it with obvious secrets redacted, never return it to the API caller beyond that snippet. No cookies, no `Authorization` copied from the caller, fixed `User-Agent: TITANOS-Integrations/1`.
- Outbound payload cap 256 KiB; larger events are sent as a "thin" event (id, type, url to fetch) with `x-titanos-thin: 1`.
- Secrets: generated server-side (`whsec_` + 32 random bytes base64), shown once, sealed at rest, never logged, never in a response after creation; a test greps every response and log fixture for `whsec_`, `tk_` and `tsl1.`.
- Tenant isolation: every query on an integrations table carries `account_id` in its WHERE clause (same rule as `0003_enterprise.sql`); ids are random, never sequential; a cross-account IDOR test runs for every route on every table.
- Abuse brakes: max 20 webhook endpoints, 20 notifier channels, 5 SIEM destinations, 3 PSA connections, 5 DNS connections per account (config); creating or editing a destination costs one `counted()` unit per IP.

## 3. Lane-by-lane design (numbered by topic; the landing order is section 10)

### 3.1 REST API v1 and OpenAPI 3.1 (lane L02)
Single source of truth: `portal-api/openapi/titanos.v1.yaml`, assembled by `scripts/openapi_build.mjs` from `openapi/paths/<lane>.yaml` and `openapi/components/<lane>.yaml` (each later lane adds only its own two files; the build merges them, so no lane edits a shared spec file). OpenAPI 3.1 with JSON Schema 2020-12, top-level `webhooks` for the event catalogue, `securitySchemes` bearer, and extensions `x-scopes` (required scopes), `x-mcp` (tool name and annotations), `x-rate-class` (read, write, scan, export), `x-plan` (free or paid).

Zero new runtime dependencies (portal-api has only `typescript` as a dev dependency and runs with `--experimental-strip-types`): `scripts/openapi_gen.mjs` emits `src/api/generated/{operations.ts,validators.ts}` (a small JSON Schema subset validator generated from the spec). The route table `src/api/routes.ts` maps `operationId` to handler. Coverage tests (same pattern as the `TOOLS` and `FIXTURES` test in `agent.test.ts`): every operation has a handler, every handler has an operation, every operation has a request and a response example that validate, and `GET /v1/openapi.json` equals the committed generated file.

Routes (all under `/v1`, `Authorization: Bearer tk_...` or a session):

| Route | Scope | Notes |
|---|---|---|
| `GET /me`, `GET /usage` | `account:read` | plan, limits, today's counts per rate class |
| `GET /domains`, `POST /domains`, `GET/DELETE /domains/{id}`, `POST /domains/{id}/verify` | `domains:read` / `domains:write` | same service functions as `/domains`. Never marks verified without the DNS TXT proof. |
| `POST /domains/{id}/scans` | `scans:run` | synchronous (the scanner is a few DoH lookups); 200 with the scan; class `scan` |
| `GET /domains/{id}/scans` | `scans:read` | built from `scan.completed` events (no scan table exists today) |
| `GET /domains/{id}/findings`, `GET /findings/{id}` | `findings:read` | `?state=OPEN,REGRESSED` |
| `POST /domains/{id}/findings/{check}/fix` | `fixes:apply` | uses `autoFix`; 409 `no_zone` with the guided steps when no DNS connector is consented; destructive annotation for MCP |
| `POST /domains/{id}/fixes/{fixId}/undo` | `fixes:apply` | |
| `GET /domains/{id}/report` | `reports:read` | `?format=json` or `md` (what exists today); PDF is out of scope until it exists |
| `GET /events`, `GET /events/{id}`, `GET /domains/{id}/events` | `events:read` | cursor = `seq`; `?type=` and `?since=` filters |
| `GET /events/catalogue` | public | machine-readable event list |
| `CRUD /webhooks`, `GET /webhooks/{id}/deliveries`, `POST /webhooks/{id}/test`, `POST /webhooks/{id}/rotate-secret`, `POST /deliveries/{id}/replay` | `webhooks:manage` | section 3.2 |
| `CRUD /notifiers`, `POST /notifiers/{id}/test` | `integrations:manage` | section 3.5 |
| `CRUD /siem/destinations`, `GET /siem/feed` | `siem:manage`, `siem:read` | section 3.6 |
| `CRUD /psa/connections`, `.../mappings`, `GET /psa/tickets` | `integrations:manage` | section 3.7 |
| `CRUD /dns/connections`, `POST /domains/{id}/dns/plan`, `POST /domains/{id}/dns/apply`, `CRUD /domains/{id}/dns/consent` | `dns:manage` | section 3.8; consent grant is session-only |
| `GET /exports/{kind}`, `POST /imports/{kind}` | `exports:read`, `imports:write` | section 3.9 |
| `GET/POST/PATCH/DELETE /keys` | session only | create, caps and revoke never work with an API key, so a leaked key cannot mint or widen keys (existing rule) |
| `GET /billing/*` | `billing:read` | read-only mirror of `/billing` and `/invoices` |
| `GET /openapi.json`, `GET /openapi.yaml` | public | |

Keys v2 (migration 0031, additive): `api_keys` gains `name TEXT`, `expires_at INTEGER`, `last_used_at INTEGER` (written at most once per 10 minutes so a read does not cost a D1 write), `tenant_id TEXT`, `domain_ids TEXT` (JSON allow-list; null = all), `ip_allow TEXT` (JSON CIDR list; null = any). New scopes are added to the allow-list in `createKey` (it remains an allow-list, "admin" stays a 400): `domains:read`, `domains:write`, `scans:read`, `scans:run`, `findings:read`, `fixes:apply`, `reports:read`, `events:read`, `webhooks:manage`, `integrations:manage`, `siem:read`, `siem:manage`, `dns:manage`, `exports:read`, `imports:write`, `billing:read`, `tenant:read`. The six existing agent scopes keep their meaning. The keys page `SCOPE_LABELS` mirror test (already drift-tested) is extended with plain-English labels and a "least privilege" preset picker (read only, monitor, automation, full). The key limit stays 10 per account.

`Principal` (`src/api/principal.ts`): `{accountId, tenantId?, via: "session" | "key", keyId?, scopes: Set, domainIds?: Set}`. Session principals hold all non-key-management scopes for their own account. `authorize(principal, scope, domainId?)` is the only check handlers call; a missing scope is 403 `insufficient_scope` with `www-authenticate: Bearer error="insufficient_scope", scope="..."`. Fail closed: a key with only agent scopes gets 403 on REST, never 200.

Rate limits (headers `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`, `Retry-After`; 429 problem+json):
- First line: the Workers Rate Limiting binding (`ratelimit` in wrangler, per key id, no D1 write per request): read 600/min, write 60/min, scan 10/min, export 6/min. Binding needs a deploy (GATE5); until then the D1 limiter below is the only line.
- Second line, D1 daily quotas on expensive classes via `rate_buckets(scope, window, n, PRIMARY KEY(scope, window))` (same bucket idea as `counter_buckets`, minute and day windows, purged by the tick): scans 500/day/account (EXAMPLE), exports 50/day, imports 20/day, webhook test sends 30/hour/endpoint.
- Auth failures keep the existing `throttled()` lockout. Every limiter fails closed (503) like `throttled()` does today.

Tests: `test/api_v1_*.test.ts` (operation coverage, schema conformance of every response against the spec, scope matrix generated from `x-scopes` so a new operation without a scope fails, cross-account IDOR on every id route, idempotency replay and reuse, pagination without gaps or repeats under concurrent inserts, problem+json shape, no `*` CORS, rate-limit headers, key restrictions: expiry, domain allow-list, IP allow-list, revoked key, deleted account). D1 parity through `fake_d1`.
Flips: `VIA_API` for every tool with an HTTP client; the MCP and iPaaS statuses depend on later lanes.

### 3.2 Signed outbound webhooks and the delivery engine (lane L03)
Spec: Standard Webhooks (standardwebhooks.com). Verified at build time against the published spec and its test vectors before any claim.
- Headers: `webhook-id` (the event id; stable across retries), `webhook-timestamp` (Unix seconds, regenerated per attempt), `webhook-signature` = `v1,<base64(HMAC-SHA256(secret, "<id>.<timestamp>.<body>"))>`; several space-separated signatures are sent while a rotated secret overlaps. Secret format `whsec_<base64>`; the key is the base64-decoded bytes. Receivers reject timestamps outside 5 minutes.
- Body: the event envelope of section 2.4, JSON, canonical key order not required (signature covers the exact bytes sent).
- Endpoint rules: https, SSRF guard (2.5), event type filter (`*`, exact names, `finding.*`), optional domain filter, optional description. Secret rotation: `POST /webhooks/{id}/rotate-secret` seals the new secret, keeps the previous one signing for 24 hours (the `webhook-signature` header carries both), then drops it.
- Delivery engine (generic, reused by notifiers, PSA and anything else): one table `outbound_delivery` and a `DeliveryDriver` interface `{kind, send(delivery, event, target) -> {ok, status?, retry?: boolean, snippet?}}`. Drivers: `webhook` (L03), `notifier` (L06), `psa` (L10). Adding a destination type never touches the retry code.
- Attempt schedule (EXAMPLE, config): immediately, then +30 s, +5 min, +30 min, +2 h, +6 h, +12 h, +24 h: eight attempts spread over about 44.6 hours. Success = any 2xx within 10 s. 410 Gone disables the endpoint at once; 429 and 5xx retry (honour `Retry-After` up to 1 hour); other 4xx retry on the schedule (customers often fix a broken receiver); 3xx and timeouts retry. Exhausted = `dead` and visible, replayable. An endpoint with every delivery failing for 5 consecutive days is auto-disabled and a `webhook.endpoint.disabled` event plus one email goes to the owner; re-enabling is one call and replays the dead backlog on request.
- Execution: the event insert also inserts one `outbound_delivery` row per matching endpoint in the same D1 batch (all or nothing, `batch()` is a transaction), then `ctx.waitUntil` tries the first attempt inline. A tick (`* * * * *`, GATE5 to register) claims due rows with a lease (`lease_until`, same idea as `claim_leases`), at most 25 per tick and a time budget like `cron.ts`, so a slow receiver cannot starve the others (per-endpoint concurrency 1, per-tick cap 3 rows per endpoint). Cloudflare Queues is the upgrade path if volume needs it; the driver interface hides the difference.
- Ordering: not guaranteed; `seq` in the envelope lets a consumer order. Documented.
- Delivery log: every attempt stored (status, duration, 512 byte redacted snippet) for 30 days; `GET /webhooks/{id}/deliveries` and the console list them; `POST /deliveries/{id}/replay` re-sends the same payload with a fresh timestamp and the SAME `webhook-id` so consumers dedupe, and marks the new attempt `replay_of`. Bulk replay by time range, max 1000, one `counted()` unit each call.
- `POST /webhooks/{id}/test` sends a signed `ping` event (type `webhook.test`, never in the catalogue of real events).
- Public verification helpers shipped as docs and tiny reference snippets in Node, Python, Go, PHP, C#, curl+openssl (generated and each run against the spec's test vectors in CI).

Tables (provisional migration 0032):
```
webhook_endpoint(id, account_id, tenant_id, url, description, event_types TEXT, domain_filter TEXT,
  secret_sealed, prev_secret_sealed, prev_expires_at, status CHECK IN ('active','paused','disabled'),
  disabled_reason, consecutive_fail_days, created_at, updated_at, api_version)
outbound_delivery(id, account_id, target_kind CHECK IN ('webhook','notifier','psa'), target_id, event_id, event_seq,
  state CHECK IN ('pending','inflight','success','dead'), attempt, next_attempt_at, lease_until,
  last_status, last_error, replay_of, created_at, delivered_at)  INDEX (state, next_attempt_at), INDEX (target_id, created_at)
delivery_attempt(delivery_id, n, at, status, duration_ms, snippet)
```
Tests: Standard Webhooks vectors, signature over exact bytes, timestamp tolerance, rotation overlap, schedule on a fake clock to the minute, lease concurrency (two workers, one send), exactly-once insert of delivery rows with a crash between event and delivery (batch atomicity), 410 disable, auto-disable day count, replay keeps `webhook-id`, SSRF hostile-URL table (60+ cases: every spelling above, userinfo tricks, unicode dots, a hostname whose fake resolver answers 10.0.0.1, an https URL redirecting to http or to 169.254.169.254), response never echoed, payload cap and thin events, secret never appears in any response or log fixture, cross-account IDOR, endpoint cap.
Flips: `VIA_WEBHOOK` for every tool that accepts an inbound HTTP POST (once the tick and the first real smoke receipt exist, section 11).

### 3.3 MCP server for agents (lane L05)
Today: `POST /mcp`, JSON-RPC 2.0, Bearer `tk_`, 7 tools, receipts, per-key credit caps. The extension keeps all of that and adds tools generated 1:1 from OpenAPI operations that carry an `x-mcp` block (so REST and MCP cannot drift; a test fails when an operation marked `x-mcp` has no tool or the schemas differ).
- Naming: `titanos_<verb>_<noun>` (`titanos_list_domains`, `titanos_run_scan`, `titanos_list_findings`, `titanos_apply_fix`, `titanos_get_report`, `titanos_list_events`, `titanos_create_webhook`, `titanos_export_findings`). Legacy names remain.
- Annotations from the MCP spec on every tool: `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`. `fixes:apply` and anything that writes DNS is `destructiveHint: true`, is absent from `tools/list` unless the key holds the scope, and requires an explicit `confirm: true` argument plus the plan hash for DNS (the agent shows its plan before acting).
- Transport: keep POST JSON-RPC and add the Streamable HTTP form (single endpoint, optional SSE for long calls) as the current MCP spec describes; stdio is not applicable to a hosted Worker. Authorisation: Bearer keys now; OAuth 2.1 for remote MCP clients (protected resource metadata at `/.well-known/oauth-protected-resource`, authorisation server metadata, PKCE, dynamic client registration) is phase 2 of the lane and is written against the spec version current on the build day, not from memory (tables `oauth_client`, `oauth_code`, `oauth_token`; consent screen in the app; tokens map to the same `Principal`).
- Resources: `titanos://domains`, `titanos://domains/{id}/report`, `titanos://events/catalogue`. Prompts: `triage_findings`, `weekly_security_summary`, `explain_to_owner` (plain-English, no model call on our side).
- Discovery: `/.well-known/agent.json` and `llms.txt` regenerate from the same list (the existing `gen_agent_files.ts` generator is extended; its drift test stays).
- A published directory entry for MCP registries and client config snippets (Claude, Cursor, VS Code, generic) are docs pages, not accounts we create.
Tests: tools/list per scope (an unscoped key sees nothing it cannot call), `tools/call` parity with the REST handler on the same fixture (byte-equal structured content), destructive tool refused without `confirm`, idempotency, receipts still verify, credit debit unchanged for legacy tools and zero for new ones, malformed JSON-RPC cases from the existing F39 and F43 suites.
Flips: `VIA_MCP` for Claude, ChatGPT-style agents, Cursor, Windsurf, VS Code and any MCP client (each entry says "bring your own client", no endorsement).

### 3.4 iPaaS packages generated from OpenAPI (lane L09)
Generated, never hand-edited: `scripts/ipaas_gen.mjs` reads `titanos.v1.yaml` and the event catalogue and writes `integrations/ipaas/<platform>/` with a `GENERATED, do not edit` header; a drift test hashes spec plus generator and fails on stale output.
- Zapier (Platform CLI app): API-key auth (test call `GET /v1/me`), instant triggers via REST Hooks (subscribe and unsubscribe create and delete a webhook endpoint through `/webhooks`), polling fallback on `/v1/events`, actions (add domain, run scan, apply fix, create export), searches (find domain, find finding). Until the app is published or privately shared, Zapier users use the "Webhooks by Zapier" catch hook and the Custom Request action, which is the VIA_WEBHOOK and VIA_API route. Publishing needs a Zapier developer account: owner card (account creation is not ours to do).
- Make (custom app config): connection by API key, a dedicated webhook (attach and detach to `/webhooks`), modules per operation, an "Watch events" polling module. Publishing is a review by Make: owner card.
- n8n community node `n8n-nodes-titanos` (TypeScript, declarative style where possible): credentials type, a trigger node (webhook registration) and a resource node. Verified with `npm pack` and the n8n node linter run on the cloud runner; `npm publish` needs an npm account: owner card. n8n users have the generic Webhook and HTTP Request nodes today (VIA_WEBHOOK, VIA_API).
- Power Automate custom connector: Power Platform has historically imported OpenAPI 2.0 and 3.0 definitions, not 3.1 (re-checked on build day), so the generator down-converts to 3.0 and adds the `x-ms-*` extensions (trigger operations via webhook subscription, dynamic schema hints, `x-ms-summary`). Certification to the public connector list is Microsoft's process (owner card); the customer can import the file as a private custom connector now.
- Pipedream: sources (event emitters wrapping webhook endpoints) and actions as components; contributing to the public registry is a pull request to a third-party repo (GATE4, owner card); a customer can use components from a private repo or the generic HTTP trigger now.
- A shared `integrations/ipaas/README.md` states for each platform what a customer can do TODAY without us publishing anything. The catalogue uses that text, not marketing.
Tests: generator golden files, every generated operation matches an OpenAPI operationId, a lint of each package with the platform's own offline validator on the cloud runner, an end-to-end test against the in-process Worker with a fake Zapier-style REST Hook client (subscribe, receive a signed event, verify, unsubscribe).
Flips: `VIA_ZAPIER`, `VIA_MAKE`, `VIA_N8N` only after the respective package is published or privately shareable AND a smoke receipt exists; before that the entry shows the generic route.

### 3.5 Native notifiers (lane L06)
A notifier is a destination type on the delivery engine with a formatter, so retries, logs, SSRF and replay are inherited.
- Slack: incoming webhook URL (customer creates it in their workspace; we do not register a Slack app, so no OAuth and no account for us). Block Kit message: grade, open count, one line per finding, button to the proof page. Slack OAuth app is a later PLANNED item.
- Microsoft Teams: a Workflows (Power Automate) "post to channel when a webhook request is received" URL; payload is the Adaptive Card message wrapper. The old Office 365 connector webhooks are retired by Microsoft, so we document only the Workflows route (re-verified on build day).
- Discord: channel webhook URL, embeds, 2000 character limit respected, one message per batch.
- Telegram: the customer brings their OWN bot token and chat id (sealed); `sendMessage` to the Bot API. Kyle's `TELEGRAM_BOT_TOKEN` is never read by this code path (test greps the notifier files for `env.TELEGRAM`).
- Email: via the existing mailer seam, to recipients who confirmed their address (double opt-in link, Spam Act safe: transactional security alerts to a person who asked, unsubscribe in every message). Optional daily digest.
- Generic webhook: same as section 3.2 (the "simple JSON" variant with no Standard Webhooks headers is NOT offered: everything signed).
- Routing rules per channel: event types, minimum severity, domain list, quiet hours in the account's timezone (default AU/Brisbane), digest vs instant, rate limit 30 messages per hour per channel then collapse into a digest line (alert fatigue is a security risk). Dedupe on (domain, check, episode).
- Copy: Australian English, no em or en dashes, no hype or fear wording; a lint test runs `content_lint` style checks over every template. Messages never include a secret, a raw DNS dump or another tenant's data.
Tables (provisional 0033): `notifier_channel(id, account_id, kind CHECK IN ('slack','teams','discord','telegram','email'), name, config_sealed, rules, status, last_ok_at, last_error, created_at)`, `notifier_digest(channel_id, window_start, event_ids TEXT)`.
Tests: golden render per channel per event type, truncation limits, quiet hours across the Brisbane and DST boundaries (Sydney), digest collapse, SSRF on each URL (Slack hooks must be `hooks.slack.com`, Discord `discord.com/api/webhooks/`, Teams `*.logic.azure.com` or `*.webhook.office.com` family: host allow-lists in addition to the generic guard, with a config override for sovereign clouds), sealed config never returned, test-send endpoint, double opt-in.
Flips: Slack, Microsoft Teams, Discord, Telegram, email to LIVE only after a real smoke receipt (a channel Kyle owns, GATE2 card for the hook URLs); before that PLANNED with "built, not yet tested against the real service". The generic route (a customer pointing a webhook at their own Slack workflow) is VIA_WEBHOOK from lane L03.

### 3.6 SIEM export (lane L08)
Formats: `jsonl` (native envelope, one event per line, the default), `cef` (ArcSight Common Event Format), `ocsf` (Detection Finding class, phase 2, version pinned on build day), `leef` is out of scope.
- Pull: `GET /v1/siem/feed?format=jsonl|cef&after_seq=N&limit=1000` with scope `siem:read`, `Content-Type: application/x-ndjson`, max 10,000 lines and 5 MB per page, `x-next-seq` header, 1 request per 10 s per key sustained. Works with any collector that can poll HTTP (Splunk modular input, Elastic Agent HTTP JSON, Sentinel Codeless Connector, Graylog, Wazuh command, Logstash http_poller). Each gets a recipe page; none is claimed tested until it is.
- CEF mapping: `CEF:0|TITANOS|Monitor|1|<type>|<human name>|<0-10>|rt=<epoch ms> dvchost=<domain> cs1Label=check cs1=<check> cs2Label=state cs2=<state> externalId=<evt id> request=<proof url> msg=<detail>`. Header escapes `|` and `\`; extension escapes `=`, `\` and newlines; every field length-capped; control characters stripped (log injection test). Severity: finding.opened FAIL 8 or WARN 5, finding.regressed 8, finding.fixed 1, scan.completed 1, key.* 4, dns.change.* 6.
- Push, cursor pump (not per-event delivery rows): `siem_destination` holds a `cursor_seq`; the tick sends batches of up to 500 events or 1 MB, advances the cursor only after a 2xx, so a failed batch is simply sent again (idempotent keys: `externalId`, Splunk `id`).
  - Splunk HEC: `POST <base>/services/collector/event`, header `Authorization: Splunk <token>`, body one JSON object per event with `time`, `host`, `source=titanos`, `sourcetype=titanos:event`, `event`; optional indexer acknowledgement channel. Token sealed. SSRF guard applies (a customer's Splunk Cloud is public https; on-prem private Splunk is NOT reachable and the docs say to use the pull feed with a collector inside their network).
  - Microsoft Sentinel via the Logs Ingestion API: OAuth client credentials (customer's Entra app registration) against `login.microsoftonline.com`, scope `https://monitor.azure.com/.default`, then `POST <DCE>/dataCollectionRules/<immutableId>/streams/Custom-TitanosEvents_CL?api-version=2023-01-01` with a JSON array. We ship the table schema, DCR and a Bicep/ARM template as docs; the customer deploys them in their tenant. Client secret sealed. Field names re-verified against Microsoft docs on build day.
  - Syslog: a Worker cannot send UDP, and raw TCP from a Worker is limited; native syslog push is therefore NOT promised. Delivered instead: a small open forwarder (`integrations/siem/forwarder/`, single file, no dependencies) that polls the pull feed and writes RFC 5424 syslog over TLS or UDP from inside the customer's network. Native syslog over TLS using Worker TCP sockets is a PLANNED investigation (constraints verified before any claim).
  - Elastic, Datadog, Google SecOps, Sumo Logic, Graylog: via the generic webhook (JSON) or the pull feed until a dedicated driver is justified by a customer.
Tables (provisional 0034): `siem_destination(id, account_id, kind CHECK IN ('splunk_hec','sentinel','generic_ndjson'), format, config_sealed, cursor_seq, status, last_ok_at, last_error, created_at)`.
Tests: CEF golden vectors including injection attempts (`|`, `=`, newline, ESC, 10 KB field), jsonl round trip, page boundaries without gaps or repeats, cursor advances only on 2xx, HEC and Sentinel against in-process fake servers (token exchange, schema, 413 split-and-retry), sealed secrets, tenant isolation, scope check, rate limit.
Flips: Splunk, Sentinel, Elastic, Graylog, Wazuh, Logstash, Datadog, Sumo Logic, Google SecOps entries from PLANNED to `VIA_API` (pull feed) or `VIA_WEBHOOK` (generic push) as documented; Splunk HEC and Sentinel stay PLANNED as "native push" until a real-tenant smoke receipt.

### 3.7 PSA ticket push (lane L10)
Built on the webhook layer: a PSA connection is a `psa` driver on `outbound_delivery`, so retries, replay and logs are free. The MSP is the customer.
- Connectors, in order: ConnectWise Manage (REST service tickets; Basic auth with company id plus public and private key, plus the `clientId` header), Autotask PSA (REST; `UserName`, `Secret`, `ApiIntegrationCode` headers and zone URL discovery), HaloPSA (OAuth2 client credentials; `/api/Tickets`). Exact paths and field names are taken from each vendor's current documentation on build day and recorded in `docs/psa/<vendor>.md` with the review date; this design does not assume them.
- Behaviour per mapped domain: `finding.opened` creates one ticket (title, plain-English summary, severity to priority map, link to the proof, fix steps); a `psa_ticket_link(connection_id, finding_id)` row makes it idempotent and stores the ticket reference; `finding.fixed` adds a note with the proof and (setting) resolves it; `finding.regressed` reopens or adds a note. Never creates two tickets for one open episode, never closes a ticket a human reopened (the link stores `last_known_ticket_state`).
- Mapping UI and API: TITANOS domain to PSA company, board or queue, ticket type, source, priority map, and a dry-run preview ("this event would create this ticket"). Credentials sealed, verified by a `test connection` call, scoped to the least rights the vendor allows (docs say which).
- MSP shape: one connection per partner tenant, mappings per client tenant; a client cannot see another client's mapping.
- No fake-green: there is no sandbox we may sign up for, so the test double is an in-process fake PSA server whose request and response shapes come from the vendors' documented examples; the catalogue says so.
Tables (provisional 0035): `psa_connection(id, account_id, tenant_id, kind CHECK IN ('connectwise','autotask','halopsa'), base_url, config_sealed, mapping_json, status, last_ok_at, last_error)`, `psa_ticket_link(connection_id, finding_id, ticket_ref, last_known_state, updated_at, PRIMARY KEY(connection_id, finding_id))`.
Tests: idempotent create across retries and replays, reopen and note paths, human-closed ticket respected, SSRF (`base_url` is customer-supplied), mapping isolation between clients, auth header construction goldens, 401 flags the connection as `failed` and emits `integration.connection.failed` once.
Flips: ConnectWise, Autotask, HaloPSA stay PLANNED ("native connector built, awaiting first real-tenant test") until a design-partner MSP smoke receipt exists; Kaseya BMS, Syncro, SuperOps, Freshservice, Zendesk, Jira Service Management, ServiceNow, Zoho Desk, HubSpot Service Hub, Linear, Jira, Asana, Trello and GitHub Issues become `VIA_WEBHOOK` or `VIA_ZAPIER` or `VIA_MAKE` or `VIA_N8N` per their documented inbound routes.

### 3.8 DNS provider auto-fix connectors (lane L11)
The engine already separates "decide a fix" from "write DNS" through `ZoneProvider` and `DnsWriter`. This lane adds writers behind owner consent; the engine, its proof loop (re-scan must say PASS or the edit is rolled back) and `undoFix` are unchanged.
- Cloudflare first. The owner creates an API token scoped to `Zone:DNS:Edit` and `Zone:Zone:Read` on the one zone, pastes it (GATE2 is the owner's own act, never ours: we never ask for a global key and the UI says so). `GET /user/tokens/verify` proves it works; the token is sealed with AAD `account|dns|connection id`.
- `CloudflareZone implements DnsWriter`: resolve zone id by name, list records of the exact name and type, compute a minimal diff against the "replace the whole TXT set" semantics of `setTxt`, apply create, update or delete by record id, re-read to confirm, record `before` for `undo`. TXT longer than 255 characters is split into quoted chunks the way the existing `dns_txt_chunks` tests expect. MX and DS: MX through the same path; DS is registrar-side for most customers, so it stays a guided step (no registrar API access promised).
- Consent model (both a UX and a hard check in code): `dns_consent` is granted per domain and connection by the signed-in owner session only (never by an API key), lists exactly which record names and kinds may change (default: TXT at the apex for SPF, TXT at `_dmarc.<domain>`, TXT at `<selector>._domainkey.<domain>`, MX at the apex only when the owner ticks it), carries the SHA-256 of the consent text shown, an expiry (default 90 days), and is revocable in one click. The writer refuses any name or type outside the list, any A, AAAA, CNAME, NS or SOA, and refuses when no live consent exists. Revoking consent or deleting the connection purges the sealed token.
- Plan then apply: `POST /domains/{id}/dns/plan` returns the exact diff (before and after per record) and a `plan_hash`; `POST .../dns/apply` needs that hash, the scope `dns:manage` or a session, and a live consent; the tap-to-approve step happens in the app for humans and as an explicit `confirm_plan_hash` for automation. Everything lands in `dns_change_log` (before, after, who, when) and emits `dns.change.*` events.
- Safety limits: at most 5 record changes per apply, only domains that passed DNS verification, a per-domain apply cooldown, `dry_run` default true on the API.
- Other providers (PLANNED, in order of customer demand): Amazon Route 53 (SigV4), Microsoft Azure DNS, Google Cloud DNS, GoDaddy, Namecheap, cPanel/WHM, Microsoft 365 guided steps, Gandi, DigitalOcean, Vercel, Netlify. Each is one `DnsWriter` plus a consent template; none is promised.
Tables (provisional 0036): `dns_connection(id, account_id, provider CHECK IN ('cloudflare'), token_sealed, zone_ids, status, verified_at, created_at)`, `dns_consent(id, account_id, domain_id, connection_id, allowed TEXT, consent_sha256, granted_at, expires_at, revoked_at)`, `dns_change_log(id, account_id, domain_id, plan_hash, before_json, after_json, applied_at, reverted_at, result)`.
Tests: against an in-process fake Cloudflare API only (build and CI never call `api.cloudflare.com`): every refusal (no consent, expired, wrong name, wrong type, A record, over the change cap, unverified domain, API key principal granting consent), minimal diff, chunking, rollback on failed proof, undo restores `before` exactly, token never in a response or log, revocation purges, cross-tenant.
Flips: Cloudflare DNS stays PLANNED until a real-zone smoke receipt (Kyle's own zone, scoped token, GATE2 card); `PLANNED` for every other provider.

### 3.9 CSV and JSON export and import (lane L07)
- Export (read-only, streamed, nothing stored, so no R2 and no new storage): `GET /v1/exports/{domains|findings|events|fixes|report}?format=csv|json|jsonl&domain_id=&since=`; up to 50,000 rows per request (cursor beyond that), class `export`. CSV: RFC 4180, UTF-8 with optional BOM for Excel, ISO 8601 dates, stable column order documented in OpenAPI, header row. Formula injection guard: any cell beginning `=`, `+`, `-`, `@`, tab or CR is prefixed with `'` (test with the known payload set). Large exports do not buffer: the response streams page by page from D1.
- Import (domains and client labels only; never findings or state, so a file cannot forge proof): `POST /v1/imports/domains` with CSV or JSON, columns `domain,label,client,tags`, `dry_run=true` default returns row-level errors (invalid name, duplicate, over plan limit, public suffix only), `dry_run=false` creates up to 500 domains, each still needs DNS TXT ownership proof (an import never sets `verified`). MSP bulk onboarding maps `client` to child tenants the partner already manages. Rows are sanitised; files capped at 1 MB; a report is returned and logged as an `import_batch`.
- Round trip test: export then import then export yields the same domain list; property test over arbitrary unicode, quotes, commas, newlines.
Table (provisional 0037): `import_batch(id, account_id, kind, rows, accepted, rejected, dry_run, report_json, created_at)`.
Flips: Excel, Google Sheets, Airtable (via CSV), Power BI, Looker Studio, Tableau (via CSV/JSON export and the REST connector routes) to `VIA_API`.

## 4. Data model summary (provisional numbering; the merge lane renumbers to the next free numbers and migration lint enforces uniqueness)

| Migration | Lane | Tables and changes |
|---|---|---|
| 0030_events_spine | L01 | `event_log`, `domain_emit_cursor`, `rate_buckets` |
| 0031_api_keys_v2 | L02 | `api_keys` + name, expires_at, last_used_at, tenant_id, domain_ids, ip_allow; `api_audit` (writes and errors only) |
| 0032_webhooks | L03 | `webhook_endpoint`, `outbound_delivery`, `delivery_attempt` |
| 0033_notifiers | L06 | `notifier_channel`, `notifier_digest` |
| 0034_siem | L08 | `siem_destination` |
| 0035_psa | L10 | `psa_connection`, `psa_ticket_link` |
| 0036_dns_connectors | L11 | `dns_connection`, `dns_consent`, `dns_change_log` |
| 0037_imports | L07 | `import_batch` |
| 0038_mcp_oauth (phase 2) | L05 | `oauth_client`, `oauth_code`, `oauth_token` |

Every migration is additive (`CREATE TABLE IF NOT EXISTS`, `ALTER TABLE ADD COLUMN`), is NOT applied to the live D1 by any lane (applying is a GATE5 card, same as every existing migration), and each status or kind union gets a `PAIRS` entry in `scripts/migration_lint.mjs`.

## 5. Auth and tenancy matrix

| Caller | Can do | Cannot do |
|---|---|---|
| Owner session (browser) | everything on its own account, mint keys, grant DNS consent | act for another account |
| API key (scoped, optional domain and IP limits, expiry) | exactly its scopes on its account (or child tenants with `tenant:read`) | mint or widen keys, grant DNS consent, read billing without `billing:read`, see secrets after creation |
| MSP partner key | read child tenants it manages, push PSA tickets for mapped clients | write any client's DNS, read a client that has not accepted partner access (`partner_access` flag exists on tenants) |
| MCP client | the tools its key's scopes allow | destructive tools without `confirm` and the scope |
| Anonymous | `GET /v1/openapi.json`, `/v1/events/catalogue`, `/.well-known/agent.json`, existing public routes | everything else |

## 6. The comprehensive list (what the catalogue holds and how it grows)

Goal wording ("most comprehensive list of integrations out there") is met by breadth through ROUTES, not by connector count:
1. The generic layer (REST, signed webhooks, MCP, CSV/JSON) is itself listed as the four top "Build your own" entries.
2. Connector PLATFORMS are listed once each: Zapier, Make, n8n, Power Automate, Pipedream, IFTTT, Workato, Tray.io, Celigo, Boomi, Activepieces, Pabbly Connect, Integrately, Albato, Automate.io-class tools. Each platform entry says, from the platform's own directory, that it reaches thousands of apps, with the figure and the date it was read (never an unsourced number).
3. Named tools, tagged by category, each with its best truthful route. Candidate list to author, in categories (text names only, no logos, no implied partnership):
   - Chat and alerts: Slack, Microsoft Teams, Discord, Telegram, Google Chat, Mattermost, Rocket.Chat, Zulip, Webex, Matrix, Twilio SMS, PagerDuty, Opsgenie, Splunk On-Call, Better Stack, Pushover, ntfy.
   - PSA, ticketing and service desk: ConnectWise Manage, Autotask, HaloPSA, Kaseya BMS, Syncro, SuperOps, Freshservice, Freshdesk, Zendesk, Jira Service Management, ServiceNow, Zoho Desk, HubSpot Service Hub, Help Scout, Front, Intercom, TOPdesk, N-able Passportal-class tools where documented.
   - Project and work management: Jira, Linear, Asana, Trello, Monday.com, ClickUp, Notion, Airtable, Basecamp, Wrike, GitHub Issues, GitLab Issues, Azure DevOps.
   - SIEM, SOC and logging: Splunk, Microsoft Sentinel, Elastic Security, Wazuh, Graylog, Datadog, Sumo Logic, Google SecOps, IBM QRadar, LogRhythm, Rapid7 InsightIDR, Sentry, Grafana Loki, Logstash, Fluentd, Vector.
   - RMM, MSP stack and documentation: NinjaOne, Datto RMM, N-able N-central, Atera, Kaseya VSA, ConnectWise Automate, Pulseway, IT Glue, Hudu, Passportal, Liongard, ITBoost, Huntress, Pax8, Ingram Micro Cloud, Dicker Data Cloud (AU).
   - Email, identity and security platforms: Microsoft 365, Google Workspace, Okta, Microsoft Entra ID, Proofpoint, Mimecast, Cloudflare, Cisco Duo, 1Password, Bitwarden, CrowdStrike, SentinelOne, Sophos, Defender for Business.
   - DNS and hosting (for auto-fix and records): Cloudflare, Amazon Route 53, Azure DNS, Google Cloud DNS, GoDaddy, Namecheap, VentraIP, Crazy Domains, Netregistry, Hostinger, cPanel, DigitalOcean, Vercel, Netlify, Squarespace, Wix, Shopify.
   - CRM, marketing and sales: HubSpot, Salesforce, Pipedrive, Zoho CRM, ActiveCampaign, Mailchimp, Klaviyo, Close, Copper.
   - Accounting and AU business software: Xero, MYOB, QuickBooks, Reckon, Stripe, Airwallex.
   - Trades and field service (kept from the current pages): ServiceM8, Tradify, simPRO, Fergus, Jobber, plus Housecall Pro, Workiz, AroFlo, Fergus-class tools where documented.
   - Data, BI and spreadsheets: Google Sheets, Microsoft Excel, Airtable, Power BI, Looker Studio, Tableau, Metabase, Grafana, Snowflake, BigQuery, Supabase, Postgres via n8n.
   - AI agents and developer tools: Claude, ChatGPT-style assistants that support MCP or HTTP tools, Cursor, Windsurf, VS Code, LangChain, LlamaIndex, CrewAI, OpenAI-compatible agent frameworks, GitHub Actions, GitLab CI, Terraform (via the OpenAPI spec and a generated client), Ansible (uri module), PowerShell, curl.
   - Compliance and GRC (AU focus): Vanta, Drata, Secureframe, Sprinto, ISMS.online, Cavelo-class tools, Essential Eight assessment tools: each only where the vendor documents an inbound API or webhook.
4. Generated SDK and snippet entries from OpenAPI: TypeScript, Python, Go, Java, C#, PHP, Ruby, PowerShell, Postman collection, Insomnia, Bruno, Terraform provider (PLANNED), Home Assistant-class local automations. SDKs are generated by an OpenAPI generator at build time and are only listed LIVE after their examples run in CI.
5. Long tail by recipe: any tool that documents an inbound webhook gets a recipe page generated from a data row (route, steps, evidence URL, reviewed date). Adding the 500th tool is a data change plus the evidence link, never new code.
Authoring size target: 400 named entries at first release (every entry carrying evidence and a status), growing by data rows; the count shown on the hub is computed from the data and the as-at date, never typed.

## 7. Catalogue data model and the honesty gate (lane 4, key `cat`)

`lib/integrations_catalogue/` (TypeScript data, one file per category, plus `schema.ts`):
```
Entry {
  slug, name, category, summary,
  status: "LIVE" | "VIA_WEBHOOK" | "VIA_API" | "VIA_ZAPIER" | "VIA_MAKE" | "VIA_N8N" | "VIA_MCP" | "PLANNED",
  routes: Route[],                 // every route that exists, best first; status = routes[0].status
  evidence: { label, url, readAt }[],   // the vendor's own documentation for the claimed route
  tested: "tested_by_titanos" | "vendor_documented_only" | "not_applicable",
  how: string[],                   // 3 to 7 plain steps; the exact event names and scopes used
  notes?: string, since?: string, plannedLane?: string
}
```
Status meanings, shown on every page with a legend:
- LIVE: a TITANOS-built integration that works today and has a recorded real-service smoke receipt (date and what was sent).
- VIA_WEBHOOK, VIA_API, VIA_ZAPIER, VIA_MAKE, VIA_N8N, VIA_MCP: it works through that generic route; the page says exactly how, and `tested` says whether TITANOS ran it ("Tested by TITANOS on 2026-xx-xx") or only the vendor documents that route ("The vendor documents inbound webhooks; TITANOS has not tested this one").
- PLANNED: not working. Always shown muted with the label "Planned, not available", never in "Works today" counts, never linked from marketing as a feature.

Gate (a build failure, `scripts/test_integrations_catalogue.mjs` plus a portal-api test, run on the cloud runner):
1. Every non-PLANNED entry has at least one evidence URL with a `readAt` date no older than 12 months, a `how` list, and a `tested` value.
2. A status that depends on a layer (`VIA_WEBHOOK` needs lane L03, `VIA_API` needs L02, `VIA_MCP` needs L05, `VIA_ZAPIER/MAKE/N8N` need L09 or the generic route, `LIVE` native notifiers need L06) fails unless `lib/integrations_live.json` marks that layer `{deployed: true, smoke: "<receipt id>"}`. That file is written only by the merge lane after the layer is deployed and a smoke receipt exists, so merged-but-undeployed code cannot light up a claim.
3. `LIVE` requires a smoke receipt reference in the entry; a test checks the receipt file exists.
4. Copy lints: Australian English, zero em or en dashes, no hype words, no logos or vendor images (the repo test rejects image imports in the catalogue directories), no "partner", "certified", "official" or "endorsed" wording, and every page carries the existing disclaimer pattern (third-party names belong to their owners; no affiliation).
5. Counters on the hub are computed from data: "Works today", "Via the generic layer", "Planned", each with the as-at date. A test fails if any hard-coded count appears in page source.
6. Existing URLs are untouched: `/integrations` keeps the trades hub and its five guides (a snapshot test over their routes and the `test_integrations.mjs` disclaimer check stay green); the new pages are `/integrations/directory` (search and filter, all entries), `/integrations/c/<category>`, `/integrations/t/<slug>` (only entries with a recipe, so the static export stays bounded), and `/developers` (API reference rendered from the OpenAPI file, webhook guide with verification snippets, event catalogue, MCP setup, SDK list). A short block linking to the directory is added to the existing hub page by lane L04 only. New pages are added to `app/sitemap.ts` and `llms.txt` generation.
7. The entries for tools whose only route is "you could write code against the API" are not listed as that tool's integration. A named tool appears only with a real route, so the list is long because the routes are real, not because it is padded.

## 8. Which statuses each layer flips (summary)

| Layer lane | PLANNED becomes | Conditions |
|---|---|---|
| L02 REST v1 | `VIA_API` for any tool with an HTTP client (PowerShell, curl, Postman, Terraform http provider, GitHub Actions, GitLab CI, Ansible uri, Excel Power Query, Google Apps Script, SDK languages) | deployed + smoke receipt |
| L03 webhooks | `VIA_WEBHOOK` for every tool with an inbound HTTP endpoint or webhook trigger (Slack workflows, Teams Workflows, Discord, PagerDuty Events API v2, Opsgenie, Jira Automation incoming webhook, Zendesk, Freshservice, HubSpot workflows, Notion via automation, Home Assistant, Node-RED, and every iPaaS catch hook) | tick registered (GATE5) + smoke receipt |
| L05 MCP | `VIA_MCP` for MCP clients | deployed + client smoke |
| L06 notifiers | Slack, Teams, Discord, Telegram, email: PLANNED to LIVE | real-service smoke receipt each |
| L07 export/import | `VIA_API` for spreadsheet and BI tools via CSV/JSON | deployed + smoke |
| L08 SIEM | pull-feed tools to `VIA_API`; Splunk HEC and Sentinel native push to LIVE | real-tenant smoke receipt for LIVE |
| L09 iPaaS | `VIA_ZAPIER`, `VIA_MAKE`, `VIA_N8N` (and Power Automate and Pipedream as `VIA_API` or `VIA_WEBHOOK` until their own packages are published) | package published or privately shareable + smoke |
| L10 PSA | ConnectWise, Autotask, HaloPSA native connectors to LIVE | real-tenant smoke receipt |
| L11 DNS | Cloudflare auto-fix to LIVE | real-zone smoke receipt with consent flow |
| L04 catalogue | none by itself; it is the gate that makes every other flip honest | |

## 9. Test strategy (applies to every lane; EXEC2 style frozen acceptance)

Each lane's spec is a numbered list of acceptance items, and each item has a regression test and a mutation test (a deliberately broken variant of the code that the test must catch). Reviewers block only on a demonstrated P0/P1 or a spec failure. Common suites: tenant-isolation IDOR sweep over every route; secret-leak grep over every response and captured log; SSRF hostile-URL table shared by every outbound driver; fake-clock schedule tests; D1 parity (`fake_d1` over real SQLite) for every store; OpenAPI conformance for every route; migration lint; a "crowd test" lane (L12 below) of simulated integrators per the standing crowd-test standard (no deploy until OPEN_P1 = 0). All checks run on the cloud runner (`scripts/cloud_check.sh <sha> tsc portal-api build test:scripts/<file>`), never locally.

## 10. Build lanes, in landing order, with disjoint owned files

Rule that makes the ownership disjoint: **stub first**. Lane L01 creates every shared seam once, including empty stub files for the later lanes (a router and a tick registry that import each lane's own file, and the OpenAPI assembler that globs `openapi/paths/*.yaml`). A later lane replaces only its own stub and adds only its own new files. No lane after L01 edits `src/index.ts`, `src/build_deps.ts`, `src/env.ts`, `app/sitemap.ts` or `package.json`. Branch per lane `w52/<key>`; merge lanes land them in this order; each lane's checks are tsc, `portal-api` tests and (for UI or catalogue) build plus its `test:scripts` file on the cloud runner.

| # | Lane key | Delivers | Owned files (and only these) | Depends on |
|---|---|---|---|---|
| 1 | `evt` | Event spine, `safe_fetch` SSRF module, Principal and scope registry (all scopes defined here), problem+json helper, rate limiter, router and tick stubs for every lane, owner emission hooks, `INTEGRATION_SEAL_KEYS` wiring | `portal-api/src/events/*`, `src/net/*`, `src/integrations/{router,tick,scopes,problem,principal,ratelimit,seal}.ts`, `src/integrations/stubs/*`, `migrations/0030_events_spine.sql`, edits (once) to `src/index.ts`, `src/owner/service.ts`, `src/env.ts`, `src/build_deps.ts`, `scripts/migration_lint.mjs` PAIRS, `test/events_*.test.ts`, `test/safe_fetch_*.test.ts` | none |
| 2 | `api` | REST API v1, OpenAPI assembler and generator, keys v2, keys page upgrade, idempotency on REST, conformance harness | `portal-api/openapi/titanos.v1.yaml` (assembled output), `openapi/{paths,components}/core.yaml`, `scripts/openapi_{build,gen}.mjs`, `src/api/*`, `src/integrations/stubs/api.ts` replaced, `migrations/0031_api_keys_v2.sql`, `app/app/keys/*`, `lib/keysPage.ts`, `lib/apiClient.ts`, `test/api_v1_*.test.ts` | 1 |
| 3 | `hook` | Delivery engine, Standard Webhooks signing and verification helpers, webhook endpoints, delivery log, replay, auto-disable, console screens for webhooks | `portal-api/src/webhooks/*`, `src/delivery/*`, `openapi/{paths,components}/webhooks.yaml`, `migrations/0032_webhooks.sql`, `app/app/integrations/webhooks/*`, `docs/webhooks/*` (verification snippets), `test/webhooks_*.test.ts`, `test/delivery_*.test.ts` | 1, 2 |
| 4 | `cat` | Catalogue schema, honesty gate, seed entries (all current trades guides re-listed, platforms, categories, first named tools), directory and category pages, `/developers` shell, console shell with stub tabs, sitemap and llms.txt registration | `lib/integrations_catalogue/*`, `lib/integrations_live.json`, `app/integrations/directory/*`, `app/integrations/c/*`, `app/integrations/t/*`, `app/developers/*`, `app/app/integrations/{page.tsx,layout.tsx,stubs/*}`, `components/integrations-directory/*`, `scripts/test_integrations_catalogue.mjs`, one block edit in `app/integrations/page.tsx`, `app/sitemap.ts` entries, `docs/INTEGRATIONS_CATALOGUE.md` | 1 (data can start earlier; flips need 2 and 3) |
| 5 | `mcp` | MCP tools generated from OpenAPI, annotations, resources and prompts, Streamable HTTP, OAuth 2.1 (phase 2), agent files regeneration | `portal-api/src/mcp/*`, `scripts/gen_mcp_tools.mjs`, `src/agent/files.ts` and `scripts/gen_agent_files.ts` (extend only), `migrations/0038_mcp_oauth.sql`, `app/agents/*` (docs only), `openapi/{paths,components}/mcp.yaml`, `test/mcp_*.test.ts` | 2 |
| 6 | `ntf` | Slack, Teams, Discord, Telegram (customer bot), email notifiers, routing rules, digests, quiet hours, console screens | `portal-api/src/notify/*`, `openapi/{paths,components}/notify.yaml`, `migrations/0033_notifiers.sql`, `app/app/integrations/notifiers/*`, `test/notify_*.test.ts` | 1, 3 |
| 7 | `dio` | CSV and JSON export, domain import with dry run, MSP bulk onboarding, console screens | `portal-api/src/dataio/*`, `openapi/{paths,components}/dataio.yaml`, `migrations/0037_imports.sql`, `app/app/integrations/data/*`, `test/dataio_*.test.ts` | 2 |
| 8 | `siem` | JSONL and CEF pull feed, Splunk HEC and Sentinel push pumps, forwarder script, recipes, console screens | `portal-api/src/siem/*`, `openapi/{paths,components}/siem.yaml`, `migrations/0034_siem.sql`, `integrations/siem/*`, `app/app/integrations/siem/*`, `test/siem_*.test.ts` | 1, 2 |
| 9 | `ipaas` | Generator and packages for Zapier, Make, n8n, Power Automate, Pipedream, per-platform "what works today" README, drift tests | `scripts/ipaas_gen.mjs`, `integrations/ipaas/*`, `docs/ipaas/*`, `scripts/test_ipaas_*.mjs` | 2, 3 |
| 10 | `psa` | ConnectWise, Autotask, HaloPSA drivers, mappings, ticket links, fake PSA servers, vendor notes with review dates | `portal-api/src/psa/*`, `openapi/{paths,components}/psa.yaml`, `migrations/0035_psa.sql`, `docs/psa/*`, `app/app/integrations/psa/*`, `test/psa_*.test.ts` | 1, 3 |
| 11 | `dns` | Cloudflare `DnsWriter`, consent model, plan and apply, change log, rollback, consent UI | `portal-api/src/dnsconn/*`, `openapi/{paths,components}/dns.yaml`, `migrations/0036_dns_connectors.sql`, `app/app/integrations/dns/*`, `docs/dns/*`, `test/dnsconn_*.test.ts` (one registration edit in the `ZoneProvider` factory file `src/integrations/stubs/zones.ts`, created by L01) | 1, 2 |
| 12 | `soak` | Cross-lane conformance and crowd test (simulated integrators on every route and driver), tenant-isolation fuzz, delivery engine fake-clock soak, secret-leak sweep, code red-team (adversary review of code only), catalogue status audit against `integrations_live.json`, operations runbook, smoke-receipt templates for each GATE card | `portal-api/test/e2e_integrations/*`, `scripts/integrations_audit.mjs`, `docs/INTEGRATIONS_RUNBOOK.md`, `docs/INTEGRATIONS_SMOKE_RECEIPTS/*` | 1 to 11 |

Parallelism once L01 and L02 are merged: L03, L04, L05, L07, L08 can build at once (files are disjoint); L06, L09, L10 start when L03 is merged; L11 after L02; L12 last. Lanes that touch a rate-limited resource (the cloud runner has two slots) queue their checks rather than run locally.

## 11. Gates and cards (things only Kyle or a deploy can do; at most three at a time)

1. GATE5 deploy card: apply migrations 0030 onwards to the live D1, register cron triggers (`* * * * *` integrations tick), add the Rate Limiting binding, add `INTEGRATION_SEAL_KEYS` (GATE2). One batched card after L03, not one per lane.
2. GATE2 and GATE4 smoke cards when a native claim is wanted: a Slack incoming webhook URL, a Cloudflare scoped token for a test zone, a design-partner MSP sandbox for ConnectWise, Autotask or HaloPSA. Each produces one smoke receipt that flips one catalogue entry; none is needed for the generic layer to ship.
3. Third-party listings (Zapier directory, Make app review, npm publish, Microsoft connector certification, Pipedream registry pull request): each is an account or an outbound act, therefore a card; until then the catalogue shows the generic route.

## 12. Risks and the kills for them

- Event volume on D1: kill test, 10,000 domains x daily scan on the fake clock must keep `event_log` writes under the D1 per-request budget; mitigation is thin events and batching (design already allows).
- Retry storms against a customer's slow receiver: per-endpoint concurrency 1, per-tick caps, auto-disable.
- Secret exposure: sealed at rest, shown once, grep tests, no secret in events.
- SSRF and read oracles: one outbound module, hostile table, no redirect, snippet redaction, residual DNS-rebinding risk stated.
- Overclaiming: the gate in section 7 turns a wrong status into a failed build.
- Vendor API drift (PSA, Sentinel, Teams, Make, Power Platform): every vendor note carries a review date and the generators re-read the spec on build day; a stale review date over 12 months fails the catalogue gate.
- Scope creep: an extra provider or connector is added only when a customer asks and a real smoke receipt exists (EXEC1: not on the list means backlog).

## 13. Maturity ladder for this document

DESIGNED. Not IMPLEMENTED, not TESTED, not LIVE. The first claim to move is "L01 IMPLEMENTED" and it needs a commit, passing cloud checks bound to that commit, and an independent reviewer.

## 14. Next move (the one lever)

Land L01 (`evt`): it creates the event spine, the single safe outbound function and every stub seam, and it unjams the other eleven lanes, which can then run in parallel without touching each other's files.
