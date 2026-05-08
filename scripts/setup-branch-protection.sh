#!/usr/bin/env bash
# setup-branch-protection.sh
#
# Configure branch protection rules on main and develop for build-swift-now.
# Requires a GitHub PAT with "Administration: write" permission on the repo.
#
# Usage:
#   GITHUB_TOKEN=ghp_xxx ./scripts/setup-branch-protection.sh
#
# Alternatively:
#   gh auth login --with-token < ghp_token.txt
#   ./scripts/setup-branch-protection.sh

set -euo pipefail

REPO="artisanal-iq/build-swift-now"

if ! command -v gh &>/dev/null; then
  echo "Error: gh CLI not found. Install it from https://cli.github.com/"
  exit 1
fi

echo "=== Branch Protection Setup for $REPO ==="
echo

# --- Protect main ---
echo "Setting branch protection on 'main'..."
if gh api "repos/$REPO/branches/main/protection" --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["lint","typecheck","test","build"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true,"require_code_owner_reviews":true}' \
  --field restrictions=null; then
  echo "  ✅ main branch protection enabled"
else
  echo "  ❌ Failed. Check PAT has 'Administration: write' permission."
fi

echo

# --- Protect develop ---
echo "Setting branch protection on 'develop'..."
if gh api "repos/$REPO/branches/develop/protection" --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["lint","test"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true}' \
  --field restrictions=null; then
  echo "  ✅ develop branch protection enabled"
else
  echo "  ❌ Failed. Check PAT has 'Administration: write' permission."
fi

echo
echo "=== Done ==="
