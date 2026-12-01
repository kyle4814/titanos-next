#!/usr/bin/env bash
# cloud_check.sh <40-hex SHA> <check>...: run an agent's CHECKS for one exact commit on the cloud test runner instead of
# the laptop. Checks (allowlist, nothing else runs):
#   tsc                      npx tsc --noEmit -p .
#   portal-api               cd portal-api && npm test
#   test:scripts/<file>      node (or bash for .sh) one test from scripts/, e.g. test:scripts/test_app_shell.mjs
#   build                    npm run build (the static export; a test that reads out/ needs it first)
# Why (Kyle 2026-12-01, "Yes lets do it"): the laptop hit load 37.6 on 8 cores with 6 workflow agents each running tsc,
# Playwright and builds locally; the thinking is cheap, the checks are what starve it. cloud_build.sh stays the deploy gate.
# node_modules is cached on the runner per package-lock.json hash (no npm ci per check: the runner disk was 90% full).
# At most 2 checks run at once on the runner (4 cores); the rest wait for a slot.
# Exit: 0 all checks green; 2 bad usage or runner not configured; anything else = a check failed.
set -euo pipefail
SRC="${1:-}"; shift || true
[[ "$SRC" =~ ^[0-9a-f]{40}$ ]] || { echo "cloud_check: need a full 40-hex SHA first, got '${SRC}'" >&2; exit 2; }
[ "$#" -ge 1 ] || { echo "cloud_check: name at least one check (tsc, portal-api, build, test:scripts/<file>)" >&2; exit 2; }
for c in "$@"; do
  case "$c" in
    tsc|portal-api|build) ;;
    test:scripts/*) f="${c#test:}"; [[ "$f" =~ ^scripts/[A-Za-z0-9_.-]+\.(mjs|sh)$ ]] || { echo "cloud_check: bad test path '$f'" >&2; exit 2; } ;;
    *) echo "cloud_check: '$c' is not an allowed check" >&2; exit 2 ;;
  esac
done
REPO_ROOT="$(git rev-parse --show-toplevel)"; cd "$REPO_ROOT"
HOST="${VERIFY_REMOTE_HOST:-$(cat "$HOME/.titanos/verify_remote_host" 2>/dev/null || true)}"
KEY="${VERIFY_REMOTE_KEY:-$HOME/.ssh/titanos_cloud}"
PIN="${VERIFY_REMOTE_KNOWN_HOSTS:-$HOME/.titanos/cloud_known_hosts}"
if [ -z "$HOST" ] || [ ! -r "$KEY" ] || [ ! -s "$PIN" ]; then
  echo "cloud_check: the cloud runner is not configured (host, key or pinned known_hosts missing)" >&2; exit 2
fi
git cat-file -e "$SRC^{commit}" 2>/dev/null || { echo "cloud_check: $SRC is not a commit here (commit first)" >&2; exit 2; }
SSH=(ssh -i "$KEY" -o BatchMode=yes -o ConnectTimeout=8 -o ServerAliveInterval=30 -o StrictHostKeyChecking=yes
     -o "UserKnownHostsFile=$PIN" -o GlobalKnownHostsFile=/dev/null)
LOCKH="$(git show "$SRC:package-lock.json" | sha256sum | cut -c1-16)"
APIH="$(git show "$SRC:portal-api/package.json" 2>/dev/null | sha256sum | cut -c1-16)"
DIR="gates/check-${SRC:0:12}-$(date +%Y%m%d%H%M%S)-$$"
echo "  cloud_check: ~/$DIR ($*)"
git archive --format=tar "$SRC" | "${SSH[@]}" "$HOST" "mkdir -p \"\$HOME/$DIR\" && tar -xf - -C \"\$HOME/$DIR\""
SRC_EPOCH="$(git show -s --format=%ct "$SRC")"
"${SSH[@]}" "$HOST" bash -s -- "$DIR" "$LOCKH" "$APIH" "$SRC_EPOCH" "$@" <<'REMOTE'
set -u
DIR="$1"; LOCKH="$2"; APIH="$3"; EPOCH="$4"; shift 4
export PATH="$HOME/node22/bin:$PATH" CI=1 FIGFRESH_KERNEL=/nonexistent-kernel-on-runner
[[ "$EPOCH" =~ ^[0-9]+$ ]] && export SOURCE_DATE_EPOCH="$EPOCH"
CACHE="$HOME/gates/nm-cache"; mkdir -p "$CACHE"
# one of 2 slots (4-core runner); wait up to 40 min for a free one
got=""
for i in $(seq 1 480); do
  for s in 1 2; do exec {fd}>"$CACHE/.slot$s"; if flock -n "$fd"; then got=$s; break 2; fi; exec {fd}>&-; done
  sleep 5
done
[ -n "$got" ] || { echo "cloud_check: no runner slot in 40 min"; exit 20; }
cd "$HOME/$DIR" || exit 10
ensure_nm() { # $1 = cache key, $2 = package dir
  local key="$1" pdir="$2" c="$CACHE/$1"
  ( flock 8
    if [ ! -d "$c/node_modules" ]; then
      rm -rf "$c.tmp"; mkdir -p "$c.tmp"; cp "$pdir"/package*.json "$c.tmp/"
      ( cd "$c.tmp" && if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi ) >"$c.log" 2>&1 \
        || { echo "npm install FAILED for $pdir"; tail -30 "$c.log"; exit 11; }
      rm -rf "$c"; mv "$c.tmp" "$c"
    fi ) 8>"$CACHE/.install.lock" || exit 11
  ln -sfn "$c/node_modules" "$pdir/node_modules"
}
ensure_nm "root-$LOCKH" .
rc=0
for c in "$@"; do
  echo "--- $c"
  case "$c" in
    tsc) timeout 900 npx tsc --noEmit -p . 2>&1 | tail -30; r=${PIPESTATUS[0]} ;;
    build) timeout 2400 npm run build >build.log 2>&1; r=$?; tail -15 build.log ;;
    portal-api) ensure_nm "api-$APIH" portal-api; ( cd portal-api && timeout 1200 npm test ) >api.log 2>&1; r=$?; tail -20 api.log ;;
    test:*) f="${c#test:}"; case "$f" in *.sh) timeout 1200 bash "$f" ;; *) timeout 1200 node "$f" ;; esac >t.log 2>&1; r=$?; tail -20 t.log ;;
  esac
  echo "--- $c: $([ "$r" = 0 ] && echo PASS || echo "FAIL rc=$r")"; [ "$r" = 0 ] || rc=1
done
[ -n "$DIR" ] && cd "$HOME" && rm -rf -- "$HOME/$DIR"   # node_modules is a symlink into the cache, so this removes only the checkout
exit $rc
REMOTE
