import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RelatedPost } from '@/hooks/useRelatedPosts'

interface RelatedPostsProps {
  posts: RelatedPost[]
  title?: string
}

/**
 * Related posts sidebar / bottom section for blog post pages.
 */
export function RelatedPosts({
  posts,
  title = 'Related Posts',
}: RelatedPostsProps) {
  if (posts.length === 0) return null

  return (
    <section className="mt-12 border-t pt-8">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`} className="block group">
            <Card className="h-full transition-all duration-300 hover:shadow-soft hover:-translate-y-1">
              {post.cover_image && (
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-base group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>
              {post.excerpt && (
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </CardContent>
              )}
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
