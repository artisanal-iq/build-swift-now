import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

export interface Tag {
  id: string
  name: string
  slug: string
  post_count?: number
}

/**
 * Fetch all blog tags, optionally with post count per tag.
 */
export function useBlogTags() {
  return useQuery({
    queryKey: ['blog_tags'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_tags')
        .select('id, name, slug')
        .order('name', { ascending: true })
      if (error) throw error
      return (data ?? []) as Tag[]
    },
    staleTime: 5 * 60 * 1000,
  })
}

/**
 * Fetch tags for a specific blog post.
 */
export function usePostTags(postId?: string) {
  return useQuery({
    queryKey: ['blog_post_tags', postId],
    enabled: !!postId,
    queryFn: async () => {
      const { data: junction, error: junctionError } = await supabase
        .from('blog_post_tags')
        .select('tag_id')
        .eq('post_id', postId!)

      if (junctionError) throw junctionError
      if (!junction?.length) return [] as Tag[]

      const tagIds = junction.map((j) => j.tag_id)
      const { data: tags, error: tagsError } = await supabase
        .from('blog_tags')
        .select('id, name, slug')
        .in('id', tagIds)
        .order('name', { ascending: true })

      if (tagsError) throw tagsError
      return (tags ?? []) as Tag[]
    },
    staleTime: 5 * 60 * 1000,
  })
}
