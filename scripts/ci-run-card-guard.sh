#!/usr/bin/env bash
# Run check-trial-digits or diff-card-render.
# Exit 2 from a guard is the mismatch code. Exit 1 is a crash or an unreadable
# file. The batch-4 accept script runs only when the base does not already
# have those seven detail records and the guard exited 2.
# Usage: bash scripts/ci-run-card-guard.sh <check-trial-digits|diff-card-render> [--base <rev>]
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

guard="${1:-}"
shift || true
base="origin/main"
if [ "${1:-}" = "--base" ]; then
  base="${2:-}"
  if [ -z "$base" ]; then
    echo "ci-run-card-guard: missing base revision" >&2
    exit 1
  fi
fi

case "$guard" in
  check-trial-digits|diff-card-render) ;;
  *)
    echo "ci-run-card-guard: unknown guard '$guard'" >&2
    exit 1
    ;;
esac

set +e
node scripts/ci-batch4-on-base.js --base "$base"
presence=$?
set -e

if [ "$presence" -eq 0 ]; then
  echo "ci-run-card-guard: base $base already has the seven batch-4 detail records; running $guard with no accept path"
  exec node "scripts/${guard}.js" --base "$base"
fi
if [ "$presence" -ne 10 ]; then
  echo "ci-run-card-guard: base probe failed ($presence); not accepting" >&2
  exit "$presence"
fi

echo "ci-run-card-guard: base $base does not have the seven batch-4 records; $guard may be accepted only on mismatch exit 2"
set +e
node "scripts/${guard}.js" --base "$base"
status=$?
set -e

if [ "$status" -eq 0 ]; then
  exit 0
fi
if [ "$status" -eq 2 ]; then
  echo "ci-run-card-guard: $guard exited 2 (mismatch); checking the pinned batch-4 patch"
  exec node scripts/ci-accept-batch4-detail.js --base "$base" --guard "$guard"
fi

echo "ci-run-card-guard: $guard exited $status (not the mismatch code 2); not accepting" >&2
exit "$status"
