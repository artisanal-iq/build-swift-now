import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

export type PageContentKey =
  | 'hero_headline'
  | 'hero_subhead'
  | 'cta_start_label'
  | 'cta_call_label'
  | 'faq'

const defaultContent: Record<PageContentKey, string> = {
  hero_headline: 'From Idea to App in 2 Weeks \u2014 for $2,000 Flat',
  hero_subhead: 'We scope it, build it, and ship it. You get a working MVP, internal tool, or AI-powered app \u2014 fast.',
  cta_start_label: 'Start My Build',
  cta_call_label: 'Book a Free Scope Call',
  faq: ''
}

export function usePageContent(key: PageContentKey) {
  return useQuery({
    queryKey: ['page_content', key],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('page_content')
        .select('value')
        .eq('key', key)
        .single()
      if (error) throw error
      return data?.value as string
    },
    retry: false,
    staleTime: Infinity,
    initialData: defaultContent[key]
  })
}
