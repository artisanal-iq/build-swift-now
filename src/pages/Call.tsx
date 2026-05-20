import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabaseClient'
import { useNavigate } from 'react-router-dom'
import SEO from '@/components/SEO'

const schema = z.object({
  idea: z.string().min(10),
  timeline: z.string().min(1),
  budget: z.string().min(1),
  reason: z.string().min(2)
})

type FormData = z.infer<typeof schema>

export default function Call() {
  const form = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { idea: '', timeline: '', budget: '', reason: '' } })
  const [qualified, setQualified] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (data: FormData) => {
    const isQualified = data.budget !== '<$2k' && data.timeline !== '3+ months'
    try { await supabase.from('prequal_forms').insert([{ ...data, qualified: isQualified }]) } catch (e) { console.error(e) }
    setQualified(isQualified)
    setSubmitted(true)
    if (!isQualified) {
      setTimeout(() => navigate('/start'), 2500)
    }
  }

  if (submitted && !qualified) {
    return (
      <>
        <SEO
          title="Thank You | SprintBuild"
          description="Thanks for your interest in SprintBuild. We'll be in touch."
        />
        <div className="container mx-auto p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Thanks!</h2>
          <p>Based on your answers we recommend starting with our intake form...</p>
        </div>
      </>
    )
  }

  if (submitted && qualified) {
    const calUrl = import.meta.env.VITE_CAL_URL
    return (
      <>
        <SEO
          title="Book a Scoping Call | SprintBuild"
          description="Schedule a free scoping call with SprintBuild. We'll discuss your project and define exactly what we'll build in 2 weeks for $2,000."
        />
        <div className="container mx-auto p-6">
          <iframe src={calUrl} className="w-full h-[600px] border-none" />
        </div>
      </>
    )
  }

  return (
    <>
      <SEO
        title="Book a Free Scoping Call | SprintBuild"
        description="Schedule a free 30-minute scoping call. We'll clarify your requirements, define the scope, and confirm if SprintBuild is the right fit."
        canonical="/call"
      />
      <div className="container mx-auto p-6 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Book a Call</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField control={form.control} name="idea" render={({ field }) => (
            <FormItem>
              <FormLabel>Your idea</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="timeline" render={({ field }) => (
            <FormItem>
              <FormLabel>When do you want to start?</FormLabel>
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
              <FormLabel>Estimated budget</FormLabel>
              <FormControl>
                <select {...field} className="border p-2 rounded w-full">
                  <option value="<$2k">Less than $2k</option>
                  <option value="$2k+">$2k+</option>
                  <option value="$5k+">$5k+</option>
                </select>
              </FormControl>
            </FormItem>
          )} />
          <FormField control={form.control} name="reason" render={({ field }) => (
            <FormItem>
              <FormLabel>Why a call instead of the form?</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <Button type="submit">Continue</Button>
        </form>
      </Form>
    </div>
    </>
  )
}

