import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Rocket,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Users,
  Clock,
  Lightbulb,
  Target,
  Code,
  DollarSign,
  Shield,
  BarChart3,
  MessageSquare,
  Building2,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { buildOrganizationSchema, buildServiceSchema } from "@/lib/seo";

const benefits = [
  {
    icon: Rocket,
    title: "MVP in 2 Weeks — Not 6 Months",
    description: "Stop waiting for a technical co-founder. We ship your working MVP in 14 days so you can start collecting feedback and iterating."
  },
  {
    icon: DollarSign,
    title: "$2,000 Flat — No Equity Required",
    description: "Unlike CTO-for-equity arrangements or agency retainers, you pay a flat fee and keep 100% ownership. No dilution, no hidden costs."
  },
  {
    icon: Code,
    title: "Investor-Ready Architecture",
    description: "We build with production-grade stacks (React, Supabase, Node.js) so your demo isn't a prototype — it's a deployable product."
  },
  {
    icon: Users,
    title: "Demo to Investors Day 15",
    description: "Live URL, working features, and real user flows. Walk into your pitch meeting with a product, not a pitch deck."
  }
];

const process = [
  {
    step: "01",
    title: "Pitch Your Idea",
    desc: "Fill out a 5-minute intake form describing your vision, target users, and must-have features.",
    duration: "Day 1"
  },
  {
    step: "02",
    title: "Scope Lock",
    desc: "We deliver a detailed PRD with wireframes, tech stack, and timeline within 48 hours. You approve before we build.",
    duration: "Day 2-3"
  },
  {
    step: "03",
    title: "Build Sprint",
    desc: "Our AI-augmented engineering team builds your MVP. You get daily updates on what shipped.",
    duration: "Day 4-12"
  },
  {
    step: "04",
    title: "QA & Deploy",
    desc: "Full test suite, performance audit, and production deployment. Handoff includes source code, docs, and admin access.",
    duration: "Day 13-14"
  }
];

const testimonials = [
  {
    quote: "I was stuck for 6 months trying to find a CTO. SprintBuild shipped my MVP in 2 weeks. Closed my pre-seed round two weeks later.",
    author: "SaaS Founder",
    role: "Pre-Seed, $500k Raised"
  },
  {
    quote: "We needed an AI-powered dashboard to show at demo day. They delivered it in 12 days. We won 'Best in Show.'",
    author: "Y Combinator Founder",
    role: "W22 Batch"
  }
];

const faqs = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. You describe what you need — we build it. No technical skills required."
  },
  {
    q: "Who owns the code?",
    a: "You do. 100%. We push the source code to your private GitHub repository on delivery day."
  },
  {
    q: "What if I need changes after delivery?",
    a: "We include 14 days of bug-fix support post-launch. For new features, you can start another SprintBuild or we'll connect you with ongoing dev resources."
  },
  {
    q: "Can I show this to investors?",
    a: "Absolutely. We build production-grade applications with real URLs, authentication, and working features — not mockups or prototypes."
  },
  {
    q: "What if my idea is more complex than a standard MVP?",
    a: "We'll scope it honestly during the PRD phase. If it's beyond a single SprintBuild, we can break it into phases or recommend our Scaling Support plan."
  }
];

export default function FoundersLanding() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Build Your MVP Without a Technical Co-Founder | SprintBuilds for Founders"
        description="Founders: get a production-ready MVP in 2 weeks for $2,000 flat. Demo to investors, validate your idea, and keep 100% equity. No co-founder needed."
        canonical="https://sprintbuilds.dev/for-founders"
        schema={[buildOrganizationSchema(), buildServiceSchema("Founders")]}
      />

      <Header showNavLinks={false} />

      {/* ── Hero ─────────────────────────────── */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in">
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                For Founders • Flat $2k • No Equity
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Your MVP in 2 Weeks.
                <br />
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Your Equity Stays Yours.
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                You have the vision. We build the product. Production-ready MVP, 
                flat $2,000, delivered in 14 days. No co-founder needed, no equity given up.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                  <Link to="/start">
                    Build Your MVP → $2,000
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
                  <Link to="/call">
                    <MessageSquare className="mr-2 w-5 h-5" />
                    Talk to Our Team
                  </Link>
                </Button>
              </div>
            </div>

            {/* Value Prop Card */}
            <div className="space-y-4 animate-fade-in">
              <Card className="border-primary/20 bg-muted/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Why Founders Choose SprintBuilds
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold">No Technical Co-Founder Needed</span>
                      <p className="text-sm text-muted-foreground">We fill the engineering gap — you stay in the driver's seat.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold">100% Equity Retained</span>
                      <p className="text-sm text-muted-foreground">Flat fee, zero dilution. Your company stays yours.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold">Investor-Ready on Day 15</span>
                      <p className="text-sm text-muted-foreground">Live demo with real users, real data, real traction.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold">Full Source Code Ownership</span>
                      <p className="text-sm text-muted-foreground">Private repo in your GitHub. You own everything.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Avg delivery: 13.4 days</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  <span>4.9/5 from 50+ founders</span>
                </div>
                <div className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  <span>$3.2M raised by our founders</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pain Point Section ────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Founder's Dilemma — Solved
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every founder hits the same wall: you need a product to raise money, but you need money to build a product. 
              SprintBuilds breaks the cycle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">Can't Find a CTO?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Stop searching. We are your engineering team on demand — without the equity ask or 6-month hiring process.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">Agency Too Expensive?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Most agencies want $15k+ and 3 months. We deliver the same quality at 1/8 the cost in 1/6 the time.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">Don't Want to Code?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  You shouldn't have to. Your job is vision and strategy. Our job is shipping production software.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">Need Traction Fast?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Investors fund momentum, not ideas. Get a working product in 2 weeks and start building real traction.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── Benefits ──────────────────────────── */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Built for the Way Founders Ship
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every decision in our process is designed around what founders actually need.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <Card key={i} className="p-6 group hover:shadow-soft transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              From Idea to MVP in 14 Days
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven, repeatable process that de-risks your build from day one.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {process.map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <Badge variant="outline" className="mb-3 text-xs">{step.duration}</Badge>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────── */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Founders Who've Shipped With Us
            </h2>
            <p className="text-xl text-muted-foreground">
              Real results from real founders.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <Card key={i} className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <blockquote className="text-lg mb-4 leading-relaxed">
                      "{t.quote}"
                    </blockquote>
                    <cite className="text-sm text-muted-foreground not-italic block">
                      — {t.author}
                    </cite>
                    <span className="text-xs text-muted-foreground">{t.role}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────── */}
      <section id="faq" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Questions From Fellow Founders
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know before starting your build.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-border rounded-lg">
                <summary className="flex items-center justify-between p-6 cursor-pointer text-foreground font-medium hover:text-primary transition-colors">
                  {faq.q}
                  <span className="ml-4 shrink-0 text-muted-foreground group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <div className="px-6 pb-6 text-muted-foreground">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────── */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your MVP?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            $2,000 flat. 14 days. You own the code and keep 100% equity.
            Join 50+ founders who've shipped their MVP with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
              <Link to="/start">
                Build Your MVP → $2,000
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 bg-transparent border-white/20 text-white hover:bg-white/10"
            >
              <Link to="/call">
                <MessageSquare className="mr-2 w-5 h-5" />
                Talk to Us First
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
