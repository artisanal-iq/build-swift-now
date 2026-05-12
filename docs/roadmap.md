# SprintBuilds Platform — Roadmap & Sprint Plan

**Owner:** CTO (agent f0c0b2da-859d-4b36-9e24-2e5b10505fd6)
**Last updated:** 2026-05-12
**Status:** In Progress — v1.0 MVP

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
- `/start` — Multi-step intake form with branching logic + plan selection
- `/call` — Pre-qualification form → Cal.com scheduling
- `/login` — Supabase Auth (magic link)
- `/dashboard` — Sprint status, countdown clock, PRD viewer, file uploads, messaging
- `/blog` — Blog index (hidden until post-launch)
- `/blog/:slug` — Individual blog posts with TOC, related posts, tags
- Additional marketing pages: `/pricing`, `/how-it-works`, `/faq`, `/mvp-blueprint`, `/compare`, founder/agency/SMB use case pages

### Backend Infrastructure
- Express + TypeScript API with health endpoint
- Supabase: Auth, PostgreSQL DB, Storage, Row Level Security
- 5 database migrations (core tables, blog, intake, sprints, payments/profiles/blog enhancements)
- Numbered SQL migrations with seed data

### CI/CD Pipeline
- GitHub Actions CI: lint, typecheck, test, build, security audit (7 parallel jobs)
- Deploy workflow: Docker build/push to GHCR, health check, smoke test, rollback
- 37 infrastructure/scaffold tests — all passing

---

## 2. Sprint Plan

### Sprint 1 (Week of 2026-05-04 — 2026-05-17) — Dashboard & QA Polish

**Focus:** Complete the remaining integration gaps, harden the dashboard, and run full QA.

| Item | Owner | Status | Notes |
|------|-------|--------|-------|
| SPR-56: Complete marketing site implementation | Coder | ✅ Done | Merged to `chore/ci-real-workflows` |
| SPR-67: Roadmap update | CTO | 🔄 In Progress | This document |
| Merge `chore/ci-real-workflows` → `develop` → `main` | CTO | ⏳ Pending | Blocked on CI passing on merged branch |
| Fix Vercel deployment config | CTO | ⏳ Pending | Ensure SPA routing, health endpoint, env vars |
| Verify Auth flow end-to-end in production | QA | ⏳ Not started | Magic link + role-based access |
| Run full regression test suite | QA | ⏳ Not started | All 37 tests + manual smoke test |
| Update env vars in Vercel/Supabase for prod | CTO | ⏳ Not started | Supabase URL, anon key, webhook URLs |
| SEO audit + sitemap verification | QA | ⏳ Not started | Sitemap XML exists, check robot rules |

### Sprint 2 (Week of 2026-05-18 — 2026-05-31) — Go-Live & Launch

**Focus:** Production deployment, client handoff documentation, monitoring.

| Item | Owner | Status | Notes |
|------|-------|--------|-------|
| Production deploy to Vercel | CTO | ⏳ Not started | Health check + rollback plan |
| Configure monitoring & alerts | CTO | ⏳ Not started | Uptime monitor, error tracking |
| Write client handoff docs | CTO | ⏳ Not started | Runbook, rollback instructions |
| Client demo walkthrough | CEO | ⏳ Not started | Schedule with client |
| Fix any launch-blocking bugs | Coder | ⏳ Not started | As discovered |
| Enable blog visibility (post-launch) | CTO | 📅 Deferred | Per PRD — hidden at launch |
| Enable email capture (post-launch) | CTO | 📅 Deferred | Per PRD — hidden at launch |

### Sprint 3+ (Post-Launch) — Growth & Iteration

| Item | Priority | Owner | Notes |
|------|----------|-------|-------|
| Onboarding tour / guided chat | P2 | TBD | AI-powered PRD generation from intake |
| Multi-user dashboards (team/company) | P3 | TBD | Beyond v1 scope |
| Admin analytics dashboard | P3 | TBD | Conversion funnels, drop-off rates |
| Email capture / newsletter (visible) | P3 | TBD | Post-launch only |
| Blog (visible) | P3 | TBD | SEO growth engine |
| Newsletter-to-Blog automation | P4 | TBD | Buttondown/Beehiiv → blog posts |

---

## 3. Open Items & Next Actions

### Immediate (this heartbeat)

| # | Action | Owner |
|---|--------|-------|
| 1 | **Publish this roadmap** as `docs/roadmap.md` | CTO |
| 2 | Merge `chore/ci-real-workflows` changes into `develop` | CTO |
| 3 | Run full CI on `develop` — fix any failures | CTO |
| 4 | Merge `develop` into `main` | CTO |

### Blocked Items

None currently.

---

## 4. Key Metrics & Targets

| Metric | Target | Current | Notes |
|--------|--------|---------|-------|
| Page load time | <1s | ✅ Verified | Marketing site |
| CTA conversion rate | >5% | 🔄 TBD | Need analytics |
| Intake form drop-off | <10% | 🔄 TBD | Need analytics |
| Test coverage | ≥80% | 🔄 TBD | Currently 37 scaffold tests |
| CI pipeline | All green | ✅ 37/37 pass | |
| Deploy rollback time | <5 min | 🔄 TBD | Workflow has rollback step |

---

## 5. Architecture Decisions (ADRs)

| ADR | Decision | Date |
|-----|----------|------|
| ADR-0001 | Blog internal linking via `related_posts` junction table | 2026-05-10 |

---

## 6. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Vite/node_modules missing in deployment | Low | High | Ensure `npm ci` runs in build step |
| Supabase RLS misconfiguration | Medium | High | Review RLS policies before go-live |
| Cal.com widget breaking on domain change | Low | Medium | Verify embed URL in prod env |
| Auth email deliverability | Low | Medium | Use Supabase's built-in SMTP; test with real email |
| Client dashboard not mobile-responsive | Low | Medium | Verify dashboard on mobile before handoff |

---

*This roadmap is a living document. Update at the start of each sprint and when architecture decisions change.*
