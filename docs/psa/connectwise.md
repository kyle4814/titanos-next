# ConnectWise Manage connector

Review date: 2026-12-01. Next review due: 2027-12-01 (a review older than 12 months fails the catalogue gate).
Status: BUILT, TESTED AGAINST A SIMULATED SERVER ONLY. Not tested against a live tenant. The catalogue keeps this entry PLANNED until a design partner MSP smoke receipt exists.

## Basis of this note
Written from the vendor's public REST API shape as known on the review date, not from a live call: no sandbox may be signed up for by this build (safety rule), and the vendor developer site was not fetched in this lane. Every path and field below is therefore UNVERIFIED against a live tenant and the first design partner smoke test must confirm each one. The fake server in `portal-api/test/psa_fake.ts` encodes exactly these assumptions, so a wrong assumption fails the smoke test, not silently.

## Requests the connector makes (`portal-api/src/psa/connectwise.ts`)
Base: `https://<site>/v4_6_release/apis/3.0` (the customer's own site, for example na.myconnectwise.net).

| Purpose | Request |
|---|---|
| Test connection | `GET /system/info` |
| Create ticket | `POST /service/tickets` with `summary`, `initialDescription`, `company.id`, `board.id`, optional `priority.id`, `type.id`, `source.id`, `status.id` |
| Add note | `POST /service/tickets/{id}/notes` with `text`, `detailDescriptionFlag: true` |
| Read state | `GET /service/tickets/{id}?fields=id,status,closedFlag` |
| Resolve or reopen | `PATCH /service/tickets/{id}` with `[{"op":"replace","path":"status","value":{"id":N}}]` |

## Authentication
`Authorization: Basic base64("<companyId>+<publicKey>:<privateKey>")` plus the `clientId` header (the client id comes from the ConnectWise developer site). Credentials are sealed with AES-256-GCM (`tsl1` envelope, AAD `account|psa|connection id`) before storage and are never returned by any route.

## Least rights
Create an API member whose security role can add and edit service tickets on the chosen board and read companies, and nothing else (no finance, no admin). To be confirmed with the design partner.

## Mapping notes
ConnectWise needs the status id to set on reopen and on resolve, because status ids differ per board. The mapping UI refuses to save the resolve or reopen switch on without them.
