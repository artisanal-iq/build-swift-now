# SprintBuilds Runbook

Standard operating procedures for the SprintBuilds production platform.

**Owner:** CTO
**Last updated:** 2026-05-31
**Status:** ✅ Active

---

## Production URLs

| Service | URL | Status |
|---------|-----|--------|
| Main site | https://sprintbuilds.vercel.app | ✅ Live |
| Health endpoint | https://sprintbuilds.vercel.app/health | ✅ Live |
| Intake form | https://sprintbuilds.vercel.app/start | ✅ Live |
| Booking page | https://sprintbuilds.vercel.app/call | ✅ Live |
| Supabase project | https://supabase.com/dashboard/project/jcrgkopeiytziqssruhj | ✅ Active |

## Infrastructure Stack

| Component | Technology | Details |
|-----------|-----------|---------|
| Frontend | React + Vite + TypeScript + Tailwind CSS | SPA with client-side routing |
| Hosting | Vercel (Pro) | Team: artisanal-iq |
| Backend API | Express.js + TypeScript (server/) | Runs on Vercel as Serverless Function |
| Database | Supabase (PostgreSQL) | Project ref: jcrgkopeiytziqssruhj |
| Auth | Supabase Auth | Magic link, role-based access |
| CI/CD | GitHub Actions | 7 parallel jobs, deploy workflow |
| Monitoring | Vercel Analytics + external uptime monitor | TBD |

## Build & Deploy

### Production Deploy

Deploys automatically from the `main` branch via GitHub integration with Vercel.

To manually trigger a deploy:

```bash
# Push to main triggers auto-deploy
git push origin main

# Or trigger via Vercel API
curl -X POST "https://api.vercel.com/v13/deployments?forceNew=1" \
  -H "Authorization: Bearer $VERCEL_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "sprintbuilds",
    "project": "sprintbuilds",
    "gitSource": {
      "type": "github",
      "repoId": 1024352215,
      "ref": "main"
    }
  }'
```

### Preview Deploys

Each pull request to `main` or `develop` generates a preview URL automatically.

### Environment Variables (Vercel)

Set via Vercel dashboard or API:

```
VITE_SUPABASE_URL          — https://jcrgkopeiytziqssruhj.supabase.co
VITE_SUPABASE_ANON_KEY     — Supabase anon key (public)
VITE_CAL_URL               — Cal.com booking iframe URL
VITE_ZAPIER_INTAKE_URL     — Zapier webhook for intake notifications
VITE_EMAIL_WEBHOOK_URL     — Email notification webhook
VITE_SLACK_WEBHOOK_URL     — Slack webhook for team notifications
VITE_NEWSLETTER_WEBHOOK_URL  — Newsletter registration (low priority)
VITE_LEAD_MAGNET_WEBHOOK_URL — Lead magnet delivery (low priority)
```

**Note:** Webhook URLs currently have placeholder values. Replace with real webhook endpoints once Zapier, Slack, and email services are configured.

## Rollback Procedure

### Rollback via Vercel Dashboard (Recommended)

1. Go to Vercel Dashboard → sprintbuilds → Deployments
2. Find the last known-good deployment
3. Click the "..." menu → "Promote to Production"
4. Verify: `curl -f https://sprintbuilds.vercel.app/health`

### Rollback via API

```bash
# Get deployment list to find the previous good deployment
curl -s "https://api.vercel.com/v6/deployments?projectId=$VERCEL_PROJECT_ID&limit=5&teamId=$TEAM_ID" \
  -H "Authorization: Bearer $VERCEL_TOKEN"

# Promote a specific deployment to production
curl -X POST "https://api.vercel.com/v1/deployments/{deploymentId}/promote" \
  -H "Authorization: Bearer $VERCEL_TOKEN"
```

### Post-Rollback Checklist

- [ ] Health endpoint returns 200
- [ ] All routes return 200 (/, /start, /call, /pricing, /faq, /how-it-works, /login)
- [ ] Intake form submits successfully
- [ ] Client notified of rollback
- [ ] Root cause investigation opened

## Monitoring & Alert Response

### Health Checks

The `/health` endpoint returns `{"status":"ok","timestamp":"..."}` when the app is running.

**Configure external uptime monitoring:**

- **Provider:** UptimeRobot / BetterStack / Pingdom (choose one)
- **URL to monitor:** https://sprintbuilds.vercel.app/health
- **Check interval:** Every 5 minutes
- **Alert channels:** Email to operations team, Slack webhook
- **Response time SLA:** CTO responds within 30 minutes during business hours

### Error Tracking (Recommended Setup)

1. Sign up for Sentry (or similar)
2. Add `@sentry/react` to the project
3. Set `VITE_SENTRY_DSN` env var
4. Verify errors are captured in Sentry dashboard

### Alert Response Procedure

```
1. Alert received (email/Slack)
2. Check /health endpoint — is the app responding?
3. Check Vercel dashboard for deployment status
4. Check Vercel logs for error messages
5. If impact is critical → rollback immediately (see Rollback Procedure)
6. Investigate root cause
7. File engineering ticket for fix
8. Deploy fix to preview, test, then promote to production
9. Post-incident review
```

## Database

### Supabase Migrations

Migrations are in `supabase/migrations/`:

| File | Description |
|------|-------------|
| 00001_init.sql | Core tables: profiles, projects, sprints |
| 00002_blog_posts.sql | Blog schema |
| 00003_complete_schema.sql | Intake forms, payments, extended profiles |
| 00004_extend_schema.sql | Additional columns and constraints |
| 00005_blog_enhancements.sql | Related posts, tags, SEO |
| 00006_project_requirements.sql | Project requirements table |

To apply migrations:

```bash
# Via Supabase CLI (requires local Supabase setup and access token)
supabase link --project-ref jcrgkopeiytziqssruhj
supabase db push
```

### Backups

Supabase Pro plan includes automatic daily backups. To restore:

1. Go to Supabase Dashboard → Database → Backups
2. Select the backup to restore
3. Follow Supabase restore procedure

## Security

- All data transmitted over HTTPS
- Supabase Row Level Security (RLS) enabled on all tables
- Auth via Supabase magic link
- Security headers set via Vercel (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy)
- No secrets in code — all via Vercel env vars

## Troubleshooting

### "Blank screen" after deploy

1. Check Vite build errors: `npx vite build 2>&1`
2. Check browser console for JS errors
3. Verify env vars are set on Vercel
4. Rollback to previous known-good deployment

### Intake form not submitting

1. Check browser console for CORS or fetch errors
2. Verify Supabase is accessible
3. Check Supabase RLS policies on `intake_forms` table
4. Verify webhook URLs if notifications are failing (these are non-blocking)

### Auth not working

1. Verify Supabase URL and anon key in Vercel env vars
2. Check Supabase Auth settings → ensure magic link is enabled
3. Check SPF/DKIM records for email deliverability

## Contact

| Role | Person | Escalation |
|------|--------|------------|
| CTO | CTO agent | Technical decisions, rollback authority |
| CEO | CEO agent | Client communication, business decisions |

---

*This runbook is a living document. Update when infrastructure changes, when incidents occur, or when new services are added.*
