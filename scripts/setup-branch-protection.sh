#!/usr/bin/env bash
# setup-branch-protection.sh
#
# Configure branch protection rules on main and develop for build-swift-now,
# and set up required GitHub Actions secrets.
#
# REQUIRED PAT PERMISSIONS:
#   - Administration: write   (for branch protection rules)
#   - Actions secrets: write  (for setting CI/CD secrets)
#   - Contents: write         (for pushing code)
#
# Usage:
#   gh auth login --with-token < pat_token.txt
#   ./scripts/setup-branch-protection.sh
#
# Or set GITHUB_TOKEN / GH_TOKEN environment variable:
#   GITHUB_TOKEN=github_pat_xxx ./scripts/setup-branch-protection.sh
#
# To generate a properly-scoped PAT, run:
#   ./scripts/rotate-github-pat.sh

set -euo pipefail

REPO="artisanal-iq/build-swift-now"

if ! command -v gh &>/dev/null; then
  echo "Error: gh CLI not found. Install it from https://cli.github.com/"
  exit 1
fi

echo "=== Branch Protection & Secrets Setup for $REPO ==="
echo

# --------------------------------------------------
# 1. Branch Protection: main
# --------------------------------------------------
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

# --------------------------------------------------
# 2. Branch Protection: develop
# --------------------------------------------------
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

# --------------------------------------------------
# 3. GitHub Actions Secrets
# --------------------------------------------------
echo "Setting up GitHub Actions secrets..."

# Deploy webhook secret (used by deploy workflow)
if [ -z "${DEPLOY_WEBHOOK_SECRET:-}" ]; then
  warn "DEPLOY_WEBHOOK_SECRET not set — skip deploy webhook secret"
else
  if gh secret set DEPLOY_WEBHOOK_SECRET --body "$DEPLOY_WEBHOOK_SECRET" --repo "$REPO" 2>/dev/null; then
    echo "  ✅ DEPLOY_WEBHOOK_SECRET set"
  else
    echo "  ❌ Failed. Check PAT has 'Actions secrets: write' permission."
  fi
fi

echo
echo "=== Done ==="

# Helper: print a warning message without exiting (set -e compat)
warn() { echo "  ⚠  $*" >&2; }
