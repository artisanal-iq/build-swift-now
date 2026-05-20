-- Blog enhancements: tags, categories, related posts, and metadata
--
-- Adds support for the SPR-62 internal linking architecture and blog
-- template enhancement feature.

-- ── 1. Blog tags ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_tags (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- ── 2. Blog post-tag junction ───────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_post_tags (
  post_id uuid REFERENCES blog_posts(id) ON DELETE CASCADE,
  tag_id uuid REFERENCES blog_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- ── 3. Blog categories ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_categories (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Add category_id to blog_posts (optional: a post can belong to one category)
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS category_id uuid REFERENCES blog_categories(id) ON DELETE SET NULL;

-- ── 4. Related posts (manual curation via join table) ───────────
CREATE TABLE IF NOT EXISTS blog_related_posts (
  post_id uuid REFERENCES blog_posts(id) ON DELETE CASCADE,
  related_post_id uuid REFERENCES blog_posts(id) ON DELETE CASCADE,
  sort_order integer DEFAULT 0,
  PRIMARY KEY (post_id, related_post_id),
  CHECK (post_id != related_post_id)
);

-- ── 5. Additional blog_posts metadata ───────────────────────────
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS author text DEFAULT 'SprintBuilds Team';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS cover_image text;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS reading_time_minutes integer;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_title text;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_description text;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS canonical_url text;

-- ── 6. Indexes ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_blog_post_tags_post ON blog_post_tags(post_id);
CREATE INDEX IF NOT EXISTS idx_blog_post_tags_tag ON blog_post_tags(tag_id);
CREATE INDEX IF NOT EXISTS idx_blog_tags_slug ON blog_tags(slug);
CREATE INDEX IF NOT EXISTS idx_blog_categories_slug ON blog_categories(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON blog_posts(author);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_date ON blog_posts(published, created_at DESC);

-- ── 7. Row Level Security ───────────────────────────────────────
ALTER TABLE blog_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_related_posts ENABLE ROW LEVEL SECURITY;

-- Anyone can read published blog metadata
CREATE POLICY "Anyone can read blog tags" ON blog_tags
  FOR SELECT USING (true);

CREATE POLICY "Anyone can read blog post tags" ON blog_post_tags
  FOR SELECT USING (true);

CREATE POLICY "Anyone can read blog categories" ON blog_categories
  FOR SELECT USING (true);

CREATE POLICY "Anyone can read related posts" ON blog_related_posts
  FOR SELECT USING (true);

-- Admins can manage blog metadata
CREATE POLICY "Admins can manage blog tags" ON blog_tags
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

CREATE POLICY "Admins can manage blog post tags" ON blog_post_tags
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

CREATE POLICY "Admins can manage blog categories" ON blog_categories
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');

CREATE POLICY "Admins can manage related posts" ON blog_related_posts
  FOR ALL USING (auth.email() LIKE '%@sprintbuilds.dev');
