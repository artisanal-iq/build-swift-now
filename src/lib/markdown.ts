/**
 * Markdown-to-HTML renderer with internal linking support.
 *
 * Features:
 * - Standard markdown (headings, bold, italic, links, images, lists, code blocks)
 * - Heading IDs for anchor/TOC linking (e.g., <h2 id="my-heading">)
 * - Internal blog links: [[slug]] or [[slug|Display Text]]
 * - Code blocks with language class
 * - Blockquotes, horizontal rules, paragraphs
 *
 * Separation of concerns: this is a pure render function.
 * The resolvers map for internal links is injected at render time so
 * this module has no Supabase dependency.
 */

export interface InternalLinkResolver {
  (slug: string): { path: string; title: string } | null
}

const defaultResolver: InternalLinkResolver = (slug: string) => ({
  path: `/blog/${slug}`,
  title: slug.replace(/-/g, ' '),
})

/**
 * Render markdown string to HTML.
 *
 * @param md - Raw markdown text
 * @param resolveInternalLink - Optional resolver for [[slug]] links.
 *   If omitted, defaults to /blog/{slug} with slug-as-title.
 */
export function markdownToHtml(
  md: string,
  resolveInternalLink?: InternalLinkResolver,
): string {
  const resolver = resolveInternalLink ?? defaultResolver

  // Escape HTML entities first (prevent XSS)
  let html = md
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // ── Block-level transformations ──────────────────────────────

  // Code blocks (fenced) — must be before inline transforms
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_match, lang, code) => {
    const langClass = lang ? ` class="language-${lang}"` : ''
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    return `<pre><code${langClass}>${escaped}</code></pre>`
  })

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')

  // Internal blog links [[slug]] or [[slug|Display Text]]
  html = html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_match, slug, text) => {
    const resolved = resolver(slug.trim())
    if (!resolved) {
      return `<span class="internal-link-broken" title="Broken link: ${slug}">${text ?? slug}</span>`
    }
    const displayText = text ?? resolved.title
    return `<a href="${resolved.path}" class="internal-link">${displayText}</a>`
  })

  // Standard markdown links [text](url)
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2">$1</a>',
  )

  // Images ![alt](url)
  html = html.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<img src="$2" alt="$1" loading="lazy" />',
  )

  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>')

  // Italic
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  html = html.replace(/_([^_]+)_/g, '<em>$1</em>')

  // Strikethrough
  html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>')

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr />')

  // Blockquotes
  html = html.replace(/^>\s?(.+)$/gm, '<blockquote>$1</blockquote>')
  // Collapse consecutive blockquotes
  html = html.replace(/<\/blockquote>\n<blockquote>/g, '\n')

  // Headings with auto-generated IDs for anchor linking
  html = html.replace(/^### (.+)$/gm, (_match, text) => {
    const id = slugifyHeading(text)
    return `<h3 id="${id}">${text}</h3>`
  })
  html = html.replace(/^## (.+)$/gm, (_match, text) => {
    const id = slugifyHeading(text)
    return `<h2 id="${id}">${text}</h2>`
  })
  html = html.replace(/^# (.+)$/gm, (_match, text) => {
    const id = slugifyHeading(text)
    return `<h1 id="${id}">${text}</h1>`
  })

  // Unordered lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')

  // Ordered lists
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
  // Second pass for ordered lists (after unordered list wrapping)
  html = html.replace(
    /(<li>.*?<\/li>\n?)+(?![^<]*>)/g,
    (match) => {
      // Only wrap if not already inside a <ul> or <ol>
      if (match.startsWith('<ul>') || match.startsWith('<ol>')) return match
      // Check if original was ordered (regex above captures both, so wrap remaining)
      return `<ol>${match}</ol>`
    },
  )

  // Paragraphs — wrap remaining text blocks not already in block-level tags
  const blockLevelTags =
    /^<(h[1-6]|ul|ol|li|pre|blockquote|hr|div|table)[ >]/i
  const lines = html.split('\n')
  const result: string[] = []
  let inParagraph = false

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) {
      if (inParagraph) {
        result.push('</p>')
        inParagraph = false
      }
      continue
    }

    if (blockLevelTags.test(trimmed) || trimmed.startsWith('<')) {
      if (inParagraph) {
        result.push('</p>')
        inParagraph = false
      }
      result.push(trimmed)
    } else {
      if (!inParagraph) {
        result.push('<p>')
        inParagraph = true
      } else {
        result.push('<br />')
      }
      result.push(trimmed)
    }
  }

  if (inParagraph) result.push('</p>')
  html = result.join('\n')

  // Clean up nested list issues: unwrap <li> that got double-wrapped
  html = html.replace(/<ul><li>/g, '<li>')
  html = html.replace(/<\/li><\/ul>/g, '</li>')
  html = html.replace(/<ol><li>/g, '<li>')
  html = html.replace(/<\/li><\/ol>/g, '</li>')

  return html
}

/**
 * Slugify a heading text into a URL-safe anchor ID.
 * (Re-exported from blog.ts for markdown module self-containment)
 */
function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    || 'heading'
}
