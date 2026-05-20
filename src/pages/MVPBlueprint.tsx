import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Helmet } from 'react-helmet-async'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'
import {
  Rocket,
  FileText,
  CheckCircle,
  ArrowRight,
  Download,
  Lightbulb,
  Target,
  Cog,
  Star,
  Clock,
  Users,
  BarChart3,
  Shield,
  Zap,
  Mail,
  BookOpen,
  Layers,
  Bot
} from 'lucide-react'

type Step = 'hero' | 'success' | 'error'

const DOWNLOAD_URL = '/mvp-blueprint-guide.pdf' // placeholder — replace with real hosted file

const MVPBlueprint = () => {
  const [step, setStep] = useState<Step>('hero')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [mobileMenuOpen] = useState(false)

  // ── Schema Markup ──────────────────────────────────────────────
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'MVP Blueprint — Free Guide',
    description:
      'A step-by-step guide to turning your idea into a working MVP in 14 days. Includes scoping templates, tech stack recommendations, milestone checklists, and a PRD template.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    },
    brand: {
      '@type': 'Brand',
      name: 'SprintBuilds'
    }
  }

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Build an MVP in 14 Days',
    description:
      'A proven 4-step framework for taking your startup idea from concept to a working MVP in just 14 days.',
    totalTime: 'P14D',
    estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '2000' },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Define Your Core Hypothesis',
        text: 'Identify the single problem your product solves, who it solves it for, and the one metric that proves it works.'
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Scope to the Critical Path',
        text: 'Strip everything that is not essential to testing your hypothesis. Focus only on the features that deliver core value.'
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Build in 2-Week Sprints',
        text: 'Use a fixed-timeline sprint model with daily milestones, keeping momentum high and scope contained.'
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Launch, Measure, Iterate',
        text: 'Deploy to real users on Day 14, collect feedback, and plan your next sprint based on data — not guesswork.'
      }
    ]
  }

  // ── Conversion tracking ────────────────────────────────────────
  useEffect(() => {
    if ('gtag' in window) {
      // @ts-expect-error - gtag is loaded from external script
      window.gtag('event', 'page_view', {
        page_title: 'MVP Blueprint Lead Magnet',
        page_location: '/mvp-blueprint',
        send_to: 'G-XXXXXXXXXX' // replace with real GA4 measurement ID
      })
    }
  }, [])

  const trackConversion = () => {
    if ('gtag' in window) {
      // @ts-expect-error - gtag
      window.gtag('event', 'conversion', {
        send_to: 'AW-XXXXXXXXXX/XxXXxXXxXXx', // replace with real conversion ID
        value: 0,
        currency: 'USD',
        transaction_id: `lm_${Date.now()}`
      })
    }
  }

  // ── Email capture + lead magnet flow ───────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMsg('')

    try {
      // Store subscriber with source tracking
      const { error: dbError } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email, source: 'mvp_blueprint' }])

      if (dbError) {
        // If duplicate email, treat as success — they already have access
        if (dbError.code === '23505') {
          setStep('success')
          trackConversion()
          return
        }
        throw dbError
      }

      // Fire webhook for downstream automation (Zapier, email delivery, Slack)
      const webhook = import.meta.env.VITE_NEWSLETTER_WEBHOOK_URL
      if (webhook) {
        fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            source: 'mvp_blueprint',
            timestamp: new Date().toISOString()
          })
        }).catch(() => {
          // webhook failure is non-blocking
        })
      }

      // Also fire lead magnet specific webhook if configured
      const leadWebhook = import.meta.env.VITE_LEAD_MAGNET_WEBHOOK_URL
      if (leadWebhook) {
        fetch(leadWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            lead_magnet: 'mvp_blueprint',
            timestamp: new Date().toISOString()
          })
        }).catch(() => {})
      }

      // Track conversion
      trackConversion()

      setStep('success')
    } catch (err) {
      console.error('Lead capture error:', err)
      setErrorMsg(
        'Something went wrong. Please try again, or email us directly at hello@sprintbuilds.dev'
      )
      setStep('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Free MVP Blueprint — Build Your App in 14 Days | SprintBuilds</title>
        <meta
          name="description"
          content="Get the free MVP Blueprint guide: a step-by-step framework for turning your startup idea into a working app in 14 days. Includes scoping templates, tech stack advice, and milestone checklists."
        />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>

        {/* Open Graph */}
        <meta property="og:title" content="Free MVP Blueprint — Build Your App in 14 Days" />
        <meta
          property="og:description"
          content="A proven 4-step framework to build your MVP in 14 days. Free guide with templates, checklists, and expert tips."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sprintbuilds.dev/mvp-blueprint" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free MVP Blueprint — Build Your App in 14 Days" />
        <meta
          name="twitter:description"
          content="A proven 4-step framework to build your MVP in 14 days. Free guide with templates, checklists, and expert tips."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* ── Header ──────────────────────────────────────────────── */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">SprintBuilds</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#what-you-get"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                What You Get
              </a>
              <a
                href="#blueprint"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                The Blueprint
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Results
              </a>
            </nav>

            <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
              <Link to="/call">Book a Call</Link>
            </Button>
          </div>
        </header>

        {/* ── Hero / Email Capture Section ─────────────────────────── */}
        <section className="relative overflow-hidden py-20 md:py-32">
          {/* Background gradient decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-primary opacity-[0.03] rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-accent opacity-[0.03] rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center animate-fade-in">
              <Badge variant="secondary" className="mb-6 px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                Free Download • No Credit Card Required
              </Badge>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
                The MVP Blueprint
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
                Turn your startup idea into a{' '}
                <span className="text-primary font-semibold">working, deployed app</span> in
                just 14 days — using the same framework that{' '}
                <span className="font-semibold">100+ founders</span> have used to ship fast.
              </p>

              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Includes: scoping templates • PRD outline • tech stack guide • milestone
                checklist • deployment runbook
              </p>

              {/* ── Email Capture Form ─────────────────────────────── */}
              {step === 'hero' && (
                <div className="max-w-lg mx-auto">
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <div className="relative flex-1">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                        className="pl-10 h-12 text-base"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="bg-gradient-primary shadow-elegant text-base h-12 px-8 whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="animate-spin h-5 w-5"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Me the Blueprint
                          <Download className="w-5 h-5" />
                        </span>
                      )}
                    </Button>
                  </form>
                  <p className="text-sm text-muted-foreground mt-3">
                    No spam. Unsubscribe anytime. Your email is safe with us.
                  </p>
                </div>
              )}

              {/* ── Success State ──────────────────────────────────── */}
              {step === 'success' && (
                <div className="max-w-lg mx-auto animate-scale-in">
                  <Card className="border-success/30 bg-success/5">
                    <CardHeader className="text-center pb-2">
                      <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl text-foreground">
                        You're In! 🎉
                      </CardTitle>
                      <CardDescription className="text-lg mt-2">
                        Your MVP Blueprint is ready to download.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-center">
                        Check your inbox for an email with the download link. (If you don't see
                        it in a few minutes, check spam or promotions.)
                      </p>

                      {/* Direct download link as fallback */}
                      <div className="bg-background rounded-lg p-4 border border-border">
                        <p className="text-sm font-medium text-foreground mb-2">
                          Instant access:
                        </p>
                        <Button
                          asChild
                          className="w-full bg-gradient-primary shadow-elegant"
                        >
                          <a href={DOWNLOAD_URL} download>
                            <Download className="w-4 h-4 mr-2" />
                            Download MVP Blueprint (PDF)
                          </a>
                        </Button>
                      </div>

                      <p className="text-sm text-muted-foreground text-center">
                        While you download, check out our{' '}
                        <Link to="/start" className="text-primary hover:underline">
                          SprintBuild service
                        </Link>{' '}
                        if you want us to build your MVP for you.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* ── Error State ────────────────────────────────────── */}
              {step === 'error' && (
                <div className="max-w-lg mx-auto animate-fade-in">
                  <Card className="border-destructive/30 bg-destructive/5">
                    <CardContent className="pt-6">
                      <p className="text-destructive mb-4">{errorMsg}</p>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setStep('hero')
                          setErrorMsg('')
                        }}
                      >
                        Try Again
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Trust Bar ────────────────────────────────────────────── */}
        <section className="py-12 bg-muted/30 border-y">
          <div className="container mx-auto px-6">
            <p className="text-center text-sm text-muted-foreground mb-6 uppercase tracking-wider font-medium">
              Trusted by founders at
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-primary" />
                <span className="font-medium">SaaS Startups</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full" />
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-accent" />
                <span className="font-medium">AI Founders</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full" />
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                <span className="font-medium">Indie Hackers</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full" />
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                <span className="font-medium">Enterprise Teams</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── What You Get ──────────────────────────────────────────── */}
        <section id="what-you-get" className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What's Inside the Blueprint
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to go from idea to deployed MVP — no fluff, just actionable
                templates and frameworks.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg mb-3 flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Hypothesis Worksheet</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    A structured template to define your core problem, target user, and success
                    metric — before writing a single line of code.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-accent rounded-lg mb-3 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">PRD Template</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    A battle-tested Product Requirements Document template used by 100+ founders
                    to scope their MVP scope clearly.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg mb-3 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Tech Stack Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Which stack to choose for your use case — React vs Next.js, Supabase vs
                    Firebase, Vercel vs Railway — with trade-offs explained.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-accent rounded-lg mb-3 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Milestone Checklist</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Day-by-day checklist for your 14-day sprint. Know exactly what to build
                    each day to ship on time.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg mb-3 flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Deployment Runbook</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Step-by-step deployment guide for Vercel, Docker, and custom domains —
                    with SSL, CI/CD, and monitoring checklist.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-accent rounded-lg mb-3 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Anti-Patterns Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    The top 10 mistakes founders make when building MVPs — and exactly how to
                    avoid each one.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* ── The Blueprint Steps ──────────────────────────────────── */}
        <section id="blueprint" className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                The 4-Step Framework
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The same process we use to ship production apps for 100+ founders — now
                available as a free guide.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Define</h3>
                <p className="text-muted-foreground">
                  Identify the core hypothesis — who you're building for, what problem you
                  solve, and how you'll measure success.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Scope</h3>
                <p className="text-muted-foreground">
                  Strip everything that is not critical. Define the smallest feature set that
                  delivers real value to early users.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Build</h3>
                <p className="text-muted-foreground">
                  Execute a fixed-timeline sprint with daily milestones. Ship iteratively, test
                  constantly, and avoid scope creep.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">4</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Launch</h3>
                <p className="text-muted-foreground">
                  Deploy to real users on Day 14. Collect data, gather feedback, and plan your
                  next iteration based on signals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Social Proof / Testimonials ───────────────────────────── */}
        <section id="testimonials" className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Founders Who Used This Framework
              </h2>
              <p className="text-xl text-muted-foreground">
                Real results from real founders who shipped in 14 days.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <blockquote className="text-lg mb-4 text-foreground">
                      "The MVP Blueprint saved us weeks of indecision. We went from a vague idea
                      to a working product in exactly 14 days. The scoping template alone was
                      worth it."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      — Alex Rivera, CTO at PayFlow
                    </cite>
                  </div>
                </div>
              </Card>

              <Card className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center shrink-0">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <blockquote className="text-lg mb-4 text-foreground">
                      "I had been 'planning' my SaaS for 6 months. The Blueprint framework got
                      me to launch in 2 weeks. Revenue started flowing on Day 16."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      — Priya Sharma, Founder at InsightDash
                    </cite>
                  </div>
                </div>
              </Card>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-16">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">100+</div>
                <div className="text-sm text-muted-foreground">Apps Shipped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-1">14</div>
                <div className="text-sm text-muted-foreground">Days to Launch</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">$2K</div>
                <div className="text-sm text-muted-foreground">Flat Build Fee</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ────────────────────────────────────────────── */}
        <section className="py-20 bg-gradient-primary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Ship Your MVP?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Get the free MVP Blueprint now, or let us build your app for you in 14 days —
              flat fee, no surprises.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {step !== 'success' ? (
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 py-4"
                  onClick={() =>
                    document
                      .querySelector('.container.mx-auto.px-6.text-center.animate-fade-in')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  <Download className="mr-2 w-5 h-5" />
                  Get the Free Blueprint
                </Button>
              ) : (
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 py-4"
                >
                  <a href={DOWNLOAD_URL} download>
                    <Download className="mr-2 w-5 h-5" />
                    Download Blueprint PDF
                  </a>
                </Button>
              )}
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 bg-transparent border-white/20 text-white hover:bg-white/10"
              >
                <Link to="/start">
                  Build My MVP
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────── */}
        <footer className="py-12 border-t bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <Link to="/" className="flex items-center space-x-2 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-foreground">SprintBuilds</span>
              </Link>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <a
                  href="mailto:hello@sprintbuilds.dev"
                  className="hover:text-foreground transition-colors"
                >
                  hello@sprintbuilds.dev
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Terms
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy
                </a>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
              © 2024 SprintBuilds. Built for founders who ship fast.
            </div>
          </div>
        </footer>

        {/* Mobile Sticky CTA */}
        {step === 'hero' && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:hidden z-50">
            <Button
              className="w-full bg-gradient-primary shadow-elegant"
              onClick={() =>
                document
                  .querySelector('input[type="email"]')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }
            >
              Get the Free Blueprint
            </Button>
          </div>
        )}
      </div>
    </>
  )
}

export default MVPBlueprint
