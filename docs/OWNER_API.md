# Owner API for the plan pages

Client: `lib/owner.ts` (browser, uses `call()` from `lib/portal.ts`). Server: `portal-api/src/owner/{service,pages,hire}.ts`, routed in `portal-api/src/index.ts`. Same origin as the app: `https://titanos.tech/api/portal`.

Rules for every function below:
- Needs a signed-in session (`401 unauthenticated` otherwise). Scoped to the account's own domains; another account's domain id is `404 not_found`.
- Only VERIFIED domains appear. A named domain that is not verified is `403 domain_not_verified`.
- Reads come from stored scan state. None runs a scan, touches DNS or calls a model. To refresh data, call `rescan` (existing, one per domain per minute, `429 scan_too_soon`).
- Errors throw `ApiError` (`e.status`, `e.code`). Plain-English text for owner codes is in `OWNER_ERRORS` (and `errorText` in `lib/portal.ts`). If the owner seat is not wired, reads return `503 owner_seat_unavailable`.
- Times are epoch milliseconds (UTC).
- `ProofState` is `OPEN | PROVEN_FIXED | REGRESSED | UNKNOWN | MONITORING`. Only a re-scan moves a finding to `PROVEN_FIXED`. Never word any other state as fixed (`STATE_LABEL` has the approved words).

## Existing functions (unchanged)

| Function | Route | Returns |
|---|---|---|
| `listOwnerDomains(api)` | `GET /app/domains` | `{ domains: DomainRow[] }` |
| `getOverview(api, id)` | `GET /app/domains/:id` | `OwnerOverview` (findings, quests, hours, xp, monitor, lastScan, last 30 events) |
| `rescan(api, id)` | `POST /app/domains/:id/scan` | `OwnerOverview` |
| `oneTapFix(api, id, check)` | `POST /app/domains/:id/fix` | `{ result, detail, fixId, overview }` |
| `undoFix(api, id, fixId)` | `POST /app/domains/:id/fixes/:fixId/undo` | `OwnerOverview` |
| `reportMarkdown(api, id)` | `GET /app/domains/:id/report?format=md` | markdown string |

`GET /app/domains/:id/report` (no `format`) returns the report JSON model (`domain, date, level, levelName, grade, lastScan, monitorActive, findings[], hours, badge, badgeLost[], fixes[]`); there is no client function for it yet, use `call(api, "GET", path)` with a path from `listReports`.

## New functions

### `listFindings(api): Promise<OwnerFindings>`  `GET /app/findings`
Every finding across every verified domain, worst first (REGRESSED, OPEN, UNKNOWN, MONITORING, PROVEN_FIXED, then domain, then check).
```ts
{ findings: Array<{
    domainId: string; domain: string; check: string;        // check is SPF, DKIM, DMARC, ...
    state: ProofState; status: string;                      // status is the raw scan status: PASS, WARN, FAIL
    detail: string; unreadable: boolean;                    // unreadable: last scan could not read it, detail is the last readable result
    firstSeenAt: number; provenAt: number | null; regressedAt: number | null;
    proof: { scanId: string; at: number; detail: string } | null;   // present only when PROVEN_FIXED
  }>;
  counts: { total: number; open: number; regressed: number; proven: number; unknown: number; monitoring: number } }
```
A domain never scanned has no findings, so it contributes none. Empty list means "nothing scanned yet", not "no problems": show `lastScanAt` from `listOwnerDomains` to tell them apart.

### `listQuests(api): Promise<OwnerQuests>`  `GET /app/quests`
The actionable next steps across all domains. `open` is OPEN or REGRESSED findings (FAIL before WARN, SPF/DMARC/DKIM first); `done` is only those a re-scan proved.
```ts
{ open: OwnerQuestRow[]; done: OwnerQuestRow[] }
// OwnerQuestRow = { id: string; check: string; title: string; kind: "auto" | "guided"; severity: "FAIL" | "WARN";
//   minutesByHand: number; minutesWithPlan: number; xp: number; state: ProofState; reversible: boolean; evidence: string;
//   domainId: string; domain: string }
```
`kind: "auto"` can be fixed with `oneTapFix` (needs a connected DNS zone, else the result is `no_zone`). `"guided"` shows steps only; never offer a fix button. Time figures are a MODELLED estimate, never money.

### `listReports(api): Promise<OwnerReports>`  `GET /app/reports`
One entry per verified domain. Reports are NOT archived: each is built from the latest stored scan when opened. Say so; `note` carries the wording.
```ts
{ reports: Array<{ domainId: string; domain: string; level: number; levelName: string;
    lastScanAt: number | null; grade: string | null; score: number | null;
    markdownPath: string;    // "/app/domains/:id/report?format=md"
    jsonPath: string }>;     // "/app/domains/:id/report"
  archived: false; note: string }
```
Download: `reportMarkdown(api, id)` for the text, then offer it as a file (Blob + anchor). There is no PDF route.

### `scanHistory(api, id): Promise<OwnerScanHistory>`  `GET /app/domains/:id/scans`
Scans for one verified domain, newest first, taken from the domain's stored event log (the store keeps the latest 500 events of all kinds, so a very old scan can age out: compare `shown` with `totalScans`).
```ts
{ domainId: string; domain: string; totalScans: number; shown: number;
  scans: Array<{ at: number; scanId: string | null; cause: string | null;   // cause: "owner scan", "post-fix re-scan", monitor runs, ...
                 grade: string | null; score: number | null; detail: string }>;
  lastScan: { id: string; at: number; grade: string; score: number } | undefined }
```
`grade`, `score` and `cause` are parsed from `detail` and are `null` if the text ever changes shape; fall back to `detail`.

### `listHireRequests(api): Promise<{ requests: HireRequest[] }>`  `GET /app/hire`
The account's hire requests, newest first (max 100).

### `requestHire(api, domainId, opts?: { check?: string; note?: string }): Promise<{ duplicate: boolean; request: HireRequest }>`  `POST /app/hire`
The owner asks TITANOS to do a fix for them. It is an ask only: no price is agreed, nothing is charged, nothing on the domain changes. Say exactly that in the UI, and that we reply by email.
- `domainId` required, must be the account's verified domain.
- `check` optional, `^[A-Z-]{2,8}$` (for example `SPF`); omit it for "the whole domain".
- `note` optional, up to 1000 characters.
- `201` with `duplicate: false` for a new request, `200` with `duplicate: true` and the existing request when an open request for the same domain and check already exists (no second alert).
- Errors: `400 invalid_domain | invalid_check | invalid_note | note_too_long`, `404 not_found`, `403 domain_not_verified`, `429 too_many_open_requests` (20 open per account), `503 hire_unavailable` (door not wired).
```ts
HireRequest = { id: string; domainId: string; domain: string; check: string | null; note: string;
                status: "open" | "closed"; createdAt: number;
                alerted: boolean }   // true once the Telegram alert to Kyle went out
```
**Alerting.** Kyle is alerted through the existing Telegram notifier (the same one the booking door uses, secrets `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`). If those secrets are absent or Telegram fails, the request is still STORED and `alerted` is `false`. The UI must not promise an instant human reply: say "We have your request" and show `alerted` only if you want to be exact. `status` only ever moves to `closed` by hand in D1; there is no owner or operator route for it yet.

**Deploy note (GATE5, not done here).** Needs migration `portal-api/migrations/0030_hire_requests.sql` applied to D1 before `POST /app/hire` works in production; until then it returns a 500. Nothing was applied or deployed by this change.

## Error codes added
`hire_unavailable`, `too_many_open_requests`, `invalid_check`, `note_too_long` (text in `OWNER_ERRORS`).
