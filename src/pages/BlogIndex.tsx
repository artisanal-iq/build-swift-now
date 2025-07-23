import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import EmailCaptureForm from '@/components/EmailCaptureForm'

interface Post {
  title: string
  slug: string
  excerpt?: string
}

const BlogIndex = () => {
  const { data } = useQuery({
    queryKey: ['blog_posts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('title, slug, excerpt')
        .eq('published', true)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data as Post[]
    }
  })

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">Blog</h1>
      <div className="space-y-4">
        {data?.map(post => (
          <div key={post.slug} className="border-b pb-4">
            <h2 className="text-xl font-semibold">
              <Link to={`/blog/${post.slug}`} className="text-primary underline">
                {post.title}
              </Link>
            </h2>
            {post.excerpt && (
              <p className="text-sm text-muted-foreground">{post.excerpt}</p>
            )}
          </div>
        ))}
      </div>
      <div className="mt-8">
        <h2 className="text-xl mb-2">Join the newsletter</h2>
        <EmailCaptureForm />
      </div>
    </div>
  )
}

export default BlogIndex
