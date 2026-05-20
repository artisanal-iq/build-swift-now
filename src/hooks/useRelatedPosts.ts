import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

export interface RelatedPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  cover_image?: string
  created_at: string
}

/**
 * Fetch related posts for a given post.
 * First checks manually curated blog_related_posts, falls back to
 * tag-based (shared tags → related).
 */
export function useRelatedPosts(postId?: string, limit = 3) {
  return useQuery({
    queryKey: ['related_posts', postId, limit],
    enabled: !!postId,
    queryFn: async () => {
      if (!postId) return []

      // 1. Try manually curated related posts first
      const { data: curated, error: curatedError } = await supabase
        .from('blog_related_posts')
        .select(`
          related_post_id,
          related_post:blog_posts!blog_related_posts_related_post_id_fkey (
            id, title, slug, excerpt, cover_image, created_at
          )
        `)
        .eq('post_id', postId)
        .order('sort_order', { ascending: true })
        .limit(limit)

      if (!curatedError && curated?.length) {
        return curated
          .map((r: Record<string, unknown>) => r.related_post)
          .filter(Boolean) as RelatedPost[]
      }

      // 2. Fallback: tag-based related posts
      // Get tags for this post
      const { data: postTags } = await supabase
        .from('blog_post_tags')
        .select('tag_id')
        .eq('post_id', postId)

      if (!postTags?.length) return []

      const tagIds = postTags.map((t: { tag_id: string }) => t.tag_id)

      // Find other published posts sharing at least one tag
      const { data: taggedPosts } = await supabase
        .from('blog_post_tags')
        .select('post_id')
        .in('tag_id', tagIds)
        .neq('post_id', postId)

      if (!taggedPosts?.length) return []

      const relatedIds = [...new Set(taggedPosts.map(
        (t: { post_id: string }) => t.post_id,
      ))].slice(0, limit)

      const { data: posts } = await supabase
        .from('blog_posts')
        .select('id, title, slug, excerpt, cover_image, created_at')
        .in('id', relatedIds)
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(limit)

      return (posts ?? []) as RelatedPost[]
    },
    staleTime: 5 * 60 * 1000,
  })
}
