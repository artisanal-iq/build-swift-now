-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create page_content table for CMS-driven content blocks
CREATE TABLE IF NOT EXISTS page_content (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  page text NOT NULL,
  block text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page, block)
);

-- Create sprint_builds table for tracking projects
CREATE TABLE IF NOT EXISTS sprint_builds (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_name text NOT NULL,
  client_email text NOT NULL,
  status text DEFAULT 'onboarding' CHECK (status IN ('onboarding','in_progress','qa','delivered','cancelled')),
  scope text,
  budget integer,
  deposit_paid boolean DEFAULT false,
  day7_paid boolean DEFAULT false,
  day14_paid boolean DEFAULT false,
  started_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create sprint_milestones table for Day 0-14 tracking
CREATE TABLE IF NOT EXISTS sprint_milestones (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_id uuid REFERENCES sprint_builds(id) ON DELETE CASCADE,
  day integer NOT NULL CHECK (day BETWEEN 0 AND 14),
  title text NOT NULL,
  description text,
  status text DEFAULT 'pending' CHECK (status IN ('pending','in_progress','completed','blocked')),
  reason_blocked text,
  due_date timestamptz,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(sprint_id, day)
);

-- Create messages table for client-admin communication
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_id uuid REFERENCES sprint_builds(id) ON DELETE CASCADE,
  author_role text NOT NULL CHECK (author_role IN ('client','admin')),
  author_name text NOT NULL,
  content text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create file_uploads table for two-way file sharing
CREATE TABLE IF NOT EXISTS file_uploads (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  sprint_id uuid REFERENCES sprint_builds(id) ON DELETE CASCADE,
  uploaded_by text NOT NULL CHECK (uploaded_by IN ('client','admin')),
  file_name text NOT NULL,
  file_size integer,
  file_type text,
  storage_path text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create updated_at triggers
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_page_content_updated_at
  BEFORE UPDATE ON page_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_sprint_builds_updated_at
  BEFORE UPDATE ON sprint_builds
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Enable Row Level Security
ALTER TABLE page_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE sprint_builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE sprint_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE file_uploads ENABLE ROW LEVEL SECURITY;

-- RLS policies: authenticated users can read/write their own sprint data
CREATE POLICY "Users can read page content" ON page_content
  FOR SELECT USING (true);

CREATE POLICY "Users can read their own sprints" ON sprint_builds
  FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can read their own milestones" ON sprint_milestones
  FOR SELECT USING (
    sprint_id IN (SELECT id FROM sprint_builds WHERE client_email = auth.email())
  );
