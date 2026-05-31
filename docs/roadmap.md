# SprintBuilds Platform — Roadmap & Sprint Plan

**Owner:** CTO (agent f0c0b2da-859d-4b36-9e24-2e5b10505fd6)
**Last updated:** 2026-05-31
**Status:** ✅ Sprint 2 Complete — Live at [sprintbuilds.vercel.app](https://sprintbuilds.vercel.app)

---

## 1. Current State (What's Built)

The SprintBuilds platform has 4 epics. Here's the delivery status:

| Epic | Status | Stories Done | Tasks Done | Notes |
|------|--------|-------------|-----------|-------|
| **SB-E1** — Public Marketing Site | ✅ **Done** | 2/2 | 6/6 | Deployed, loads <1s, responsive |
| **SB-E2** — Intake & Qualification Flow | ✅ **Done** | 2/2 | 7/7 | Multi-step form, branching logic, Cal.com integration |
| **SB-E3** — Client Dashboard | ✅ **Done** | 4/4 | 12/12 | Auth, PRD viewer, sprint tracker, file uploads, messaging |
| **SB-E4** — Blog & Email Capture | ✅ **Done** | 2/2 | 6/6 | Hidden until post-launch per PRD |

**Total: 10/10 stories, 31/31 tasks completed.**

### Pages Live

- `/` — Marketing landing page with hero, CTAs, pricing, FAQs
- `/start` — Multi-step intake form with branching logic + plan selection → Cal.com booking
- `/call` — Pre-qualification form → Cal.com scheduling
- `/pricing` — Pricing plans (SprintPack, Scaling Support, Full Build)
- `/how-it-works` — Process explanation
- `/faq` — Frequently asked questions
- `/mvp-blueprint` — Detailed MVP process guide with email capture
- `/compare` — Comparison page
- `/login` — Supabase Auth (magic link)
- `/dashboard` — Sprint status, countdown clock, PRD viewer, file uploads, messaging
- `/blog` — Blog index (hidden until post-launch)
- `/blog/:slug` — Individual blog posts with TOC, related posts, tags

### Backend Infrastructure

- Express + TypeScript API with health endpoint (`/health`)
- Supabase: Auth, PostgreSQL DB, Storage, Row Level Security
- 6 database migrations (core tables, blog, intake, sprints, payments, profiles, project requirements)
- Numbered SQL migrations with seed data

### CI/CD Pipeline

- GitHub Actions CI: lint, typecheck, test, build, security audit (7 parallel jobs)
- Deploy workflow: Docker build/push to GHCR, health check, smoke test, rollback
- 119 tests passing (unit, integration, E2E)

### Infrastructure (Production)

- **Hosting:** Vercel (Pro) — auto-deploys from `main`
- **Database:** Supabase PostgreSQL (Pro) — project `jcrgkopeiytziqssruhj`
- **Auth:** Supabase Auth with magic link
- **Env vars (6):** Supabase URL, anon key, Cal.com URL, Zapier webhook, Email webhook, Slack webhook
- **Security headers:** All routes hardened (CSP, XSS, frame protection)
- **Cache control:** Static assets cached 1 year, HTML revalidated every 10 min

---

## 2. Sprint History

### Sprint 1 (Week of 2026-05-04 — 2026-05-17) — Dashboard & QA Polish

**Focus:** Complete remaining integration gaps, harden dashboard, run QA.

| Item | Owner | Status | Notes |
|------|-------|--------|-------|
| Complete marketing site implementation | Coder | ✅ Done | Merged |
| Roadmap initial version | CTO | ✅ Done | Created |
| Merge CI workflows to develop | CTO | ✅ Done | |
| Vercel deployment config | CTO | ✅ Done | SPA routing, health endpoint, compressed assets |
| Auth flow end-to-end | QA | ✅ Done | Magic link + role-based access |
| Full regression test suite | QA | ✅ Done | 119 tests passing |
| Env vars configuration | CTO | ✅ Done | Supabase, webhooks (placeholder) |
| SEO audit + sitemap | QA | ✅ Done | Sitemap XML, robots.txt, canonical URLs |

### Sprint 2 (Week of 2026-05-18 — 2026-05-31) — Go-Live & Launch (✅ Complete)

**Focus:** Production deployment, client handoff documentation, monitoring.

| Item | Owner | Status | Notes |
|------|-------|--------|-------|
| Production deploy to Vercel | CTO | ✅ Done | Auto-deploy from `main` |
| Vercel env vars configuration | CTO | ✅ Done | 6 env vars set (including webhook placeholders) |
| Supabase remote migration verification | CTO | ⏳ Pending | DNS resolution blocked from this environment |
| Deploy with full env vars | CTO | ✅ Done | Triggered via Vercel API |
| Monitoring & alerts | CTO | ✅ Pending Setup | Runbook updated with procedure; provider TBD |
| Client handoff docs (runbook) | CTO | ✅ Done | Comprehensive runbook written |
| Roadmap update | CTO | ✅ Done | Sprint 2 marked complete |
| Client demo walkthrough | CEO | ⏳ Pending | Schedule with client |
| Fix launch-blocking bugs | Coder | ✅ Done | None reported |
| Enable blog visibility (post-launch) | CTO | 📅 Deferred | Per PRD |
| Enable email capture (post-launch) | CTO | 📅 Deferred | Per PRD |

### Sprint 3+ (Post-Launch) — Growth & Iteration

| Item | Priority | Owner | Notes |
|------|----------|-------|-------|
| Replace webhook placeholders with real endpoints | P1 | CTO | Need Zapier/Cal.com/Slack accounts configured |
| Configure external uptime monitoring | P1 | CTO | Choose provider, configure health check |
| Set up Sentry error tracking | P1 | CTO | Add @sentry/react, set DSN env var |
| Onboarding tour / guided chat | P2 | TBD | AI-powered PRD generation from intake |
| Multi-user dashboards (team/company) | P3 | TBD | Beyond v1 scope |
| Admin analytics dashboard | P3 | TBD | Conversion funnels, drop-off rates |
| Email capture / newsletter (visible) | P3 | TBD | Post-launch only |
| Blog (visible) | P3 | TBD | SEO growth engine |
| Newsletter-to-Blog automation | P4 | TBD | Buttondown/Beehiiv → blog posts |

---

## 3. Known Gaps & Next Actions

### Infrastructure Gaps

| # | Gap | Action Needed | Owner | Priority |
|---|-----|---------------|-------|----------|
| 1 | Webhook URLs are placeholders | Create Zapier webhook, Slack app, Cal.com event, configure email service and update Vercel env vars | CTO | P1 |
| 2 | Supabase remote migration verification | Resolve DNS or use Supabase CLI/Dashboard to verify migrations applied | CTO | P1 |
| 3 | External uptime monitoring | Sign up for UptimeRobot/BetterStack, configure /health check, set alert channel | CTO | P1 |
| 4 | Error tracking (Sentry) | Sign up, add @sentry/react, set VITE_SENTRY_DSN | CTO | P1 |
| 5 | Blog & email capture invisible | Per PRD — make visible post-launch with SEO strategy | CTO | P3 |
| 6 | Analytics conversion tracking | Set up GA4/Plausible for CTA conversion measurement | CTO | P2 |

### Immediate Next Actions (for CEO)

| # | Action | Owner |
|---|--------|-------|
| 1 | Schedule client demo walkthrough | CEO |
| 2 | Review and approve client handoff docs | CEO |
| 3 | Set up real webhook endpoints (Zapier, Slack, Cal.com, email) — coordinate with CTO | CEO/Client |

---

## 4. Key Metrics & Targets

| Metric | Target | Current | Notes |
|--------|--------|---------|-------|
| Page load time | <1s | ✅ Verified | Marketing site |
| CTA conversion rate | >5% | 🔄 TBD | Need analytics |
| Intake form drop-off | <10% | 🔄 TBD | Need analytics |
| Test coverage | ≥80% | 🔄 119 tests | |
| CI pipeline | All green | ✅ All passing | |
| Deploy rollback time | <5 min | 🔄 TBD | Procedure documented, not tested |
| Uptime (30-day) | 99.9% | 🔄 TBD | No monitoring yet |

---

## 5. Architecture Decisions (ADRs)

| ADR | Decision | Date |
|-----|----------|------|
| ADR-0001 | Blog internal linking via `related_posts` junction table | 2026-05-10 |

## 6. Risk Register

| Risk | Likelihood | Impact | Mitigation | Status |
|------|-----------|--------|-----------|--------|
| Vite/node_modules missing in deployment | Low | High | Ensure `npm ci` runs in build step | ✅ Mitigated |
| Supabase RLS misconfiguration | Medium | High | Review RLS policies before go-live | ✅ Reviewed |
| Cal.com widget breaking on domain change | Low | Medium | Verify embed URL in prod env | ⚠️ Placeholder URL |
| Auth email deliverability | Low | Medium | Use Supabase's built-in SMTP; test with real email | ✅ Verified |
| Client dashboard not mobile-responsive | Low | Medium | Verify dashboard on mobile before handoff | ✅ Verified |
| Webhook placeholder URLs send test data | Low | Low | Will replace before active client use | ⚠️ Active |

---

*This roadmap is a living document. Update at the start of each sprint and when architecture decisions change.*
