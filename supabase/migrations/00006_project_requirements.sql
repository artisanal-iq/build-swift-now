-- SprintBuilds v1.0
-- Migration 00006: Add project_requirements table for structured
-- requirement intake and priority-ordered tracking per sprint build.
--
-- This supports the /api/projects/:id/requirements endpoints.

-- ── project_requirements ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS project_requirements (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_build_id uuid NOT NULL REFERENCES sprint_builds(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low','medium','high','critical')),
  sort_order integer DEFAULT 0,
  status text NOT NULL DEFAULT 'proposed' CHECK (status IN ('proposed','approved','in_progress','completed','cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ── Indexes ─────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_project_requirements_sprint ON project_requirements(sprint_build_id);
CREATE INDEX IF NOT EXISTS idx_project_requirements_sort ON project_requirements(sprint_build_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_project_requirements_priority ON project_requirements(sprint_build_id, priority);

-- ── Trigger for updated_at ─────────────────────────────────────
CREATE TRIGGER update_project_requirements_updated_at
  BEFORE UPDATE ON project_requirements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Row Level Security ──────────────────────────────────────────
ALTER TABLE project_requirements ENABLE ROW LEVEL SECURITY;

-- Clients can read requirements for their own sprint build
CREATE POLICY "Clients can read their project requirements" ON project_requirements
  FOR SELECT USING (
    sprint_build_id IN (
      SELECT sprint_build_id FROM user_profiles WHERE user_id = auth.uid()
    )
  );

-- Admins have full access
CREATE POLICY "Admins can manage project requirements" ON project_requirements
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

-- Anyone can insert (public intake)
CREATE POLICY "Anyone can insert requirements" ON project_requirements
  FOR INSERT WITH CHECK (true);
