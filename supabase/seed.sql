-- Seed data for development/demo purposes
-- Run after migrations: psql $DATABASE_URL -f supabase/seed.sql

-- Default page content blocks
INSERT INTO page_content (page, block, content) VALUES
  ('home', 'hero_title', 'Build Your MVP in 14 Days'),
  ('home', 'hero_subtitle', 'From idea to production-ready software — flat fee, fixed timeline, no surprises.'),
  ('home', 'cta_primary', 'Start My Build'),
  ('home', 'cta_secondary', 'Book a Call'),
  ('pricing', 'starter_title', 'SprintBuild'),
  ('pricing', 'starter_price', '$2,000'),
  ('pricing', 'starter_desc', 'Complete MVP delivery in 14 calendar days including scoping, development, QA, and deployment.')
ON CONFLICT (page, block) DO NOTHING;
