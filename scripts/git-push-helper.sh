#!/usr/bin/env bash
# Helper: push current branch to origin using GITHUB_TOKEN / GH_TOKEN
# Usage: GITHUB_TOKEN=ghp_xxx ./scripts/git-push-helper.sh [branch]
set -euo pipefail

BRANCH="${1:-$(git rev-parse --abbrev-ref HEAD)}"
TOKEN="${GITHUB_TOKEN:-${GH_TOKEN:-}}"

if [ -z "$TOKEN" ]; then
  echo "❌ GITHUB_TOKEN (یا GH_TOKEN) ست نشده است."
  echo "   export GITHUB_TOKEN=\"ghp_xxx...\" و دوباره اجرا کنید."
  echo "   راهنما: docs/arena-sandbox-fa.md"
  exit 1
fi

# Read remote without credentials
REMOTE_URL="$(git remote get-url origin)"
# Normalize to owner/repo path
REPO_PATH="$(echo "$REMOTE_URL" | sed -E 's#.*github\.com[:/]##; s#^https://[^@]+@##; s#\.git$##')"
if [ -z "$REPO_PATH" ]; then
  REPO_PATH="legolasoriginall/lingo-family"
fi

echo "→ pushing branch '$BRANCH' to github.com/$REPO_PATH ..."

# Useask-pass style without leaking token in process list / logs
ASKPASS="$(mktemp)"
chmod 700 "$ASKPASS"
printf '#!/bin/sh\necho "%s"\n' "$TOKEN" > "$ASKPASS"

# Token as username (works for classic + fine-grained PATs with contents:write)
GIT_ASKPASS="$ASKPASS" GIT_TERMINAL_PROMPT=0 git push "https://x-access-token@github.com/${REPO_PATH}.git" "$BRANCH"

rm -f "$ASKPASS"
echo "✅ push موفق شد."
