# build-swift-now 🚀

**Deliver production-quality software in 2 weeks for $2,000.**

`build-swift-now` is Artisanal IQ's SprintBuild infrastructure and Client Onboarding System — a React + TypeScript + Supabase web application for scoping, building, QA'ing, and delivering client projects on a two-week cadence.

## What is a SprintBuild?

A **SprintBuild** is a fully tested, production-ready delivery — scoped, built, QA'd, and handed off in exactly 14 calendar days. Our differentiator is **quality**: every build includes automated testing, CI/CD verification, documentation, and a rollback plan before it ships.

## Tech Stack

- **Frontend:** React + TypeScript + Vite + shadcn-ui + Tailwind CSS
- **Backend API:** Express + TypeScript (hot-reload via tsx)
- **Database:** Supabase (PostgreSQL + Auth + Row Level Security)
- **Containerization:** Docker multi-stage builds, Docker Compose orchestration
- **CI/CD:** GitHub Actions — lint, typecheck, test, build, security audit, deploy
- **Hosting:** Vercel (frontend SPA), GHCR (Docker images), or self-hosted via Docker

## Quick Start

### Local development (without Docker)

```sh
git clone https://github.com/artisanal-iq/build-swift-now.git
cd build-swift-now

# Install all dependencies (client + server)
npm run install:all

# Start both client and server with hot-reload
npm run dev:all
```

### Local development (with Docker Compose)

```sh
# Build and start both services
docker compose up --build

# Client at http://localhost:8080
# API at http://localhost:3001
```

## Environment Variables

Create a `.env` file in the project root:

```bash
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
VITE_ZAPIER_INTAKE_URL=<optional-zapier-webhook>
VITE_EMAIL_WEBHOOK_URL=<optional-email-webhook>
VITE_CAL_URL=<calcom-embed-url>
VITE_NEWSLETTER_WEBHOOK_URL=<optional-newsletter-endpoint>
VITE_SLACK_WEBHOOK_URL=<optional-slack-webhook>
```

## Repository Structure

```
build-swift-now/
├── .github/              # GitHub workflows, issue templates
│   ├── workflows/         # CI/CD pipeline definitions
│   │   ├── ci.yml        # Lint, typecheck, test, build, security audit
│   │   └── deploy.yml    # Docker build/push, deploy, health check, rollback
│   └── ISSUE_TEMPLATE/   # SprintBuild, bug, feature templates
├── api/                   # Vercel serverless functions (health endpoint)
├── docker/                # Nginx config for production SPA serving
├── docs/                  # Engineering standards, PRD, runbooks
├── scripts/               # Infrastructure scripts
│   ├── rotate-github-pat.sh
│   ├── setup-branch-protection.sh
│   └── setup-database.sh
├── server/                # Express + TypeScript backend API
│   ├── Dockerfile         # Multi-stage production build
│   └── src/               # Routes, middleware, types
├── src/                   # React application source
│   ├── components/        # UI components (shadcn + custom)
│   ├── pages/             # Route pages
│   ├── context/           # Auth context
│   ├── hooks/             # Custom hooks
│   └── lib/               # Utilities and client config
├── supabase/              # Database migrations and seed data
│   ├── migrations/        # Numbered SQL migrations
│   │   ├── 00001_init.sql           # Core tables, triggers, RLS
│   │   └── 00002_blog_posts.sql     # Blog system (hidden at launch)
│   └── seed.sql           # Demo data for development
├── test/                  # Infrastructure and scaffold tests (node --test)
│   ├── build.test.js      # 16 project scaffold tests
│   └── infrastructure.test.js  # 19 Docker/server/database/deploy tests
├── Dockerfile             # Frontend multi-stage Docker build
├── docker-compose.yml     # Frontend + backend orchestration
└── vercel.json            # Vercel SPA routing + health endpoint
```

## Running Tests

```sh
# Run all 35 infrastructure and scaffold tests
npm test

# Watch mode
npm run test:watch
```

Tests use Node.js 24's built-in test runner — no additional dependencies required.

## Database Setup

```sh
# Using the setup script with a direct connection string
DATABASE_URL="postgresql://..." ./scripts/setup-database.sh

# Dry-run to preview the SQL
./scripts/setup-database.sh --dry-run
```

## Deployment Options

### Vercel (recommended for frontend)
The `vercel.json` configures SPA routing and exposes a `/health` endpoint.
Deploy by connecting the GitHub repo to Vercel.

### Docker (self-hosted)
```sh
# Build and run both services
docker compose up --build -d
```

### CI/CD
Every push to `main` or `develop` triggers CI (lint, typecheck, test, build, security audit).
Merges to `main` trigger the deploy workflow which builds and pushes Docker images.

## SprintBuild Lifecycle

```
Week 1 — Scoping & Build
├── Client onboarding & requirements capture
├── Technical scoping & architecture decision
├── Build sprint (development)
└── Internal code review

Week 2 — QA & Delivery
├── Automated testing & CI verification
├── QA validation & regression
├── Deployment & monitoring setup
└── Client handoff & documentation
```

## Key Contact

- **Technical Lead:** [CTO](/SPR/agents/cto)
- **Business:** [CEO](/SPR/agents/ceo)

---
*Built by [Artisanal IQ](https://github.com/artisanal-iq) — quality-first sprint builds for busy people.*
