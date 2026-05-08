# Branch Protection Rules

These rules should be configured in the GitHub repository settings under **Settings > Branches > Add branch protection rule**.

## Required PAT Permissions

The GitHub Personal Access Token (PAT) used for CI/CD operations must have the following
**fine-grained repository permissions**:

| Permission          | Level  | Purpose                                   |
|---------------------|--------|-------------------------------------------|
| Administration      | Write  | Apply branch protection rules             |
| Actions secrets     | Write  | Manage CI/CD secrets in GitHub Actions    |
| Contents            | Write  | Push code, create releases                |
| Metadata            | Read   | Required (auto-granted with any token)    |
| Pull requests       | Write  | Create/update PRs via automation          |
| Commit statuses     | Write  | Report CI status to PRs                   |

> **Security note:** Never hardcode the PAT in git remote URLs or source code.
> Use `gh auth login --with-token` or the `GITHUB_TOKEN` environment variable.
> See `scripts/rotate-github-pat.sh` for the full setup procedure.

## `main` Branch Protection

| Setting | Value |
|---------|-------|
| Require pull request reviews | ✅ |
| Required approving reviews | 1 |
| Dismiss stale reviews | ✅ |
| Require review from Code Owners | ✅ |
| Require status checks | ✅ |
| Require branches to be up-to-date | ✅ |
| Status checks required | `lint`, `typecheck`, `test`, `build` |
| Require conversation resolution | ✅ |
| Require signed commits | ❌ (optional) |
| Include administrators | ✅ |
| Restrict who can push | Only CI/CD bot |
| Allow force pushes | ❌ |
| Allow deletions | ❌ |

## `develop` Branch Protection

| Setting | Value |
|---------|-------|
| Require pull request reviews | ✅ |
| Required approving reviews | 1 |
| Dismiss stale reviews | ✅ |
| Require status checks | ✅ |
| Status checks required | `lint`, `test` |
| Require conversation resolution | ✅ |
| Include administrators | ✅ |
| Allow force pushes | ❌ |
| Allow deletions | ❌ |

## Configuration Script

You can enforce these rules via the GitHub API or the `gh` CLI:

```bash
# Example: protect main branch
gh api repos/:owner/:repo/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["lint","typecheck","test","build"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true,"require_code_owner_reviews":true}' \
  --field restrictions=null
```
