import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const EmailCaptureForm = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await supabase.from('newsletter_subscribers').insert([{ email }])
    } catch (err) {
      console.error(err)
    }
    const webhook = import.meta.env.VITE_NEWSLETTER_WEBHOOK_URL
    if (webhook) {
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      }).catch(() => {})
    }
    setSubmitted(true)
  }

  if (submitted) {
    return <p className="text-sm">Thanks for subscribing!</p>
  }

  return (
    <form onSubmit={submit} className="flex gap-2 max-w-sm">
      <Input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      <Button type="submit">Subscribe</Button>
    </form>
  )
}

export default EmailCaptureForm
