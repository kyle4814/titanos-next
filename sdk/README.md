# TITANOS SDKs and CLI

Clients for the TITANOS REST API v1, generated from one OpenAPI 3.1 file.

| Piece | Where | Install (once published) | Status |
|---|---|---|---|
| TypeScript SDK | `sdk/ts` | `npm install @titanos/sdk` | Built and tested against a mock server. Not published to npm. |
| Python SDK | `sdk/python` | `pip install titanos-sdk` | Built and tested against a mock server. Not published to PyPI. |
| CLI | `sdk/cli` | `pip install titanos-cli`, then `titanos scan example.com` | Built and tested against a mock server. Not published to PyPI. |

Until they are published, use them from a checkout of this repository (each README shows how).

## What "tested" means here

The tests run every operation in `sdk/spec/titanos.v1.json` through the SDK against a mock server that is itself driven by that file. They prove the SDK sends the right method, path, parameters, headers and body, parses problem+json errors, retries and paginates. They do not prove the live API is deployed, and they were not run against it. The REST API lane (branch `w52/api`) is not deployed at the time of writing, so the default base URL points at a host that may not answer yet. Pass `baseUrl` / `base_url` (or `TITANOS_BASE_URL`) to point at wherever the API is running.

## How it is generated

`node sdk/scripts/generate.mjs` reads `sdk/spec/titanos.v1.json` and writes `sdk/ts/src/generated.ts` (types, operation table, one typed method per operation, async page iterators) and `sdk/python/titanos/_generated.py` (TypedDicts, operation table, one method per operation, `iter_*` page helpers). Hand-written code is only the transport: `client.ts`, `client.py`, `errors.*`. `--check` fails when a generated file differs from the spec, so the SDKs cannot drift from the API.

`sdk/spec/titanos.v1.json` is a pinned copy of `public/openapi/titanos.v1.json` from the REST API lane (commit b48db0427 on `w52/api`). When that lane merges, replace the pinned copy with that file (or point `SPEC_PATH` at it) and run the generator. New operations then appear in both SDKs with no hand edits.

## Behaviour shared by both SDKs

- Key from the `apiKey` option or `TITANOS_API_KEY`. The key is never printed in errors, `repr` or JSON output.
- Every non-2xx answer becomes `TitanosError` with `status`, `code`, `detail`, `requestId`, `needs` (the missing scope) and `retryAfter`.
- Retries (default 2) on 429, 502, 503, 504 and network errors, honouring `Retry-After` up to a cap. Reads and writes that carry an idempotency key are retried; the same key is reused on every attempt, so a retried write is answered from the first result and never done twice.
- Writes get an `Idempotency-Key` automatically; pass your own to make a retry from your side safe too.
- List operations have a page iterator that follows `next_cursor` (`iterListDomains` in TypeScript, `iter_list_domains` in Python).

## Run the checks

On the cloud runner: `scripts/cloud_check.sh <sha> test:scripts/test_sdk.mjs`. The script runs the drift check, the TypeScript tests, the Python tests and the CLI tests.
