import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import SEO from '@/components/SEO'
import { BlogCard } from '@/components/BlogCard'
import { TagBadge } from '@/components/TagBadge'
import EmailCaptureForm from '@/components/EmailCaptureForm'
import { useBlogTags } from '@/hooks/useBlogTags'
import { Rocket } from 'lucide-react'

interface Post {
  id: string
  title: string
  slug: string
  excerpt?: string
  cover_image?: string
  author?: string
  reading_time_minutes?: number
  created_at: string
}

const BlogIndex = () => {
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const { data: tags, isLoading: tagsLoading } = useBlogTags()

  const { data: posts, isLoading: postsLoading } = useQuery({
    queryKey: ['blog_posts', activeTag],
    queryFn: async () => {
      // If filtering by tag, first get post IDs from blog_post_tags
      if (activeTag) {
        const tag = tags?.find((t) => t.slug === activeTag)
        if (tag) {
          const { data: junction } = await supabase
            .from('blog_post_tags')
            .select('post_id')
            .eq('tag_id', tag.id)

          if (!junction?.length) return [] as Post[]

          const postIds = junction.map((j) => j.post_id)
          const { data, error } = await supabase
            .from('blog_posts')
            .select('id, title, slug, excerpt, cover_image, author, reading_time_minutes, created_at')
            .in('id', postIds)
            .eq('published', true)
            .order('created_at', { ascending: false })

          if (error) throw error
          return data as Post[]
        }
      }

      // No tag filter — get all published posts
      const { data, error } = await supabase
        .from('blog_posts')
        .select('id, title, slug, excerpt, cover_image, author, reading_time_minutes, created_at')
        .eq('published', true)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data as Post[]
    },
    enabled: !tagsLoading || !activeTag, // wait for tags if filtering
  })

  return (
    <>
      <SEO title="Blog" description="Read about software development, MVP building, and startup insights from SprintBuilds." />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SprintBuilds</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold mb-3">Blog</h1>
            <p className="text-lg text-muted-foreground">
              Insights on building MVPs, shipping fast, and growing your startup.
            </p>
          </div>

          {/* Tag filter bar */}
          {!tagsLoading && tags && tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b">
              <TagBadge
                name="All Posts"
                slug=""
                active={!activeTag}
                onClick={() => setActiveTag(null)}
              />
              {tags.map((tag) => (
                <TagBadge
                  key={tag.id}
                  name={tag.name}
                  slug={tag.slug}
                  active={activeTag === tag.slug}
                  onClick={(slug) => setActiveTag(slug === activeTag ? null : slug)}
                />
              ))}
            </div>
          )}

          {/* Post cards grid */}
          {postsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-64 rounded-lg bg-muted animate-pulse"
                />
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <BlogCard
                  key={post.id}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  coverImage={post.cover_image}
                  author={post.author}
                  readingTimeMinutes={post.reading_time_minutes}
                  createdAt={post.created_at}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-2">
                {activeTag
                  ? 'No posts found with this tag.'
                  : 'No blog posts yet.'}
              </p>
              <p className="text-muted-foreground">
                {activeTag
                  ? 'Try selecting a different tag.'
                  : 'Check back soon for new content!'}
              </p>
            </div>
          )}

          {/* Newsletter signup */}
          <div className="mt-16 p-8 bg-muted/30 rounded-lg border text-center">
            <h2 className="text-2xl font-bold mb-2">Stay in the loop</h2>
            <p className="text-muted-foreground mb-6">
              Get monthly insights on MVP building, shipping fast, and startup growth.
            </p>
            <div className="flex justify-center">
              <EmailCaptureForm />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default BlogIndex
