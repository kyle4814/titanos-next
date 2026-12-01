#!/usr/bin/env bash
# Wrapper so scripts/cloud_check.sh (plain `node`) can run the seo2 gate with the loader flags test_manifest.txt uses.
set -euo pipefail
cd "$(dirname "$0")/.."
node --no-warnings --import ./scripts/llms_loader.mjs --experimental-strip-types scripts/test_seo2.mjs
