import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { markdownToHtml } from '@/lib/markdown'
import { extractToc, estimateReadingTime } from '@/lib/blog'
import { Seo } from '@/lib/seo'
import EmailCaptureForm from '@/components/EmailCaptureForm'
import { BlogTOC } from '@/components/BlogTOC'
import { TagBadge } from '@/components/TagBadge'
import { RelatedPosts } from '@/components/RelatedPosts'
import { usePostTags } from '@/hooks/useBlogTags'
import { useRelatedPosts } from '@/hooks/useRelatedPosts'
import { Rocket, Clock, User, Calendar, ArrowLeft } from 'lucide-react'

interface Post {
  id: string
  title: string
  content: string
  excerpt?: string
  cover_image?: string
  author?: string
  reading_time_minutes?: number
  seo_title?: string
  seo_description?: string
  canonical_url?: string
  created_at: string
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()

  const { data: post, isLoading } = useQuery({
    queryKey: ['blog_post', slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single()
      if (error) throw error
      return data as Post
    },
  })

  const { data: tags } = usePostTags(post?.id)
  const { data: relatedPosts } = useRelatedPosts(post?.id)

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="h-8 w-3/4 bg-muted animate-pulse rounded" />
          <div className="h-4 w-1/2 bg-muted animate-pulse rounded" />
          <div className="h-64 bg-muted animate-pulse rounded" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 bg-muted animate-pulse rounded" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The blog post you're looking for doesn't exist or isn't published yet.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </div>
    )
  }

  // Resolve internal blog links to actual post paths
  const htmlContent = markdownToHtml(post.content, (internalSlug) => {
    // For internal links, we just point to /blog/{slug}
    // The slug might not exist at render time, but the router handles that gracefully.
    return {
      path: `/blog/${internalSlug}`,
      title: internalSlug.replace(/-/g, ' '),
    }
  })

  const toc = extractToc(post.content)
  const readingTime =
    post.reading_time_minutes ?? estimateReadingTime(post.content)

  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      <Seo
        title={post.seo_title ?? post.title}
        description={
          post.seo_description ??
          post.excerpt ??
          `Read about ${post.title} on SprintBuilds.`
        }
        canonicalUrl={post.canonical_url}
        ogImage={post.cover_image ?? undefined}
        ogType="article"
        articlePublishedTime={post.created_at}
        articleAuthor={post.author}
        articleTags={tags?.map((t) => t.name)}
      />

      {/* Minimal nav bar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <article className="max-w-3xl mx-auto">
          {/* Cover image */}
          {post.cover_image && (
            <div className="mb-8 rounded-lg overflow-hidden">
              <img
                src={post.cover_image}
                alt={post.title}
                className="w-full aspect-video object-cover"
              />
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {post.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            {post.author && (
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {post.author}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {readingTime} min read
            </span>
          </div>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {tags.map((tag) => (
                <TagBadge key={tag.id} name={tag.name} slug={tag.slug} />
              ))}
            </div>
          )}

          {/* Separator */}
          <hr className="mb-8 border-border" />

          {/* Table of Contents */}
          <BlogTOC entries={toc} />

          {/* Content */}
          <div
            className="prose prose-lg dark:prose-invert max-w-none
              prose-headings:scroll-mt-20
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-pre:bg-muted prose-pre:border prose-pre:border-border
              prose-code:text-primary
              prose-img:rounded-lg
              prose-blockquote:border-primary prose-blockquote:bg-muted/30 prose-blockquote:py-1"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Bottom separator */}
          <hr className="my-12 border-border" />

          {/* Tags (repeated at bottom) */}
          {tags && tags.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <TagBadge key={tag.id} name={tag.name} slug={tag.slug} />
                ))}
              </div>
            </div>
          )}

          {/* Related posts */}
          <RelatedPosts posts={relatedPosts ?? []} />

          {/* Newsletter signup */}
          <div className="mt-12 p-8 bg-muted/30 rounded-lg border text-center">
            <h2 className="text-2xl font-bold mb-2">Enjoyed this post?</h2>
            <p className="text-muted-foreground mb-6">
              Get more insights on MVP building, shipping fast, and startup growth
              delivered to your inbox.
            </p>
            <div className="flex justify-center">
              <EmailCaptureForm />
            </div>
          </div>
        </article>
      </main>
    </>
  )
}

export default BlogPost
