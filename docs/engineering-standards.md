# Engineering Standards

These standards apply to all projects delivered through the `build-swift-now` SprintBuild pipeline. Every engineer — whether Coder, QA, or CTO — is expected to follow these rules.

---

## 1. Code Quality

### 1.1 Separation of Concerns
Every module, service, and function should have one clear responsibility. No god objects, no leaky abstractions. If a function does two things, split it.

### 1.2 Fail Fast, Fail Loudly
Validate inputs at boundaries. Crash on unexpected states. Surface errors immediately — never swallow exceptions silently. Use typed errors over generic ones.

### 1.3 Idempotency
Repeated execution of the same operation must produce the same result. Essential for retry logic, webhooks, and payment-adjacent flows. Every mutation should be safe to retry.

### 1.4 Defence in Depth
Never rely on a single control. Validate at client, API, service, and database layers.

### 1.5 Observability Before Optimization
Instrument before tuning. Every service must have logging, metrics, and tracing. "It works on my machine" is not acceptable — if it isn't observable in production, it isn't done.

### 1.6 Cost-per-Query
Know the cost of every database query, API call, and compute cycle before scaling.

---

## 2. Git & Branching

### 2.1 Branch Strategy
- **`main`** — production-ready, protected. No direct pushes.
- **`develop`** — integration branch for completed features.
- **`feat/<name>`** — feature branches, branched from `develop`.
- **`fix/<name>`** — bug fix branches.
- **`docs/`** — documentation-only changes.
- **`chore/`** — maintenance, tooling, dependencies.

### 2.2 Commit Messages
Follow [Conventional Commits](https://www.conventionalcommits.org/):
```
feat: add user authentication
fix: resolve race condition in payment webhook
docs: update API reference
chore: bump dependencies
```

### 2.3 Pull Requests
- Every PR must have a clear description (what, why, how)
- Must pass CI checks before merge
- Must include tests for changed paths
- Must be reviewed by at least one other engineer
- Squash-merge into `develop`, merge `develop` into `main` for releases

---

## 3. CI/CD Pipeline

Every PR triggers:
1. **Lint** — code style and formatting checks
2. **Type check** — static type verification
3. **Unit tests** — fast, focused tests
4. **Build** — verify compilation succeeds

Every merge to `main` additionally triggers:
5. **Integration tests** — end-to-end validation
6. **Deploy** — automated deployment with health check
7. **Smoke test** — post-deploy verification

**Rollback first**: every deploy must have a verified rollback path.

---

## 4. Testing Standards

- **Unit tests** — cover all pure logic, edge cases included
- **Integration tests** — cover API endpoints, database interactions
- **E2E tests** — cover critical user journeys (at minimum)
- Minimum **80% code coverage** for new code
- Tests must be deterministic — no flaky tests allowed

---

## 5. Security

- **Least privilege** — grant minimum access for each component
- No secrets in code — use environment variables or injected credentials
- No PAT tokens in git remote URLs — use `gh auth login` or credential helpers instead
- PATs must use fine-grained repository permissions with the minimum scope needed
- Validate all user input at every boundary
- Keep dependencies updated (Dependabot alerts: respond within 48h)
- Any security-sensitive change requires CTO review

### PAT Permission Requirements

The `build-swift-now` CI/CD pipeline requires a GitHub fine-grained PAT with these
repository permissions:

| Permission          | Level  | Purpose                                   |
|---------------------|--------|-------------------------------------------|
| Administration      | Write  | Apply branch protection rules             |
| Actions secrets     | Write  | Manage CI/CD secrets in GitHub Actions    |
| Contents            | Write  | Push code, create releases                |
| Metadata            | Read   | Required (auto-granted)                   |
| Pull requests       | Write  | Create/update PRs via automation          |
| Commit statuses     | Write  | Report CI status to PRs                   |

Use `scripts/rotate-github-pat.sh` to rotate tokens when they expire or when permissions
need updating. Never embed the PAT directly in configuration files.

---

## 6. Documentation

- Every PR must update relevant docs before merging
- Every API endpoint must have a docstring
- Every architecture decision must be recorded in a short ADR
- README must be kept current

---

## 7. Delivery

- **Quality is non-negotiable** — a build that works but is untested, undocumented, or unscalable is not done
- **Delivery over perfection** — ship the smallest valuable increment; polish in follow-ups
- **Rollback plan required** — before any deploy to production
- **Client handoff includes**: deployed URL, test report, runbook, rollback instructions
