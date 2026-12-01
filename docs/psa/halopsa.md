# HaloPSA connector

Review date: 2026-12-01. Next review due: 2027-12-01.
Status: BUILT, TESTED AGAINST A SIMULATED SERVER ONLY. Not tested against a live tenant. Catalogue stays PLANNED until a design partner MSP smoke receipt exists.

## Basis of this note
Written from the vendor's public REST API shape as known on the review date. Not verified live; the vendor documentation was not fetched in this lane. Every path and field is UNVERIFIED until the first smoke test.

## Requests (`portal-api/src/psa/halopsa.ts`)
Base: the tenant host, `https://<tenant>.halopsa.com`.

| Purpose | Request |
|---|---|
| Token | `POST /auth/token`, form `grant_type=client_credentials`, `client_id`, `client_secret`, `scope=all` (fetched per delivery, never stored) |
| Test connection | token, then `GET /api/Tickets?count=1` |
| Create ticket | `POST /api/Tickets` with an ARRAY body `[{summary, details, client_id, tickettype_id, priority_id?, team_id?, source?, status_id?}]` |
| Add note | `POST /api/Actions` with `[{ticket_id, note, hiddenfromuser: false, outcome: "Note"}]` |
| Read state | `GET /api/Tickets/{id}` |
| Resolve or reopen | `POST /api/Tickets` with `[{id, status_id}]` |

## Authentication
OAuth2 client credentials from an application created in Halo (client id and secret), sealed at rest. Create the application with an agent whose role can create and update tickets only.

## Defaults to confirm
Status 1 (New) and 9 (Closed) are assumed defaults; the mapping can override both.
