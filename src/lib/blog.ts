/**
 * Blog utility functions
 *
 * Separation of concerns: pure helpers for blog content processing.
 * No React or Supabase dependencies — testable in isolation.
 */

export interface TocEntry {
  id: string
  text: string
  level: number
}

/**
 * Extract headings from markdown content for table of contents generation.
 */
export function extractToc(markdown: string): TocEntry[] {
  const headingRegex = /^(#{1,3})\s+(.+)$/gm
  const entries: TocEntry[] = []
  let match: RegExpExecArray | null

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = slugifyHeading(text)
    entries.push({ id, text, level })
  }

  return entries
}

/**
 * Slugify a heading text into a URL-safe anchor ID.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    || 'heading'
}

/**
 * Estimate reading time in minutes based on word count.
 * Average reading speed: ~200 words per minute.
 */
export function estimateReadingTime(markdown: string): number {
  // Strip markdown syntax for word count
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, '')    // remove code blocks
    .replace(/!\[.*?\]\(.*?\)/g, '')   // remove image markup
    .replace(/\[([^\]]*)\]\(.*?\)/g, '$1') // remove link URLs, keep text
    .replace(/[#*`~>|_\-]/g, '')       // remove formatting chars
    .replace(/\n+/g, ' ')               // collapse newlines

  const wordCount = cleaned.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(wordCount / 200))
}

/**
 * Generate a plain-text excerpt from markdown content.
 */
export function generateExcerpt(markdown: string, maxLength = 160): string {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]*)\]\(.*?\)/g, '$1')
    .replace(/[#*`~>|_\-]/g, '')
    .replace(/\n+/g, ' ')
    .trim()

  if (plainText.length <= maxLength) return plainText
  return plainText.substring(0, maxLength).replace(/\s+\S*$/, '') + '…'
}
