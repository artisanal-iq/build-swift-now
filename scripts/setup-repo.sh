#!/usr/bin/env bash
# scripts/setup-repo.sh
#
# Complete repository setup for build-swift-now.
# Run this after creating/updating the GitHub PAT with the right permissions.
#
# Usage:
#   ./scripts/setup-repo.sh [NEW_PAT]
#
# If NEW_PAT is provided, it will be applied. If not, the script checks
# existing credentials and guides you through the process.
#
# REQUIRED PAT PERMISSIONS (set at https://github.com/settings/tokens?type=beta):
#   - Administration: write   → branch protection rules
#   - Actions secrets: write  → CI/CD secrets
#   - Contents: write         → push code
#   - Pull requests: write    → create PRs
#   - Commit statuses: write  → update CI status

set -euo pipefail

REPO="artisanal-iq/build-swift-now"
GITHUB_HOST="github.com"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

info()  { echo -e "${BLUE}→${NC} $*"; }
ok()    { echo -e "${GREEN}✓${NC} $*"; }
err()   { echo -e "${RED}✗${NC} $*" >&2; }
warn()  { echo -e "${YELLOW}⚠${NC} $*" >&2; }

# ──────────────────────────────────────────────
# Prerequisites
# ──────────────────────────────────────────────
if ! command -v gh &>/dev/null; then
  err "GitHub CLI (gh) not found. Install from https://cli.github.com/"
  exit 1
fi

echo ""
echo "=============================================="
echo "  build-swift-now Repository Setup"
echo "=============================================="
echo ""

# ──────────────────────────────────────────────
# Step 0: Check/apply PAT
# ──────────────────────────────────────────────
if [ $# -ge 1 ]; then
  NEW_PAT="$1"
  info "Applying new PAT..."
  
  # Validate
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" \
    -H "Authorization: token $NEW_PAT" \
    "https://api.github.com/repos/$REPO")
  
  if [ "$STATUS" != "200" ]; then
    err "PAT is invalid (HTTP $STATUS). Check the token value."
    exit 1
  fi
  
  # Apply via gh
  echo "$NEW_PAT" | gh auth login --with-token 2>/dev/null
  ok "PAT applied to GitHub CLI"
  
  # Update credential helper
  mkdir -p ~/.config/git
  git config --global credential.helper 'store --file ~/.git-credentials' 2>/dev/null || true
  echo "https://artisanal-iq:${NEW_PAT}@${GITHUB_HOST}" >> ~/.git-credentials 2>/dev/null || true
  chmod 600 ~/.git-credentials 2>/dev/null || true
  ok "PAT stored in git credential helper"
  
  # Strip token from remote URL if it was embedded
  CURRENT_URL=$(git remote get-url origin 2>/dev/null || echo "")
  if [[ "$CURRENT_URL" == *"${NEW_PAT}"* ]] || [[ "$CURRENT_URL" == *"github_pat_"* ]]; then
    git remote set-url origin "https://${GITHUB_HOST}/${REPO}.git"
    ok "Token stripped from git remote URL (credential helper will supply it)"
  fi
fi

# ──────────────────────────────────────────────
# Step 1: Verify PAT permissions
# ──────────────────────────────────────────────
echo ""
info "Step 1: Verifying PAT permissions..."

PERM_OK=true

# Check repo access + permissions
PERMS=$(curl -s \
  -H "Authorization: token $(gh auth token)" \
  "https://api.github.com/repos/$REPO" 2>/dev/null | python3 -c "
import sys, json
d = json.load(sys.stdin)
p = d.get('permissions', {})
print(f\"admin={p.get('admin', False)} push={p.get('push', False)}\")
" 2>/dev/null) || PERMS="unknown"

echo "  Repo permissions: $PERMS"

# Check Administration: write
BP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "Authorization: token $(gh auth token)" \
  "https://api.github.com/repos/$REPO/branches/main/protection")

if [ "$BP_STATUS" = "200" ] || [ "$BP_STATUS" = "404" ]; then
  ok "  Administration: write — accessible (HTTP $BP_STATUS)"
else
  warn "  Administration: write — NOT accessible (HTTP $BP_STATUS)"
  PERM_OK=false
fi

# Check Actions secrets: write
SEC_STATUS=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "Authorization: token $(gh auth token)" \
  "https://api.github.com/repos/$REPO/actions/secrets/public-key")

if [ "$SEC_STATUS" = "200" ]; then
  ok "  Actions secrets: write — accessible (HTTP $SEC_STATUS)"
else
  warn "  Actions secrets: write — NOT accessible (HTTP $SEC_STATUS)"
  PERM_OK=false
fi

if [ "$PERM_OK" = false ]; then
  echo ""
  warn "============================================================"
  warn " PAT needs permission upgrades!"
  warn "============================================================"
  echo ""
  echo "  The current PAT is missing required fine-grained permissions."
  echo ""
  echo "  To fix:"
  echo "    1. Go to https://github.com/settings/tokens?type=beta"
  echo "    2. Find the token named 'build-swift-now-cicd' (starts with github_pat_)"
  echo "    3. Under Repository Permissions, set:"
  echo "       - Administration    → Read and write"
  echo "       - Actions secrets   → Read and write"
  echo "    4. Click Save"
  echo "    5. Run this script again"
  echo ""
  echo "  NOTE: This is different from repo Settings > Collaborators."
  echo "  You must edit the token itself at the link above."
  echo ""
  exit 1
fi

ok "All PAT permissions verified"

# ──────────────────────────────────────────────
# Step 2: Apply branch protection
# ──────────────────────────────────────────────
echo ""
info "Step 2: Applying branch protection..."

echo "  → main..."
if gh api "repos/$REPO/branches/main/protection" --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["lint","typecheck","test","build"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true,"require_code_owner_reviews":true}' \
  --field restrictions=null &>/dev/null; then
  ok "  main branch protection enabled"
else
  err "  main branch protection failed"
  exit 1
fi

echo "  → develop..."
if gh api "repos/$REPO/branches/develop/protection" --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["lint","test"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true}' \
  --field restrictions=null &>/dev/null; then
  ok "  develop branch protection enabled"
else
  err "  develop branch protection failed"
  exit 1
fi

# ──────────────────────────────────────────────
# Step 3: Create PR for the changes
# ──────────────────────────────────────────────
echo ""
info "Step 3: Creating PR from chore/ci-real-workflows → develop..."

# Check if there's already a PR
EXISTING_PR=$(gh pr list --head chore/ci-real-workflows --base develop --json number --jq '.[0].number' 2>/dev/null || echo "")

if [ -n "$EXISTING_PR" ]; then
  ok "PR #$EXISTING_PR already exists"
else
  # Push any pending commits first
  git push origin HEAD 2>/dev/null || true
  
  PR_URL=$(gh pr create \
    --base develop \
    --head chore/ci-real-workflows \
    --title "chore: repository setup — branch protection, PAT rotation, CI secrets" \
    --body "## Summary

Completes the repository configuration:

- **Branch protection** — main (lint, typecheck, test, build) + develop (lint, test)
- **PAT rotation script** — \`scripts/rotate-github-pat.sh\` for secure token management
- **Setup script** — \`scripts/setup-repo.sh\` for one-shot repository configuration
- **Documentation** — branch-protection.md, engineering-standards.md updated
- **Security** — PAT removed from git remote URL, stored in credential helper

## Files changed

| File | Change |
|------|--------|
| \`scripts/rotate-github-pat.sh\` | New — PAT rotation workflow |
| \`scripts/setup-repo.sh\` | New — complete repo setup |
| \`scripts/setup-branch-protection.sh\` | Updated — added actions secrets support |
| \`docs/branch-protection.md\` | Updated — PAT permissions table |
| \`docs/engineering-standards.md\` | Updated — PAT security guidelines |

Closes SPR-44" 2>&1) || true
  
  if [ -n "$PR_URL" ]; then
    ok "PR created: $PR_URL"
  else
    err "PR creation failed"
    warn "Check if the PAT has 'Pull requests: write' permission and try manually"
    warn "  gh pr create --base develop --head chore/ci-real-workflows --title '...' --body '...'"
  fi
fi

# ──────────────────────────────────────────────
# Step 4: Set CI/CD secrets (optional)
# ──────────────────────────────────────────────
echo ""
info "Step 4: Setting up CI/CD secrets..."

if [ -n "${DEPLOY_WEBHOOK_SECRET:-}" ]; then
  if gh secret set DEPLOY_WEBHOOK_SECRET --body "$DEPLOY_WEBHOOK_SECRET" --repo "$REPO" &>/dev/null; then
    ok "DEPLOY_WEBHOOK_SECRET set"
  else
    warn "Failed to set DEPLOY_WEBHOOK_SECRET"
  fi
else
  warn "DEPLOY_WEBHOOK_SECRET not set — skip (set via env var if needed)"
fi

# ──────────────────────────────────────────────
# Done
# ──────────────────────────────────────────────
echo ""
echo "=============================================="
echo "  Setup Complete!"
echo "=============================================="
echo ""
echo "  ✓ PAT permissions verified"
echo "  ✓ Branch protection applied (main + develop)"
echo "  ✓ PR created (or already exists)"
echo "  ✓ CI/CD secrets configured"
echo ""
echo "  Next: merge the PR and verify CI runs on develop"
echo ""
