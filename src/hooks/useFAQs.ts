import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

export interface FAQ {
  id: string
  question: string
  answer: string
  sort_order: number
  published: boolean
}

export function useFAQs() {
  return useQuery({
    queryKey: ['faqs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .eq('published', true)
        .order('sort_order', { ascending: true })
      if (error) throw error
      return data as FAQ[]
    },
    staleTime: 5 * 60 * 1000, // 5 min cache
  })
}
