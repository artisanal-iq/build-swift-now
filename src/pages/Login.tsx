import { useState } from 'react'
import SEO from '@/components/SEO'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const Login = () => {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await signIn(email)
    setSent(true)
  }

  return (
    <>
      <SEO
        title="Login | SprintBuild Client Dashboard"
        description="Log in to your SprintBuild client dashboard to track project progress, view documentation, and communicate with your development team."
      />
      <div className="container mx-auto p-6 max-w-md">
        <h1 className="text-3xl font-bold mb-4">Login</h1>
        {sent ? (
          <p>Check your email for a magic link.</p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            <Button type="submit">Send Magic Link</Button>
          </form>
        )}
      </div>
    </>
  )
}

export default Login
