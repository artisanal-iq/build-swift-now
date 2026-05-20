import { Link } from 'react-router-dom'

interface TagBadgeProps {
  name: string
  slug: string
  active?: boolean
  onClick?: (slug: string) => void
}

/**
 * A clickable tag badge for blog post categories/tags.
 */
export function TagBadge({ name, slug, active, onClick }: TagBadgeProps) {
  const baseClass =
    'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200'
  const activeClass = active
    ? 'bg-primary text-primary-foreground'
    : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary cursor-pointer'

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(slug)}
        className={`${baseClass} ${activeClass}`}
      >
        {name}
      </button>
    )
  }

  return (
    <Link to={`/blog?tag=${slug}`} className={`${baseClass} ${activeClass}`}>
      {name}
    </Link>
  )
}
