import { useEffect, useState } from 'react'
import type { TocEntry } from '@/lib/blog'

interface BlogTOCProps {
  entries: TocEntry[]
}

/**
 * Table of contents for a blog post. Highlights the currently visible
 * heading based on scroll position.
 */
export function BlogTOC({ entries }: BlogTOCProps) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (entries.length === 0) return

    const observer = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-80px 0px -80% 0px' },
    )

    entries.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [entries])

  if (entries.length < 2) return null

  return (
    <nav className="mb-8 p-4 bg-muted/30 rounded-lg border" aria-label="Table of contents">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        On this page
      </h3>
      <ul className="space-y-1">
        {entries.map(({ id, text, level }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`block text-sm py-1 transition-colors rounded px-2 ${
                activeId === id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              style={{ paddingLeft: `${(level - 1) * 12 + 8}px` }}
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById(id)
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' })
                  setActiveId(id)
                }
              }}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
