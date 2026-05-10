-- Seed data for development/demo purposes
-- Run after migrations: psql $DATABASE_URL -f supabase/seed.sql

-- ── Default page content blocks ──────────────────────────────────
-- Keys used by src/hooks/usePageContent.ts
INSERT INTO page_content (page, block, content, key, value) VALUES
  ('home', 'hero_headline', 'From Idea to App in 2 Weeks — for $2,000 Flat', 'hero_headline', 'From Idea to App in 2 Weeks — for $2,000 Flat'),
  ('home', 'hero_subhead', 'We scope it, build it, and ship it. You get a working MVP, internal tool, or AI-powered app — fast.', 'hero_subhead', 'We scope it, build it, and ship it. You get a working MVP, internal tool, or AI-powered app — fast.'),
  ('home', 'cta_start_label', 'Start My Build', 'cta_start_label', 'Start My Build'),
  ('home', 'cta_call_label', 'Book a Free Scope Call', 'cta_call_label', 'Book a Free Scope Call'),
  ('home', 'hero_title', 'Build Your MVP in 14 Days', 'home_hero_title', 'Build Your MVP in 14 Days'),
  ('home', 'hero_subtitle', 'From idea to production-ready software — flat fee, fixed timeline, no surprises.', 'home_hero_subtitle', 'From idea to production-ready software — flat fee, fixed timeline, no surprises.'),
  ('home', 'cta_primary', 'Start My Build', 'home_cta_primary', 'Start My Build'),
  ('home', 'cta_secondary', 'Book a Call', 'home_cta_secondary', 'Book a Call'),
  ('pricing', 'starter_title', 'SprintBuild', 'pricing_starter_title', 'SprintBuild'),
  ('pricing', 'starter_price', '$2,000', 'pricing_starter_price', '$2,000'),
  ('pricing', 'starter_desc', 'Complete MVP delivery in 14 calendar days including scoping, development, QA, and deployment.', 'pricing_starter_desc', 'Complete MVP delivery in 14 calendar days including scoping, development, QA, and deployment.')
ON CONFLICT (page, block) DO NOTHING;

-- ── Default FAQs ─────────────────────────────────────────────────
INSERT INTO faqs (question, answer, sort_order) VALUES
  (
    'What exactly do I get for $2,000?',
    'You get a fully functional MVP — a working web application built to your spec, deployed to a live URL, with a 14-day delivery guarantee. This includes scoping, UI development, backend API setup, database configuration, QA testing, and deployment.',
    1
  ),
  (
    'How does the 14-day timeline work?',
    'Once you submit your deposit, we kick off Day 0 with a scoping call. From there, we build in 14 consecutive calendar days. Milestones are delivered daily — you can track progress in your client dashboard. The clock pauses only if we are waiting on you (e.g., designs, assets, feedback).',
    2
  ),
  (
    'What if I need changes after the sprint ends?',
    'The 14-day sprint covers the agreed scope. Small tweaks and bug fixes are included for 7 days post-delivery. New features or major changes can be handled as a follow-up sprint or hourly engagement.',
    3
  ),
  (
    'Do you build mobile apps?',
    'We specialize in web applications (React + responsive design) that work beautifully on mobile browsers. Native iOS/Android apps are not included in the $2k sprint but can be scoped as a separate project.',
    4
  ),
  (
    'What if my idea is too complex for 14 days?',
    'We scope the MVP to the core feature set that can be delivered in 14 days. If your idea is larger, we help you prioritize the most impactful features for the sprint and plan a Phase 2.',
    5
  ),
  (
    'How do payments work?',
    'We use a simple 50/25/25 split: 50% deposit to start, 25% on Day 7, and 25% on delivery (Day 14). Payments are processed via Stripe or LemonSqueezy.',
    6
  ),
  (
    'Do I need to have designs ready?',
    'Not at all. We can work from a rough sketch, a Figma file, or just a written description. If you have designs, great — we will implement them. If not, we handle the UI design as part of the sprint.',
    7
  ),
  (
    'What technologies do you use?',
    'React (Vite), Tailwind CSS, TypeScript for the frontend; Supabase for backend, auth, and database; and Vercel or Docker for deployment. We choose the stack that gets you to market fastest.',
    8
  )
ON CONFLICT DO NOTHING;

-- ── Demo sprint build (for development / preview) ────────────────
INSERT INTO sprint_builds (client_name, client_email, status, scope, budget, deposit_paid, started_at)
VALUES (
  'Demo Client',
  'demo@sprintbuilds.dev',
  'in_progress',
  'MVP web application with user auth, dashboard, and Stripe payments.',
  2000,
  true,
  now()
)
ON CONFLICT DO NOTHING;

-- ── Demo milestones (Day 0-14) ────────────────────────────────────
INSERT INTO sprint_milestones (sprint_id, day, title, description, status)
SELECT id, 0, 'Scoping Call', 'Define project scope, timeline, and deliverables.', 'completed'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
UNION ALL
SELECT id, 1, 'Project Setup', 'Initialize repository, configure CI/CD, set up database.', 'completed'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
UNION ALL
SELECT id, 2, 'Core UI Development', 'Build main UI components and page layouts.', 'in_progress'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
UNION ALL
SELECT id, 3, 'Backend API', 'Implement API endpoints and database integration.', 'pending'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
UNION ALL
SELECT id, 7, 'Mid-Sprint Review', 'Review progress, adjust scope if needed.', 'pending'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
UNION ALL
SELECT id, 10, 'QA & Testing', 'Full QA pass, bug fixes, performance tuning.', 'pending'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
UNION ALL
SELECT id, 14, 'Delivery', 'Deploy to production, hand off to client.', 'pending'
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
ON CONFLICT DO NOTHING;

-- ── Demo PRD document ─────────────────────────────────────────────
INSERT INTO prd_documents (sprint_build_id, title, content, version, published)
SELECT id, 'Product Requirements Document', '# Demo MVP PRD

## Overview
A demo web application with user authentication, client dashboard,
and Stripe payment integration.

## Features
- User auth with magic link
- Client dashboard with sprint tracker
- File uploads and messaging
- Stripe payment processing

## Timeline
14-day sprint with milestone tracking.', 1, true
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
ON CONFLICT (sprint_build_id, version) DO NOTHING;

-- ── Demo payment (deposit) ───────────────────────────────────────
INSERT INTO payments (sprint_build_id, amount, currency, milestone, status, provider, paid_at)
SELECT id, 1000, 'usd', 'deposit', 'succeeded', 'stripe', now()
FROM sprint_builds WHERE client_email = 'demo@sprintbuilds.dev'
ON CONFLICT DO NOTHING;
