import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import SEO from '@/components/SEO'
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Info } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'

const schema = z.object({
  idea: z.string().min(10),
  targetUsers: z.string().min(2),
  hasDesigns: z.enum(['figma', 'sketch', 'no']),
  designLink: z.string().url().optional().or(z.literal('')),
  timeline: z.string().min(1),
  budget: z.string().min(1),
  fullName: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  referral: z.string().optional(),
  features: z.string().optional(),
  integrations: z.string().optional()
})

type FormData = z.infer<typeof schema>

const steps = ['Tell us about your app', 'Timeline & Budget', 'Features & Integrations', 'Contact Info']

export default function Start() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      idea: '',
      targetUsers: '',
      hasDesigns: 'no',
      designLink: '',
      timeline: '',
      budget: '',
      fullName: '',
      email: '',
      company: '',
      referral: '',
      features: '',
      integrations: ''
    }
  })

  const hasDesigns = form.watch('hasDesigns')

  useEffect(() => {
    const plan = sessionStorage.getItem('selectedPlan')
    if (plan) {
      setSelectedPlan(plan)
      if (plan === 'Standard Build') form.setValue('budget', '$2k')
      if (plan === 'Launch Ready') form.setValue('budget', '$2.5k')
      if (plan === 'Scaling Support') form.setValue('budget', '$2.75k')
    }
  }, [form])

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const onSubmit = async (data: FormData) => {
    const plan = sessionStorage.getItem('selectedPlan')
    const payload = {
      ...data,
      selectedPlan: plan,
      pricingPlanType: plan === 'Scaling Support' ? 'recurring' : 'flat'
    }

    try {
      await supabase.from('intake_forms').insert([payload])
    } catch (err) {
      console.error(err)
    }

    const zapUrl = import.meta.env.VITE_ZAPIER_INTAKE_URL
    if (zapUrl) {
      fetch(zapUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {})
    }

    const emailUrl = import.meta.env.VITE_EMAIL_WEBHOOK_URL
    if (emailUrl) {
      fetch(emailUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.email }) }).catch(() => {})
    }

    const slackUrl = import.meta.env.VITE_SLACK_WEBHOOK_URL
    if (slackUrl) {
      const text = `New intake from ${data.fullName} - ${plan ?? 'No plan'} - ${data.budget} - ${data.timeline}\n${data.idea}`
      fetch(slackUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }).catch(() => {})
      if (plan === 'Scaling Support') {
        fetch(slackUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: '⚠️ Scaling Support requested from new client' })
        }).catch(() => {})
      }
    }

    sessionStorage.removeItem('selectedPlan')

    setSubmitted(true)
  }

  if (submitted) {
    const calUrl = import.meta.env.VITE_CAL_URL
    return (
      <div className="container mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">🎉 Thanks! You're in the pipeline. We'll be in touch within 24 hours.</h2>
        {calUrl ? (
          <iframe src={calUrl} className="w-full h-[600px] border-none" />
        ) : (
          <Button asChild className="mt-4">
            <a href="/call">Book a Scoping Call</a>
          </Button>
        )}
      </div>
    )
  }

  return (
    <>
      <SEO
        title="Start Your Sprint Build — Get a Custom App in 2 Weeks for $2,000"
        description="Tell us about your app idea. We'll scope it, build it, and deliver production-ready code in 14 days. Flat $2,000 fee. No surprises."
        canonical="/start"
      />
      <div className="container mx-auto p-6 max-w-2xl">
      <h1 className="text-3xl font-bold">Start My Build</h1>
      <h2 className="text-lg text-muted-foreground mb-4">Step {step + 1}: {steps[step]}</h2>
      <Progress value={(step / (steps.length - 1)) * 100} className="mb-6" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 0 && (
            <div className="space-y-4 animate-fade-in">
              <FormField control={form.control} name="idea" render={({ field }) => (
                <FormItem>
                  <FormLabel>What\'s your app idea?</FormLabel>
                  <FormDescription>E.g. "An AI-powered grocery list that syncs with Instacart"</FormDescription>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="targetUsers" render={({ field }) => (
                <FormItem>
                  <FormLabel>Who\'s the target user?</FormLabel>
                  <FormDescription>E.g. "Busy parents, small business owners, Shopify store managers"</FormDescription>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="hasDesigns" render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-1">Do you have designs? <Info className="w-4 h-4" /></FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="figma">Yes - Full Figma File</option>
                      <option value="sketch">Yes - Rough Sketch</option>
                      <option value="no">No</option>
                    </select>
                  </FormControl>
                </FormItem>
              )} />
              {hasDesigns !== 'no' && (
                <FormField control={form.control} name="designLink" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-1">Figma or design link <Info className="w-4 h-4" /></FormLabel>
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
              {selectedPlan && (
                <Badge className="mb-2">🚀 {selectedPlan} selected</Badge>
              )}
              <FormField control={form.control} name="timeline" render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-1">When do you need it built? <Info className="w-4 h-4" /></FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="ASAP">ASAP (this week)</option>
                      <option value="2 weeks">Within 2 weeks</option>
                      <option value="next month">Next month</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </FormControl>
                </FormItem>
              )} />
              <FormField control={form.control} name="budget" render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-1">Your budget <Info className="w-4 h-4" /></FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="$2k">$2k – MVP (Core Build)</option>
                      <option value="$2.5k">$2.5k – MVP + Launch Ready</option>
                      <option value="$2.75k">$2.75k – MVP + Launch & Scaling</option>
                      <option value="not sure">Not sure yet</option>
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
                  <FormLabel className="flex items-center gap-1">Key features <Info className="w-4 h-4" /></FormLabel>
                  <FormDescription>E.g. "User login, dashboard, Stripe integration, admin panel"</FormDescription>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                </FormItem>
              )} />
              <FormField control={form.control} name="integrations" render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-1">Needed integrations <Info className="w-4 h-4" /></FormLabel>
                  <FormDescription>E.g. "OpenAI, Shopify, Zapier, Google Maps"</FormDescription>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                </FormItem>
              )} />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <FormField control={form.control} name="fullName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="company" render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-1">Company or website <Info className="w-4 h-4" /></FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )} />
              <FormField control={form.control} name="referral" render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-1">How did you hear about us? <Info className="w-4 h-4" /></FormLabel>
                  <FormControl>
                    <select {...field} className="border p-2 rounded w-full">
                      <option value="">Select one</option>
                      <option value="Referral">Referral</option>
                      <option value="Twitter">Twitter</option>
                      <option value="Google">Google</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Other">Other</option>
                    </select>
                  </FormControl>
                </FormItem>
              )} />
            </div>
          )}
          <div className="flex justify-between">
            {step > 0 && (
              <Button type="button" variant="secondary" onClick={back}>
                Back
              </Button>
            )}
            {step < steps.length - 1 && (
              <Button type="button" variant="default" onClick={next}>
                Next
              </Button>
            )}
            {step === steps.length - 1 && (
              <Button type="submit" variant="default">
                Submit
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
    </>
  )
}

