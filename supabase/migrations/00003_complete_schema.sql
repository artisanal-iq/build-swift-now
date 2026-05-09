-- Complete the database schema for SprintBuilds MVP.
--
-- Adds tables referenced by the frontend code that were not in the initial
-- migrations, reconciles schema mismatches, and adds supporting tables for
-- features described in the PRD (FAQs, newsletter capture).

-- ── 1. Intake forms (Start My Build form) ──────────────────────
-- Referenced by src/pages/Start.tsx: supabase.from('intake_forms').insert(...)
CREATE TABLE IF NOT EXISTS intake_forms (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name text NOT NULL,
  email text NOT NULL,
  company text,
  idea text NOT NULL,
  target_users text NOT NULL,
  has_designs text NOT NULL DEFAULT 'no' CHECK (has_designs IN ('figma','sketch','no')),
  design_link text,
  timeline text NOT NULL,
  budget text NOT NULL,
  features text,
  integrations text,
  referral text,
  selected_plan text,
  pricing_plan_type text DEFAULT 'flat' CHECK (pricing_plan_type IN ('flat','recurring')),
  created_at timestamptz DEFAULT now()
);

-- ── 2. Prequal forms (Book a Call flow) ────────────────────────
-- Referenced by src/pages/Call.tsx: supabase.from('prequal_forms').insert(...)
CREATE TABLE IF NOT EXISTS prequal_forms (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea text NOT NULL,
  timeline text NOT NULL,
  budget text NOT NULL,
  reason text NOT NULL,
  qualified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- ── 3. Sprints (client-facing sprint view) ──────────────────────
-- Referenced by src/components/SprintTracker.tsx:
--   supabase.from('sprints').select('*').eq('user_id', ...)
CREATE TABLE IF NOT EXISTS sprints (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_build_id uuid REFERENCES sprint_builds(id) ON DELETE CASCADE,
  user_id uuid,
  status text DEFAULT 'pending' CHECK (status IN ('pending','in_progress','qa','delivered','cancelled')),
  end_date timestamptz,
  started_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ── 4. Reconcile messages table ─────────────────────────────────
-- The initial migration created messages with sprint_id + author_role + author_name.
-- The frontend (Messages.tsx) queries by user_id and inserts { user_id, content }.
-- Add a user_id column so both access patterns work.
ALTER TABLE messages ADD COLUMN IF NOT EXISTS user_id uuid;

-- ── 5. Reconcile page_content schema ────────────────────────────
-- The initial migration created page_content as (page, block, content).
-- The frontend (usePageContent.ts) queries .select('value').eq('key', key).
-- Add key/value columns alongside the existing page/block/content so both
-- access patterns work until the frontend is unified.
ALTER TABLE page_content ADD COLUMN IF NOT EXISTS key text;
ALTER TABLE page_content ADD COLUMN IF NOT EXISTS value text;
UPDATE page_content SET key = page || '_' || block WHERE key IS NULL;
UPDATE page_content SET value = content WHERE value IS NULL;

-- ── 6. FAQs table (CMS-driven FAQ section) ──────────────────────
-- Described in PRD: Dynamic via Supabase CMS
CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  question text NOT NULL,
  answer text NOT NULL,
  sort_order integer DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ── 7. Newsletter subscribers (post-launch email capture) ───────
-- Described in PRD: Email capture / newsletter (post-launch)
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email text UNIQUE NOT NULL,
  source text DEFAULT 'website',
  subscribed_at timestamptz DEFAULT now()
);

-- ── Indexes ─────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_intake_forms_email ON intake_forms(email);
CREATE INDEX IF NOT EXISTS idx_intake_forms_created ON intake_forms(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_prequal_forms_qualified ON prequal_forms(qualified);
CREATE INDEX IF NOT EXISTS idx_sprints_user_id ON sprints(user_id);
CREATE INDEX IF NOT EXISTS idx_sprints_sprint_build ON sprints(sprint_build_id);
CREATE INDEX IF NOT EXISTS idx_messages_user_id ON messages(user_id);
CREATE INDEX IF NOT EXISTS idx_faqs_sort ON faqs(sort_order);
CREATE INDEX IF NOT EXISTS idx_page_content_key ON page_content(key);

-- ── Triggers for updated_at on new tables ───────────────────────
CREATE TRIGGER update_sprints_updated_at
  BEFORE UPDATE ON sprints
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_faqs_updated_at
  BEFORE UPDATE ON faqs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Row Level Security ──────────────────────────────────────────
ALTER TABLE intake_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE prequal_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE sprints ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- RLS: any authenticated user can read/write their own intake
CREATE POLICY "Users can insert intake forms" ON intake_forms
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can read intake forms" ON intake_forms
  FOR SELECT USING (auth.email() LIKE '%@sprintbuilds.dev');

-- RLS: any user can submit prequal forms
CREATE POLICY "Anyone can insert prequal forms" ON prequal_forms
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can read prequal forms" ON prequal_forms
  FOR SELECT USING (auth.email() LIKE '%@sprintbuilds.dev');

-- RLS: users can read their own sprints
CREATE POLICY "Users can read their own sprints" ON sprints
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all sprints" ON sprints
  FOR SELECT USING (auth.email() LIKE '%@sprintbuilds.dev');

CREATE POLICY "Admins can update sprints" ON sprints
  FOR UPDATE USING (auth.email() LIKE '%@sprintbuilds.dev');

-- RLS: anyone can read published FAQs
CREATE POLICY "Anyone can read FAQs" ON faqs
  FOR SELECT USING (published = true);

CREATE POLICY "Admins can manage FAQs" ON faqs
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

-- RLS: anyone can subscribe to newsletter
CREATE POLICY "Anyone can subscribe" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can read subscribers" ON newsletter_subscribers
  FOR SELECT USING (auth.email() LIKE '%@sprintbuilds.dev');
