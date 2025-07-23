import { useAuth } from '@/context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

function markdownToHtml(md: string): string {
  let html = md
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/\n$/gim, '<br />')
  return html
}

const PRDViewer = () => {
  const { user } = useAuth()
  const { data } = useQuery({
    queryKey: ['prd', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.storage
        .from('prds')
        .download(`${user!.id}/prd.md`)
      if (error) throw error
      return await data.text()
    }
  })

  if (!user) return null

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Product Requirement Doc</h2>
      {data ? (
        <div className="prose" dangerouslySetInnerHTML={{ __html: markdownToHtml(data) }} />
      ) : (
        <p className="text-sm text-muted-foreground">Loading PRD...</p>
      )}
    </div>
  )
}

export default PRDViewer
