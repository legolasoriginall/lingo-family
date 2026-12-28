#!/usr/bin/env bash
# Static-export the Next.js app into docs/ for GitHub Pages.
#
# GitHub Pages serves the /docs folder, so after this script runs + push,
# https://legolasoriginall.github.io/lingo-family/ shows the SAME app
# as this project (not the legacy vanilla site).
#
# Notes:
# - `output: export` has no server, so src/app/api is parked during the
#   build and restored afterwards (trap guarantees restore on failure).
#   Clients degrade gracefully: dictionary falls back to local SEED data,
#   leaderboard shows empty, activity pings are fire-and-forget.
# - The normal sandbox/Vercel build is untouched (no env vars = server build).
set -euo pipefail
cd "$(dirname "$0")/.."

API_DIR="src/app/api"
HIDDEN=".pages-api.hidden"

restore() {
  if [ -d "$HIDDEN" ]; then
    rm -rf "$API_DIR"
    mv "$HIDDEN" "$API_DIR"
    echo "← API routes restored"
  fi
}
trap restore EXIT

if [ -d "$API_DIR" ]; then
  mv "$API_DIR" "$HIDDEN"
  echo "→ API routes parked for static export"
fi

npx tsx scripts/gen-counts.ts
export LINGO_PAGES_EXPORT=1
export NEXT_PUBLIC_BASE_PATH=/lingo-family
npx next build

echo "→ syncing out/ to docs/"
rm -rf docs
mkdir -p docs
cp -a out/. docs/
touch docs/.nojekyll
rm -rf out
echo "✓ docs/ refreshed ($(find docs -type f | wc -l) files)"

# restore runs via trap
trap - EXIT
restore
git status --short | head -30 || true
