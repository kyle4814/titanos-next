#!/usr/bin/env bash
# Wrapper so scripts/cloud_check.sh (plain `node`, tail -20) can run the seo2 gate with the loader flags test_manifest.txt uses.
# Prints only non-PASS lines so a failure is visible in the tail.
set -uo pipefail
cd "$(dirname "$0")/.."
node --no-warnings --import ./scripts/llms_loader.mjs --experimental-strip-types scripts/test_seo2.mjs | grep -v '^PASS'
exit "${PIPESTATUS[0]}"
