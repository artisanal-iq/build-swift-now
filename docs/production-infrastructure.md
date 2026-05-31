# Production Infrastructure Handoff

> **Last updated:** 2026-05-31
> **Project:** [build-swift-now](https://github.com/artisanal-iq/build-swift-now)
> **Domain:** [https://sprintbuilds.vercel.app](https://sprintbuilds.vercel.app)

---

## 1. Architecture Overview

```
┌──────────────────────────────────────────────────┐
│                     Vercel                        │
│  ┌─────────────────────────────────────────┐    │
│  │  Frontend: React + Vite SPA             │    │
│  │  Runtime: Vercel Edge/Serverless        │    │
│  │  Domain: sprintbuilds.vercel.app        │    │
│  │  Health: /health (serverless fn)        │    │
│  └─────────────────────────────────────────┘    │
│                    │                              │
│                    ▼                              │
│  ┌─────────────────────────────────────────┐    │
│  │  Supabase (managed PostgreSQL)          │    │
│  │  URL: jcrgkopeiytziqssruhj.supabase.co  │    │
│  │  Features: Auth, RLS, Storage, API      │    │
│  └─────────────────────────────────────────┘    │
└──────────────────────────────────────────────────┘
```

### Key Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Frontend hosting** | Vercel SPA (Vite) | Zero-config deploys, built-in CDN, preview URLs |
| **Database** | Supabase (managed) | Auth, RLS, API, Storage in one service |
| **Backend API** | Express (self-hosted via Docker) or Vercel serverless | Flexible deployment — both paths supported |
| **Monorepo** | Single repo, npm workspaces | Simplified CI/CD, shared types |
| **CDN caching** | Immutable asset hashes + 1-year cache | Fast load, optimal caching |

---

## 2. Vercel Configuration

### Project Details

| Property | Value |
|----------|-------|
| **Project ID** | `prj_FlyX5j0W0Biu1hFsT4o6ZHS4aAAq` |
| **Name** | `sprintbuilds` |
| **Production Domain** | `sprintbuilds.vercel.app` |
| **Framework** | Vite |
| **Team** | Artisanal IQ |
| **Root Directory** | `/` |

### Environment Variables

Set in Vercel Dashboard → sprintbuilds → Settings → Environment Variables:

| Key | Value | Target |
|-----|-------|--------|
| `VITE_SUPABASE_URL` | `https://jcrgkopeiytziqssruhj.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | `<anon-key>` | Production, Preview, Development |

> All env vars are **encrypted** at rest and injected at build/runtime.

### vercel.json Configuration

The `vercel.json` at the repository root configures:

- **Rewrites:** `/health` → serverless function, `/*` → `index.html` (SPA fallback)
- **Headers:** Security headers (`X-Content-Type-Options`, `X-Frame-Options`, etc.), aggressive caching for asset files
- **Cache strategy:** Assets (js/css/images) get `max-age=31536000`, HTML gets `s-maxage=600`

### Deployment

- **Trigger:** Push to `main` branch
- **Method:** GitHub integration (auto-deploy) or Vercel CLI
- **Preview URLs:** Automatically generated for every PR/push to non-main branches
- **Protection:** Deployment Protection enabled (Vercel SSO). For CI access, use Protection Bypass for Automation.

To deploy manually:

```bash
# Install Vercel CLI
npx vercel

# Deploy to production
npx vercel --prod

# Or link first, then deploy
npx vercel link
npx vercel --prod
```

### Rollback

1. Go to Vercel Dashboard → sprintbuilds → Deployments
2. Find the last known-good deployment
3. Click "..." → "Promote to Production"
4. Verify at `https://sprintbuilds.vercel.app/health`

---

## 3. Supabase Configuration

### Project Details

| Property | Value |
|----------|-------|
| **Project Ref** | `jcrgkopeiytziqssruhj` |
| **Region** | US East (default) |
| **Dashboard** | [supabase.com/dashboard/project/jcrgkopeiytziqssruhj](https://supabase.com/dashboard/project/jcrgkopeiytziqssruhj) |

### Database

- **Migrations:** `/supabase/migrations/` (numbered SQL files)
- **Seed data:** `/supabase/seed.sql`
- **Schema:** Core tables include `page_content`, `sprint_builds`, `sprint_milestones`, `messages`, `file_uploads`, `intake_forms`, `prequal_forms`, `faqs`, `newsletter_subscribers`, `blog_posts`, `payments`, `prd_documents`, `user_profiles`, `projects`

### Auth

- **Provider:** Supabase built-in auth
- **Method:** Magic link (email OTP)
- **Tables:** Uses `auth.users` (managed by Supabase)

### RLS Policies

All user-facing tables have Row Level Security enabled. Policies grant:
- Authenticated users access to their own data
- Public read access to content tables (`page_content`, `faqs`)
- Public insert access to form tables (`intake_forms`, `prequal_forms`, `newsletter_subscribers`)

### Applying Migrations

```bash
# Via Supabase CLI (recommended)
supabase link --project-ref jcrgkopeiytziqssruhj
supabase db push

# Direct SQL (for manual or CI)
DATABASE_URL="postgresql://..." ./scripts/setup-database.sh
```

### Key Credentials

> Credentials are stored in `.env` at the project root. Do not commit `.env` to version control.

- **Supabase URL:** `https://jcrgkopeiytziqssruhj.supabase.co`
- **Anon Key:** Public-safe, used for client-side API access
- **Service Role Key:** Admin access — use in server-side code only, never in client bundle

---

## 4. Monitoring & Alerting

### Health Endpoint

- **URL:** `https://sprintbuilds.vercel.app/health`
- **Response:** `{ "status": "ok", "timestamp": "ISO-8601", "version": "1.0.0" }`
- **Check interval:** Every 5 minutes

### Recommended Uptime Monitoring

1. **BetterUptime** (recommended — has free tier):
   - Monitor: `https://sprintbuilds.vercel.app/health`
   - Expected status: 200
   - Check interval: 1 minute
   - Alert channels: Email, Slack
   - Notify: CTO (30-min response SLA during business hours)

2. **GitHub Status** — Use the deployment status checks in CI. Failed health checks auto-fail the deploy.

3. **Supabase project health** — Monitor via Supabase dashboard:
   - Database CPU / RAM usage
   - Auth rate limits
   - Storage usage

### Error Tracking

For production, set up **Sentry** or **PostHog** for client-side error monitoring:

```bash
# In Vercel env vars
VITE_SENTRY_DSN=<your-sentry-dsn>
```

### CI/CD Monitoring

- GitHub Actions sends status notifications on failure
- Deploy workflow includes health check and smoke test steps
- CI workflow includes security audit with `npm audit`

---

## 5. CI/CD Pipeline

### CI Workflow (`.github/workflows/ci.yml`)

Triggered on: push to `main`/`develop`, PRs to `main`/`develop`

| Job | Purpose | Time |
|-----|---------|------|
| `client-lint` | ESLint check | ~30s |
| `client-typecheck` | TypeScript type check | ~1m |
| `client-test` | Run test suite (35 tests) | ~30s |
| `client-build` | Vite production build | ~1m |
| `security-audit` | `npm audit` (critical only) | ~30s |
| `server-typecheck` | Server TypeScript check | ~30s |
| `server-build` | Server build | ~30s |
| `docker-build` | Container image build verification | ~2m |

### Deploy Workflow (`.github/workflows/deploy.yml`)

Currently: Builds and pushes Docker images to GHCR. Future: Add Vercel deploy step.

---

## 6. Security

### Current Protections

| Layer | Protection | Status |
|-------|-----------|--------|
| **Network** | Vercel WAF + DDoS protection | ✅ Built-in |
| **Auth** | Supabase Auth with email OTP (magic link) | ✅ Active |
| **API** | Helmet middleware (CSP, HSTS, etc.) on Express server | ✅ Active |
| **Database** | Row Level Security on all tables | ✅ Active |
| **Secrets** | Env vars encrypted at rest on Vercel | ✅ Active |
| **Cache** | Immutable asset hashing + `max-age=31536000` | ✅ Active |
| **Headers** | X-Frame-Options: DENY, etc. via vercel.json | ✅ Active |
| **CI** | `npm audit` on every push | ✅ Active |

### Recommended Additions

- **Sentry** or **PostHog** for error monitoring
- **CSP headers** tightened per-app (currently set by Helmet defaults)
- **Rate limiting** on Supabase auth endpoints (via Supabase dashboard)

---

## 7. Runbook (Quick Reference)

### Health Check

```bash
# Frontend
curl -f https://sprintbuilds.vercel.app/health

# Homepage loads (HTTP 200)
curl -f https://sprintbuilds.vercel.app/
```

### Rollback

```bash
# Vercel
# Dashboard → sprintbuilds → Deployments → Promote to Production

# Docker (self-hosted)
docker compose down
docker compose pull
docker compose up -d
```

### Env Var Update

```bash
# Vercel Dashboard → sprintbuilds → Settings → Environment Variables
# Or via Vercel CLI:
npx vercel env add VITE_SUPABASE_URL
npx vercel env add VITE_SUPABASE_ANON_KEY
```

### Database Migration

```bash
supabase link --project-ref jcrgkopeiytziqssruhj
supabase db push
```

---

## 8. Troubleshooting

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| Blank screen on deploy | Missing or wrong env vars | Verify VITE_SUPABASE_URL/ANON_KEY in Vercel Dashboard |
| Health check fails | Deploy not complete or build error | Check Vercel Deployment logs |
| Auth (magic link) not sending | Supabase auth rate limit | Check Supabase dashboard → Auth → Rate Limits |
| DB queries returning empty | RLS policy blocking, or missing migrations | Run `supabase db push`, verify RLS policies |
| CORS errors | API origin mismatch | Check `CLIENT_ORIGIN` in server env |
| 401 on Vercel URL | Deployment Protection | Disable or use bypass token for CI |

---

## 9. Key Links

| Resource | URL |
|----------|-----|
| **Vercel Dashboard** | [https://vercel.com/artisanal-iq/sprintbuilds](https://vercel.com/artisanal-iq/sprintbuilds) |
| **Supabase Dashboard** | [https://supabase.com/dashboard/project/jcrgkopeiytziqssruhj](https://supabase.com/dashboard/project/jcrgkopeiytziqssruhj) |
| **GitHub Repository** | [https://github.com/artisanal-iq/build-swift-now](https://github.com/artisanal-iq/build-swift-now) |
| **Production URL** | [https://sprintbuilds.vercel.app](https://sprintbuilds.vercel.app) |
| **CI Workflow** | `.github/workflows/ci.yml` |
| **Deploy Workflow** | `.github/workflows/deploy.yml` |
| **Monitoring (BetterUptime)** | Not yet configured — see §4 |
| **Error Tracking (Sentry)** | Not yet configured — see §4 |

---

## 10. Open Action Items

- [ ] **Set up BetterUptime** — Add monitor for `https://sprintbuilds.vercel.app/health`
- [ ] **Configure Sentry/PostHog** — Add error tracking for client-side monitoring
- [ ] **Verify Supabase from production Vercel** — Deploy to Vercel, check console for connection errors
- [ ] **Set up custom domain** (if needed) — Configure in Vercel Dashboard → sprintbuilds → Domains
- [ ] **Review/restrict Supabase project** — Enable MFA, review auth rates, set up SLA
