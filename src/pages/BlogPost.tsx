import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { markdownToHtml } from '@/lib/markdown'
import EmailCaptureForm from '@/components/EmailCaptureForm'

interface Post {
  title: string
  content: string
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()

  const { data } = useQuery({
    queryKey: ['blog_post', slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('title, content')
        .eq('slug', slug)
        .eq('published', true)
        .single()
      if (error) throw error
      return data as Post
    }
  })

  if (!data) {
    return <div className="container mx-auto p-6">Loading...</div>
  }

  return (
    <div className="container mx-auto p-6 prose">
      <h1>{data.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: markdownToHtml(data.content) }} />
      <div className="mt-8 border-t pt-4">
        <h2 className="text-xl mb-2">Join the newsletter</h2>
        <EmailCaptureForm />
      </div>
    </div>
  )
}

export default BlogPost
