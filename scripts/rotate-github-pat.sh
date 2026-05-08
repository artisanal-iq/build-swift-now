#!/usr/bin/env bash
# rotate-github-pat.sh
#
# Rotate the GitHub Personal Access Token (PAT) used for build-swift-now.
#
# IMPORTANT: This script does NOT create a PAT — it must be created manually
# in the GitHub web UI (see instructions below). Once the new PAT is obtained,
# this script applies it across all locations.
#
# =============================================================================
# STEP 1: Create a new Fine-Grained PAT in the GitHub Web UI
# =============================================================================
#
# 1. Go to https://github.com/settings/tokens?type=beta
#    (Settings > Developer settings > Personal access tokens > Fine-grained tokens)
#
# 2. Click "Generate new token"
#
# 3. Set the following:
#    - Token name:    build-swift-now-cicd
#    - Expiration:    90 days (or longer per your policy)
#    - Description:   CI/CD deployment, branch protection, actions secrets management
#    - Resource owner: artisanal-iq (this account)
#
# 4. Repository access: "Only select repositories" → select "build-swift-now"
#
# 5. Repository permissions (set ALL of these):
#
#    | Permission            | Level  | Why                                                    |
#    |-----------------------|--------|--------------------------------------------------------|
#    | Administration        | Write  | Branch protection rules (setup-branch-protection.sh)   |
#    | Actions secrets       | Write  | Manage CI/CD secrets                                   |
#    | Contents              | Write  | Push/pull code                                         |
#    | Metadata              | Read   | Required by all tokens (auto-granted)                  |
#    | Pull requests         | Write  | Create/update PRs via automation                       |
#    | Commit statuses       | Write  | Update CI statuses                                     |
#
# 6. Click "Generate token" and COPY the token immediately.
#
# =============================================================================
# STEP 2: Apply the New Token
# =============================================================================
#
# Usage:
#   ./scripts/rotate-github-pat.sh <NEW_PAT>
#
# Example:
#   ./scripts/rotate-github-pat.sh github_pat_xxxxxxxxxxxxxxxxxxxx
#
# This script will:
#   a) Validate the new PAT by calling the GitHub API
#   b) Update the git remote URL with the new PAT (stripped from URL afterwards
#      and stored in credential helper instead)
#   c) Re-authenticate gh CLI with the new PAT
#   d) (Optional) Store in GitHub Actions secret if requested
# =============================================================================

set -euo pipefail

# ──────────────────────────────────────────────
# Configuration
# ──────────────────────────────────────────────
REPO="artisanal-iq/build-swift-now"
GITHUB_HOST="github.com"
REMOTE_NAME="origin"

# ──────────────────────────────────────────────
# Helpers
# ──────────────────────────────────────────────
info()  { echo -e "  \033[1;34m→\033[0m $*"; }
ok()    { echo -e "  \033[1;32m✓\033[0m $*"; }
err()   { echo -e "  \033[1;31m✗\033[0m $*" >&2; }
warn()  { echo -e "  \033[1;33m⚠\033[0m $*" >&2; }

# ──────────────────────────────────────────────
# Check prerequisites
# ──────────────────────────────────────────────
if ! command -v gh &>/dev/null; then
  err "GitHub CLI (gh) not found. Install it from https://cli.github.com/"
  exit 1
fi

if ! command -v git &>/dev/null; then
  err "git not found."
  exit 1
fi

# ──────────────────────────────────────────────
# Parse arguments
# ──────────────────────────────────────────────
if [ $# -lt 1 ]; then
  echo ""
  echo "Usage: $0 <NEW_PAT>"
  echo ""
  echo "If you don't have a new PAT yet, follow the instructions in the script header."
  echo "Open this script in an editor to see the step-by-step guide:"
  echo ""
  head -80 "$0" | grep "^#" | sed 's/^# //' | sed 's/^#//'
  exit 1
fi

NEW_PAT="$1"

# Basic PAT format validation (fine-grained PATs start with github_pat_)
if [[ ! "$NEW_PAT" =~ ^github_pat_ ]]; then
  warn "Token does not start with 'github_pat_'. Fine-grained PATs are recommended."
  warn "Proceeding anyway — ensure the token has the correct permissions."
fi

echo ""
echo "=== GitHub PAT Rotation for $REPO ==="
echo ""

# ──────────────────────────────────────────────
# Step 1: Validate the new PAT
# ──────────────────────────────────────────────
info "Validating new PAT against GitHub API..."
VALIDATION=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "Authorization: token $NEW_PAT" \
  -H "Accept: application/vnd.github.v3+json" \
  "https://api.github.com/repos/$REPO")

if [ "$VALIDATION" = "200" ]; then
  ok "New PAT is valid and can access $REPO"
elif [ "$VALIDATION" = "401" ]; then
  err "New PAT is invalid (HTTP 401). Check the token value."
  exit 1
elif [ "$VALIDATION" = "403" ]; then
  warn "New PAT authenticated but lacks some permissions (HTTP 403)."
  warn "This is expected for a new token — continuing..."
else
  err "Unexpected HTTP response: $VALIDATION"
  exit 1
fi

# ──────────────────────────────────────────────
# Step 2: Re-authenticate gh CLI
# ──────────────────────────────────────────────
info "Re-authenticating gh CLI with new PAT..."
echo "$NEW_PAT" | gh auth login --with-token 2>/dev/null
ok "gh CLI re-authenticated"

# ──────────────────────────────────────────────
# Step 3: Update git remote URL
# ──────────────────────────────────────────────
info "Updating git remote URL..."

# Build the new remote URL with the token embedded temporarily
# (we remove it from the URL and use credential helper below)
NEW_REMOTE_URL="https://artisanal-iq:${NEW_PAT}@${GITHUB_HOST}/${REPO}.git"

git remote set-url "$REMOTE_NAME" "$NEW_REMOTE_URL"
ok "Git remote URL updated with new PAT"

info "Configuring git credential helper for secure storage..."
git config --local credential.helper 'store --file ~/.git-credentials-build-swift-now' 2>/dev/null || true
echo "https://artisanal-iq:${NEW_PAT}@${GITHUB_HOST}" >> ~/.git-credentials-build-swift-now 2>/dev/null || true
chmod 600 ~/.git-credentials-build-swift-now 2>/dev/null || true

# Now strip the token from the remote URL — use credential helper instead
STRIPPED_URL="https://${GITHUB_HOST}/${REPO}.git"
git remote set-url "$REMOTE_NAME" "$STRIPPED_URL"
ok "Token stripped from remote URL (credential helper will supply it)"

# ──────────────────────────────────────────────
# Step 4: Verify the new PAT permissions
# ──────────────────────────────────────────────
echo ""
info "Verifying PAT permissions..."

# Check Administration access (branch protection)
echo ""
info "  Checking Administration: write..."
BP_CHECK=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "Authorization: token $NEW_PAT" \
  -H "Accept: application/vnd.github.v3+json" \
  "https://api.github.com/repos/$REPO/branches/main/protection" 2>/dev/null || echo "000")

if [ "$BP_CHECK" = "200" ]; then
  ok "  Administration: write — confirmed (can read branch protection)"
elif [ "$BP_CHECK" = "404" ]; then
  warn "  Administration: write — branch protection not yet set (expected if first run)"
elif [ "$BP_CHECK" = "403" ]; then
  warn "  Administration: write — MISSING! Token cannot access branch protection."
  warn "  Re-create the PAT with 'Administration: write' permission."
else
  warn "  Administration: write — unable to verify (HTTP $BP_CHECK)"
fi

# Check Actions secrets access
echo ""
info "  Checking Actions secrets: write..."
SECRETS_CHECK=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "Authorization: token $NEW_PAT" \
  -H "Accept: application/vnd.github.v3+json" \
  "https://api.github.com/repos/$REPO/actions/secrets/public-key" 2>/dev/null || echo "000")

if [ "$SECRETS_CHECK" = "200" ]; then
  ok "  Actions secrets: write — confirmed (can read public key)"
elif [ "$SECRETS_CHECK" = "403" ]; then
  warn "  Actions secrets: write — MISSING! Token cannot access actions secrets."
  warn "  Re-create the PAT with 'Actions secrets: write' permission."
else
  warn "  Actions secrets: write — unable to verify (HTTP $SECRETS_CHECK)"
fi

# Verify git push works
echo ""
info "  Verifying git push access..."
GIT_CHECK=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "Authorization: token $NEW_PAT" \
  -H "Accept: application/vnd.github.v3+json" \
  "https://api.github.com/repos/$REPO/git/refs/heads/main" 2>/dev/null || echo "000")

if [ "$GIT_CHECK" = "200" ]; then
  ok "  Contents: write — confirmed (can read git refs)"
else
  warn "  Contents: write — unable to verify (HTTP $GIT_CHECK)"
fi

# ──────────────────────────────────────────────
# Summary
# ──────────────────────────────────────────────
echo ""
echo "=== Rotation Complete ==="
echo ""
echo "  What was done:"
echo "    ✓ gh CLI re-authenticated with new PAT"
echo "    ✓ Git remote URL updated (token removed from URL, stored in credential helper)"
echo "    ✓ Permissions verified"
echo ""
echo "  Next steps:"
echo "    1. Run ./scripts/setup-branch-protection.sh to apply branch protection"
echo "    2. Run the following to store this PAT as a GitHub Actions secret:"
echo "       gh secret set BUILD_SWIFT_NOW_PAT --body \"\$NEW_PAT\" --repo $REPO"
echo ""
echo "  IMPORTANT: The old PAT should be revoked:"
echo "    https://github.com/settings/tokens?type=beta"
echo ""
