#!/usr/bin/env node
// Runs the iPaaS subscribe door's own test file on its own and prints every failure in full (the portal-api suite shows only the tail of its log).
//   scripts/cloud_check.sh <sha> test:scripts/test_ipaas_backend.mjs
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const api = join(dirname(fileURLToPath(import.meta.url)), "../portal-api");
const r = spawnSync(process.execPath, ["--experimental-strip-types", "--disable-warning=ExperimentalWarning", "--test", "test/ipaas.test.ts"], { cwd: api, encoding: "utf8" });
const lines = (r.stdout + r.stderr).split("\n");
console.log(lines.filter((l) => /^(not ok|ok|# (tests|pass|fail))|error:|expected|actual|message:/i.test(l.trim())).slice(0, 80).join("\n"));
process.exit(r.status ?? 1);
