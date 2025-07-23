import { useAuth } from '@/context/AuthContext'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

const bucket = 'uploads'

const FileUploads = () => {
  const { user } = useAuth()
  const qc = useQueryClient()

  const { data } = useQuery({
    queryKey: ['files', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.storage.from(bucket).list(user!.id)
      if (error) throw error
      return data ?? []
    }
  })

  const mutation = useMutation({
    mutationFn: async (file: File) => {
      await supabase.storage.from(bucket).upload(`${user!.id}/${file.name}`, file)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['files', user?.id] })
    }
  })

  if (!user) return null

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) mutation.mutate(file)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Files</h2>
      <input type="file" onChange={onChange} />
      <ul className="list-disc ml-5 mt-2">
        {data?.map(f => (
          <li key={f.name}>{f.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default FileUploads
