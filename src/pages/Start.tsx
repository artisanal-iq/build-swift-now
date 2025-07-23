import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabaseClient'

const schema = z.object({
  idea: z.string().min(10),
  targetUsers: z.string().min(2),
  hasDesigns: z.enum(['yes','no']),
  designLink: z.string().url().optional().or(z.literal('')),
  timeline: z.string().min(1),
  budget: z.string().min(1),
  email: z.string().email(),
  features: z.string().optional(),
  integrations: z.string().optional()
})

type FormData = z.infer<typeof schema>

const steps = ['Idea', 'Timeline & Budget', 'Details', 'Contact']

export default function Start() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      idea: '',
      targetUsers: '',
      hasDesigns: 'no',
      designLink: '',
      timeline: '',
      budget: '',
      email: '',
      features: '',
      integrations: ''
    }
  })

  const hasDesigns = form.watch('hasDesigns')

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const onSubmit = async (data: FormData) => {
    try {
      await supabase.from('intake_forms').insert([{ ...data }])
    } catch (err) {
      console.error(err)
    }

    const zapUrl = import.meta.env.VITE_ZAPIER_INTAKE_URL
    if (zapUrl) {
      fetch(zapUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).catch(() => {})
    }

    const emailUrl = import.meta.env.VITE_EMAIL_WEBHOOK_URL
    if (emailUrl) {
      fetch(emailUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.email }) }).catch(() => {})
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Thanks for submitting!</h2>
        <p>We\'ll review your info and email you next steps shortly.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Start My Build</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 0 && (
            <div className="space-y-4">
              <FormField control={form.control} name="idea" render={({ field }) => (
                <FormItem>
                  <FormLabel>What\'s your app idea?</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="targetUsers" render={({ field }) => (
                <FormItem>
                  <FormLabel>Who\'s the target user?</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="hasDesigns" render={({ field }) => (
                <FormItem>
                  <FormLabel>Do you have designs?</FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </FormControl>
                </FormItem>
              )} />
              {hasDesigns === 'yes' && (
                <FormField control={form.control} name="designLink" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Figma or design link</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              )}
            </div>
          )}
          {step === 1 && (
            <div className="space-y-4">
              <FormField control={form.control} name="timeline" render={({ field }) => (
                <FormItem>
                  <FormLabel>When do you need it built?</FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="ASAP">ASAP</option>
                      <option value="1-3 months">1-3 months</option>
                      <option value="3+ months">3+ months</option>
                    </select>
                  </FormControl>
                </FormItem>
              )} />
              <FormField control={form.control} name="budget" render={({ field }) => (
                <FormItem>
                  <FormLabel>Your budget</FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="$2k">$2k (MVP Package)</option>
                      <option value="$5k">$5k+</option>
                      <option value="$10k">$10k+</option>
                    </select>
                  </FormControl>
                </FormItem>
              )} />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <FormField control={form.control} name="features" render={({ field }) => (
                <FormItem>
                  <FormLabel>Key features</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                </FormItem>
              )} />
              <FormField control={form.control} name="integrations" render={({ field }) => (
                <FormItem>
                  <FormLabel>Needed integrations</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                </FormItem>
              )} />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Your email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          )}
          <div className="flex justify-between">
            {step > 0 && <Button type="button" variant="outline" onClick={back}>Back</Button>}
            {step < steps.length - 1 && (
              <Button type="button" onClick={next}>Next</Button>
            )}
            {step === steps.length - 1 && (
              <Button type="submit">Submit</Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  )
}

