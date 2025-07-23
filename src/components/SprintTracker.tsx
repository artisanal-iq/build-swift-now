import { useAuth } from '@/context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { formatDistanceStrict } from 'date-fns'

const SprintTracker = () => {
  const { user } = useAuth()
  const { data } = useQuery({
    queryKey: ['sprint', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sprints')
        .select('*')
        .eq('user_id', user!.id)
        .single()
      if (error) throw error
      return data as { end_date: string; status: string }
    }
  })

  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!user) return null

  const remaining = data ? formatDistanceStrict(new Date(now), new Date(data.end_date)) : null

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Sprint Status</h2>
      {data ? (
        <div className="space-y-1">
          <p>Status: {data.status}</p>
          <p>Time remaining: {remaining}</p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Loading sprint info...</p>
      )}
    </div>
  )
}

export default SprintTracker
