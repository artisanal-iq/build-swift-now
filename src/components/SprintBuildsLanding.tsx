import { useState } from "react";
import { usePageContent } from "@/hooks/usePageContent";
import { useFAQs } from "@/hooks/useFAQs";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Rocket, 
  Zap, 
  Code, 
  Bot, 
  MessageSquare, 
  CheckCircle, 
  ArrowRight, 
  Star,
  Users,
  Clock,
  Shield,
  Target,
  Lightbulb,
  Cog,
  Database,
  Smartphone,
  BarChart3,
  Lock
} from "lucide-react";

const SprintBuildsLanding = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: heroHeadline } = usePageContent('hero_headline');
  const { data: heroSubhead } = usePageContent('hero_subhead');
  const { data: ctaStartLabel } = usePageContent('cta_start_label');
  const { data: ctaCallLabel } = usePageContent('cta_call_label');
  const navigate = useNavigate();
  const { data: faqs, isLoading: faqsLoading } = useFAQs();

  const handlePlanSelect = (plan: string) => {
    sessionStorage.setItem('selectedPlan', plan);
    toast('✅ Plan selected. Redirecting to intake form...');
    navigate('/start');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-6 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              Next Start: July 29 • 2 Slots Left This Month
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              {heroHeadline}
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              {heroSubhead}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                <Link to="/start">
                  {ctaStartLabel}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
                <Link to="/how-it-works">
                  How it works
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>

            {/* Trust Bar — CMO spec copy */}
            <div className="text-muted-foreground max-w-2xl mx-auto">
              <p className="text-sm">
                Trusted by founders and small business owners building MVPs, internal tools, 
                and customer-facing apps since 2026.
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 mt-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <span>AI Tools</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                <span>Internal Dashboards</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5" />
                <span>MVPs</span>
              </div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <div className="flex items-center gap-2">
                <Cog className="w-5 h-5" />
                <span>Automations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section id="what-we-build" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Build
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From quick MVPs to complex AI integrations — we handle the full spectrum of modern app development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">MVPs / Micro SaaS</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Full-stack applications with user auth, payments, and core features to validate your idea.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">Internal Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Custom dashboards, admin panels, and workflow tools to streamline your operations.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">AI Assistants</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  GPT-powered chatbots, content generators, and intelligent automation tools.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">No-Code + Code Hybrids</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Combining tools like Retool, Supabase, and custom code for rapid development.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works — Updated per CMO spec */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How SprintBuild Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven 4-step process that gets you from idea to shipped product in just 14 days.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">1. Tell Us Your Idea</h3>
              <p className="text-muted-foreground">
                Fill out a 5-minute intake form. Tell us what you need, who it's for, and what success looks like.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">2. We Lock the Scope</h3>
              <p className="text-muted-foreground">
                We clarify requirements in a 30-minute call and define exactly what we'll build. No surprises. No scope creep.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Cog className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">3. We Build &amp; Test</h3>
              <p className="text-muted-foreground">
                Our AI-augmented engineering team builds your app with full CI/CD, automated tests, and deployment pipeline.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">4. You Ship</h3>
              <p className="text-muted-foreground">
                In 14 days, you get a production-ready app deployed to your cloud. Full code, full ownership, zero lock-in.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
              <Link to="/how-it-works">
                See the full timeline
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features/Benefits Section — New per CMO spec */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What's Included
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-6 text-green-600 dark:text-green-400">What's Included</h3>
                <ul className="space-y-4">
                  {[
                    "Production-ready code (React + TypeScript + Node.js + PostgreSQL)",
                    "Automated testing and CI/CD pipeline",
                    "Deployed to your cloud (AWS, Vercel, Railway, or your choice)",
                    "Full documentation and handoff guide",
                    "30 days of post-launch support"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6 text-muted-foreground">What's Not Included</h3>
                <ul className="space-y-4">
                  {[
                    "Ongoing maintenance (available as add-on)",
                    "Complex AI/ML models (let's talk if you need this)",
                    "Native mobile apps (we build web apps with mobile-responsive design)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 flex items-center justify-center text-muted-foreground shrink-0">✗</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing — Updated per CMO spec */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Flat $2,000. No Surprises.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              One SprintBuild = One production-ready app delivered in 14 days.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* SprintBuild — flat $2k */}
            <Card className="relative border-primary shadow-elegant">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-primary">
                Most Popular
              </Badge>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">SprintBuild</CardTitle>
                <div className="text-4xl font-bold text-foreground mt-4">
                  $2,000
                  <span className="text-lg font-normal text-muted-foreground">/flat</span>
                </div>
                <CardDescription>One production-ready app in 14 days</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Full-stack React + Node.js + PostgreSQL</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Automated tests &amp; CI/CD pipeline</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Deployed to your cloud account</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Full code ownership — zero lock-in</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>30 days post-launch support</span>
                </div>
                <Button
                  className="w-full mt-6 bg-gradient-primary shadow-elegant"
                  onClick={() => handlePlanSelect('SprintBuild')}
                >
                  Start Your Sprint Build
                </Button>
              </CardContent>
            </Card>

            {/* SprintBuild+ */}
            <Card className="relative">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">SprintBuild+</CardTitle>
                <div className="text-4xl font-bold text-foreground mt-4">
                  $4k&ndash;$6k
                  <span className="text-lg font-normal text-muted-foreground">/flat</span>
                </div>
                <CardDescription>Larger scopes, 4-week delivery</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Everything in SprintBuild</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>4-week delivery timeline</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Larger feature scope</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Multiple user roles &amp; permissions</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Extended documentation</span>
                </div>
                <Button
                  className="w-full mt-6"
                  variant="outline"
                  onClick={() => handlePlanSelect('SprintBuild+')}
                >
                  Ask About SprintBuild+
                </Button>
              </CardContent>
            </Card>

            {/* SprintPack */}
            <Card className="relative">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">SprintPack</CardTitle>
                <div className="text-4xl font-bold text-foreground mt-4">
                  $8,500
                  <span className="text-lg font-normal text-muted-foreground">/5 builds</span>
                </div>
                <CardDescription>5 SprintBuilds at a bulk discount</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>5 SprintBuild credits</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Use on your schedule</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Dedicated project manager</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Priority scheduling</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Best for agencies &amp; growing teams</span>
                </div>
                <Button
                  className="w-full mt-6"
                  variant="outline"
                  onClick={() => handlePlanSelect('SprintPack')}
                >
                  Ask About SprintPack
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="link" size="lg">
              <Link to="/pricing">
                See what your project would cost
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials — Updated per CMO spec */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Founders Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Real results from real projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* CMO-spec testimonial */}
            <Card className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-lg mb-4">
                    "What I thought would take 3 months and $40k took 2 weeks and $2k."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground">
                    — Founder who shipped their MVP with SprintBuild
                  </cite>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-lg mb-4">
                    "The AI assistant they built handles 80% of our customer inquiries. 
                    ROI was positive within the first month of deployment."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground">
                    — Marcus Rodriguez, CEO at TechSupport Pro
                  </cite>
                </div>
              </div>
            </Card>
          </div>

          {/* Stat row — per CMO spec */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 text-center">
            <div>
              <div className="text-3xl font-bold text-foreground">14-day</div>
              <div className="text-sm text-muted-foreground">Delivery guaranteed</div>
            </div>
            <div className="w-px bg-border hidden md:block"></div>
            <div>
              <div className="text-3xl font-bold text-foreground">Production-tested</div>
              <div className="text-sm text-muted-foreground">And deployed</div>
            </div>
            <div className="w-px bg-border hidden md:block"></div>
            <div>
              <div className="text-3xl font-bold text-foreground">Full code</div>
              <div className="text-sm text-muted-foreground">Ownership</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA — Updated per CMO spec */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Ship?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Fill out our intake form and we'll review your idea within 24 hours. 
            If it's a fit, you'll have a production-ready app in 2 weeks.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
              <Link to="/start">
                {ctaStartLabel}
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
                {ctaCallLabel}
              </Link>
            </Button>
          </div>

          <p className="text-sm text-white/70">
            No commitment required. Free scope review.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about our development process
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqsLoading ? (
              <div className="text-center text-muted-foreground py-8">Loading FAQs...</div>
            ) : faqs && faqs.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id} className="border border-border rounded-lg px-6">
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                No FAQs available yet. Check back soon.
              </div>
            )}

            <div className="text-center mt-8">
              <Button asChild variant="link" size="lg">
                <Link to="/faq">
                  View all FAQs
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:hidden z-50">
        <Button asChild className="w-full bg-gradient-primary shadow-elegant">
          <Link to="/start">{ctaStartLabel} &mdash; $2,000</Link>
        </Button>
      </div>
    </div>
  );
};

export default SprintBuildsLanding;
