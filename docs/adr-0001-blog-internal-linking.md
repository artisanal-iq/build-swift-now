# ADR-0001: Blog Internal Linking Architecture & Template Design

**Status:** Accepted

**Date:** 2026-05-10

**Author:** CTO

## Context

SPR-62 calls for an internal linking architecture between blog posts and an enhanced blog template. The existing blog (`BlogIndex.tsx`, `BlogPost.tsx`) is minimal — a flat list of posts with basic regex markdown rendering. It lacks:

- Cross-references between posts (internal links)
- Tag/category metadata for filtering and discovery
- Table of contents from headings
- SEO metadata (Open Graph, Twitter Cards, canonical URLs)
- Related post suggestions
- Reading time estimates
- Author and cover image support

The PRD (SB-E4) specifies a hidden-at-launch blog system that must be ready for publishing with zero dev time. This requires a robust architecture that scales without operational overhead.

## Decision

We implemented a layered architecture with three tiers:

### Tier 1: Data Layer (Supabase)
- **`blog_tags`** table with `blog_post_tags` junction table for many-to-many tag associations
- **`blog_categories`** table with optional `category_id` on `blog_posts`
- **`blog_related_posts`** join table for manual curation (falls back to automatic tag-based)
- **Extended `blog_posts`**: Added `author`, `cover_image`, `reading_time_minutes`, `seo_title`, `seo_description`, `canonical_url`
- RLS: public read for published content, admin-only write

### Tier 2: Rendering & Linking Engine
- **Markdown renderer** (`src/lib/markdown.ts`): Replaced the basic regex parser with one that supports:
  - Heading IDs for anchor/TOC linking (`<h2 id="my-heading">`)
  - Internal blog links via `[[slug]]` or `[[slug|Display Text]]` syntax
  - Code blocks with language class, images, blockquotes, lists, horizontal rules
  - Resolver injection pattern for internal links (no DB dependency in the renderer)
- **Blog utilities** (`src/lib/blog.ts`): Pure functions for TOC extraction, reading time, excerpt generation
- **SEO component** (`src/lib/seo/Seo.tsx`): React component rendering `<Helmet>` with Open Graph, Twitter Cards, canonical URLs, and article metadata

### Tier 3: UI Components & Hooks
- **`useBlogTags`**: Fetch all tags or per-post tags
- **`useRelatedPosts`**: Fetch curated related posts, fallback to tag-based (shared tags)
- **`BlogCard`**: Card component with cover image, author, date, reading time
- **`BlogTOC`**: Sticky TOC with scroll-spy via IntersectionObserver
- **`TagBadge`**: Clickable tag filter badge
- **`RelatedPosts`**: Grid of related post cards
- **Enhanced `BlogIndex`**: Tag filter bar, loading skeletons, empty states, responsive grid
- **Enhanced `BlogPost`**: Cover image, author/date/reading time meta, tags, TOC, related posts, newsletter CTA, SEO metadata, loading/error/not-found states

## Consequences

### Positive
- **Zero dev time for publishing**: Content editors write markdown with `[[slug]]` links; rendering is automatic
- **SEO-ready**: Every post gets proper `<title>`, meta description, OG tags, and canonical URL
- **Discoverability**: Tags are filterable on the index; related posts at the bottom of each article
- **Extensible**: New metadata fields (series, estimated read time, etc.) are just column additions
- **Testable**: The markdown renderer and blog utilities are pure functions

### Negative
- **No visual editor**: Blog content is markdown-only (acceptable for the MVP phase)
- **No caching layer**: Every page load queries Supabase (acceptable for low traffic; add CDN caching or Vercel ISR post-launch)
- **Fallback related posts**: Tag-based related posts are SQL-join heavy; at scale, consider embedding tag IDs in the post document or using a lightweight search index

### Follow-up
- Consider adding a `blog_series` table for multi-part articles
- Add post publishing date scheduling
- Add RSS feed endpoint
- Add admin UI for managing tags and related posts

## Alternatives Considered

1. **MDX-based rendering**: Rejected because it would require runtime JSX compilation and complex build tooling. Markdown with custom syntax (`[[slug]]`) is simpler and sufficient.

2. **Client-side search for related posts**: Rejected in favor of tag-based SQL queries — simpler, deterministic, and works offline.

3. **Single `related_posts` JSONB array on `blog_posts`**: Rejected because it violates normalization principles and makes manual curation harder to query.
