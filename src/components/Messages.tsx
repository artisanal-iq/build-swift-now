import { useAuth } from '@/context/AuthContext'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useState } from 'react'

const Messages = () => {
  const { user } = useAuth()
  const qc = useQueryClient()
  const [text, setText] = useState('')

  const { data } = useQuery({
    queryKey: ['messages', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: true })
      if (error) throw error
      return data ?? []
    }
  })

  const mutation = useMutation({
    mutationFn: async (content: string) => {
      await supabase.from('messages').insert({ user_id: user!.id, content })
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages', user?.id] })
      setText('')
    }
  })

  if (!user) return null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (text) mutation.mutate(text)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Messages</h2>
      <div className="space-y-2 mb-2">
        {data?.map((m: { id: string; content: string }) => (
          <div key={m.id} className="border p-2 rounded">
            <p className="text-sm">{m.content}</p>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex gap-2">
        <input className="border rounded flex-1 p-2" value={text} onChange={e => setText(e.target.value)} />
        <button type="submit" className="border px-3 rounded">Send</button>
      </form>
    </div>
  )
}

export default Messages
