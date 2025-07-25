import { createClient } from '@supabase/supabase-js'

// Support both Vite and Next.js style env vars so the app doesn't crash when
// only one format is provided.
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://example.supabase.co'

const supabaseKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'public-anon-key'

export const supabase = createClient(supabaseUrl, supabaseKey)
