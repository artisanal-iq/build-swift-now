import { useAuth } from '@/context/AuthContext'
import { Navigate } from 'react-router-dom'
import { ReactNode } from 'react'

const RequireAuth = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth()
  if (loading) return <div className="p-6">Loading...</div>
  if (!user) return <Navigate to="/login" />
  return <>{children}</>
}

export default RequireAuth
