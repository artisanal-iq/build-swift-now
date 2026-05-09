-- Extend the SprintBuilds schema with payment tracking, PRD documents,
-- and user profiles to complete the MVP feature set.
--
-- Adds tables referenced by the payment flow, PRD viewer module, and
-- client dashboard authentication extension.

-- ── 1. Payments ──────────────────────────────────────────────────
-- Tracks individual Stripe/LemonSqueezy payment transactions for the
-- 50/25/25 deposit → Day 7 → Day 14 payment schedule.
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_build_id uuid NOT NULL REFERENCES sprint_builds(id) ON DELETE CASCADE,
  amount integer NOT NULL CHECK (amount > 0),
  currency text DEFAULT 'usd',
  milestone text NOT NULL CHECK (milestone IN ('deposit','day7','day14')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','succeeded','failed','refunded')),
  provider text NOT NULL DEFAULT 'stripe' CHECK (provider IN ('stripe','lemonsqueezy')),
  provider_payment_id text,
  paid_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ── 2. PRD documents ────────────────────────────────────────────
-- Stores the generated PRD markdown documents per sprint build.
-- Referenced by the PRD Viewer module in the client dashboard.
CREATE TABLE IF NOT EXISTS prd_documents (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_build_id uuid NOT NULL REFERENCES sprint_builds(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'Product Requirements Document',
  content text NOT NULL,
  version integer DEFAULT 1,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(sprint_build_id, version)
);

-- ── 3. User profiles ────────────────────────────────────────────
-- Extends Supabase Auth with app-specific metadata for client users.
-- Mirrors auth.users() to avoid direct auth schema queries.
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid UNIQUE NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  company text,
  avatar_url text,
  role text DEFAULT 'client' CHECK (role IN ('client','admin','superadmin')),
  sprint_build_id uuid REFERENCES sprint_builds(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ── Indexes ─────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_payments_sprint ON payments(sprint_build_id);
CREATE INDEX IF NOT EXISTS idx_payments_milestone ON payments(sprint_build_id, milestone);
CREATE INDEX IF NOT EXISTS idx_payments_provider ON payments(provider_payment_id);
CREATE INDEX IF NOT EXISTS idx_prd_documents_sprint ON prd_documents(sprint_build_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_user ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON user_profiles(email);
CREATE INDEX IF NOT EXISTS idx_user_profiles_role ON user_profiles(role);

-- ── Triggers for updated_at ─────────────────────────────────────
CREATE TRIGGER update_payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_prd_documents_updated_at
  BEFORE UPDATE ON prd_documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Row Level Security ──────────────────────────────────────────
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE prd_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Payments: clients can see their own, admins can see all
CREATE POLICY "Clients can view their own payments" ON payments
  FOR SELECT USING (
    sprint_build_id IN (
      SELECT sprint_build_id FROM user_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage payments" ON payments
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

-- PRD documents: clients can read published docs for their sprint, admins full access
CREATE POLICY "Clients can read published PRDs" ON prd_documents
  FOR SELECT USING (
    published = true AND sprint_build_id IN (
      SELECT sprint_build_id FROM user_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage PRDs" ON prd_documents
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

-- User profiles: users can read/update their own profile, admins can manage all
CREATE POLICY "Users can read own profile" ON user_profiles
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage all profiles" ON user_profiles
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

-- Allow profile creation during onboarding
CREATE POLICY "Users can create own profile" ON user_profiles
  FOR INSERT WITH CHECK (user_id = auth.uid());
