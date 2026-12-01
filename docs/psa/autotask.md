# Autotask PSA connector

Review date: 2026-12-01. Next review due: 2027-12-01.
Status: BUILT, TESTED AGAINST A SIMULATED SERVER ONLY. Not tested against a live tenant. Catalogue stays PLANNED until a design partner MSP smoke receipt exists.

## Basis of this note
Written from the vendor's public REST API shape as known on the review date. Not verified live and the vendor documentation was not fetched in this lane. Treat every path and field as UNVERIFIED until the first smoke test.

## Requests (`portal-api/src/psa/autotask.ts`)
Base: the customer's zone URL, `https://webservicesN.autotask.net/ATServicesRest/V1.0`. When the owner leaves the address blank, the route asks `GET https://webservices.autotask.net/ATServicesRest/V1.0/zoneInformation?user=<API user>` and vets the returned URL like any customer supplied address.

| Purpose | Request |
|---|---|
| Test connection | `GET /Version` |
| Create ticket | `POST /Tickets` with `companyID`, `title`, `description`, `queueID`, `status`, `priority`, `dueDateTime` (required by Autotask, set to three days out), optional `ticketType`, `source` |
| Add note | `POST /Tickets/{id}/Notes` with `title`, `description`, `noteType: 1`, `publish: 1` |
| Read state | `GET /Tickets/{id}` |
| Resolve or reopen | `PATCH /Tickets` with `{id, status}` |

## Authentication
Three headers on every call: `UserName`, `Secret`, `ApiIntegrationCode`. Sealed at rest as for ConnectWise.

## Defaults to confirm
Status 1 (New) and 5 (Complete) are the standard values in a default tenant; the mapping can override both. Priority ids are per tenant and come from the priority map.
