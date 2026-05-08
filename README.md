# build-swift-now 🚀

**Deliver production-quality software in 2 weeks for $2,000.**

`build-swift-now` is Artisanal IQ's SprintBuild infrastructure and Client Onboarding System — a React + TypeScript + Supabase web application for scoping, building, QA'ing, and delivering client projects on a two-week cadence.

## What is a SprintBuild?

A **SprintBuild** is a fully tested, production-ready delivery — scoped, built, QA'd, and handed off in exactly 14 calendar days. Our differentiator is **quality**: every build includes automated testing, CI/CD verification, documentation, and a rollback plan before it ships.

## Tech Stack

- **Frontend:** React + TypeScript + Vite + shadcn-ui + Tailwind CSS
- **Backend API:** Express + TypeScript (hot-reload via tsx) — runs alongside Supabase
- **Database:** Supabase (PostgreSQL + Auth)
- **Infrastructure:** GitHub Actions CI/CD, Docker Compose, GHCR image registry, Render/Railway hosting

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
├── .github/           # GitHub workflows, issue templates
│   ├── workflows/     # CI/CD pipeline definitions
│   └── ISSUE_TEMPLATE/# SprintBuild, bug, feature templates
├── docs/              # Engineering standards, PRD, runbooks
├── src/               # React application source
│   ├── components/    # UI components (shadcn + custom)
│   ├── pages/         # Route pages
│   ├── context/       # Auth context
│   ├── hooks/         # Custom hooks
│   └── lib/           # Utilities and client config
├── supabase/          # Database migrations and schemas
└── templates/         # SprintBuild scaffolds
```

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
