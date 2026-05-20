import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

export type PageContentKey =
  | 'hero_headline'
  | 'hero_subhead'
  | 'cta_start_label'
  | 'cta_call_label'
  | 'faq'

const defaultContent: Record<PageContentKey, string> = {
  hero_headline: 'Production-Quality Software in 2 Weeks for $2,000',
  hero_subhead: 'You have the vision. We build the app. Fixed scope, fixed price, zero management. You own the code.',
  cta_start_label: 'Start Your Sprint Build',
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
