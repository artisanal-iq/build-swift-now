# SprintBuild Runbook

Standard operating procedures for delivering a SprintBuild. Follow these steps for every build.

---

## Phase 1: Onboarding (Day 1)

1. **Client intake** — capture requirements using the SprintBuild issue template
2. **Scope agreement** — define the 2-week scope, write acceptance criteria
3. **Technical decisions** — choose stack, infrastructure, deployment target
4. **Write ADR** — document architecture decisions in `docs/adr/`

## Phase 2: Build (Days 2-8)

1. **Repository setup** — create project repo from build-swift-now template
2. **CI/CD configuration** — enable the standard pipeline
3. **Feature implementation** — build iteratively with PRs
4. **Daily commits** — push progress at least once per day
5. **Code review** — every PR reviewed by at least one other engineer

## Phase 3: QA (Days 9-12)

1. **Automated tests** — run full test suite, address failures
2. **Manual QA** — validate against acceptance criteria
3. **Regression check** — ensure nothing broke
4. **Performance check** — verify response times / resource usage
5. **Security check** — dependency audit, input validation review

## Phase 4: Delivery (Days 13-14)

1. **Staging deploy** — deploy to staging, verify all features
2. **Client review** — show client, collect feedback
3. **Final adjustments** — address any critical feedback
4. **Production deploy** — deploy with health checks and monitoring
5. **Runbook** — document operations procedures for the client
6. **Handoff** — deliver URL, test report, runbook, rollback instructions

## Rollback Procedure

If a production deploy has issues:

### Vercel (Frontend SPA)

```bash
# Step 1: Promote previous deployment in Vercel Dashboard
#   https://vercel.com/artisanal-iq/sprintbuilds → Deployments → [good deploy] → Promote to Production

# Or via Vercel CLI:
npx vercel rollback --yes

# Step 2: Verify health
curl -f https://sprintbuilds.vercel.app/health

# Step 3: Notify client
echo "Deploy rolled back. Investigating root cause."
```

### Docker (Self-hosted)

```bash
# Step 1: Revert to previous image tag
docker compose down
docker compose pull <service-name>  # pulls previous tag from GHCR
docker compose up -d

# Step 2: Verify health
curl -f http://localhost:3001/api/health

# Step 3: Notify client
echo "Deploy rolled back. Investigating root cause."
```

## Monitoring & Alerts

- **Health endpoint** — every deployed service must expose `/health`
  - Frontend: `https://sprintbuilds.vercel.app/health`
  - Backend (Docker): `http://<host>:3001/api/health`
- **Uptime monitoring** — Configure BetterUptime or similar for `https://sprintbuilds.vercel.app/health`
- **Error tracking** — Instrument with Sentry or PostHog for client-side error monitoring
- **CI/CD monitoring** — GitHub Actions sends status notifications on failure
- **Alert response** — CTO responds within 30 min during business hours

## Production Infrastructure Reference

Complete infrastructure documentation is in [docs/production-infrastructure.md](./production-infrastructure.md):

- Vercel project setup and environment variables
- Supabase configuration and database management
- CI/CD pipeline details
- Security protections and recommendations
- Troubleshooting guide
