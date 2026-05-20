import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface BlogCardProps {
  title: string
  slug: string
  excerpt?: string | null
  coverImage?: string | null
  author?: string | null
  readingTimeMinutes?: number | null
  createdAt: string
}

/**
 * Blog post card for the index page grid.
 */
export function BlogCard({
  title,
  slug,
  excerpt,
  coverImage,
  author,
  readingTimeMinutes,
  createdAt,
}: BlogCardProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Link to={`/blog/${slug}`} className="block group">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-soft hover:-translate-y-1">
        {coverImage && (
          <div className="aspect-video overflow-hidden">
            <img
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        )}
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </CardTitle>
          <CardDescription className="flex items-center gap-2 text-xs">
            <span>{formattedDate}</span>
            {author && (
              <>
                <span>·</span>
                <span>{author}</span>
              </>
            )}
            {readingTimeMinutes && (
              <>
                <span>·</span>
                <span>{readingTimeMinutes} min read</span>
              </>
            )}
          </CardDescription>
        </CardHeader>
        {excerpt && (
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {excerpt}
            </p>
          </CardContent>
        )}
      </Card>
    </Link>
  )
}
