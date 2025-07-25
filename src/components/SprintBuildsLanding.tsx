import { useState } from "react";
import { usePageContent } from "@/hooks/usePageContent";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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
  Smartphone
} from "lucide-react";

const SprintBuildsLanding = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: heroHeadline } = usePageContent('hero_headline');
  const { data: heroSubhead } = usePageContent('hero_subhead');
  const { data: ctaStartLabel } = usePageContent('cta_start_label');
  const { data: ctaCallLabel } = usePageContent('cta_call_label');
  const navigate = useNavigate();

  const handlePlanSelect = (plan: string) => {
    sessionStorage.setItem('selectedPlan', plan);
    toast('✅ Plan selected. Redirecting to intake form...');
    navigate('/start');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SprintBuilds</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#what-we-build" className="text-muted-foreground hover:text-foreground transition-colors">What We Build</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center space-x-4">
            <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
              <Link to="/call">{ctaCallLabel}</Link>
            </Button>
            <Button asChild size="sm" className="bg-gradient-primary shadow-elegant">
              <Link to="/start">{ctaStartLabel}</Link>
            </Button>
          </div>
        </div>
      </header>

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
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                <Link to="/start">
                  {ctaStartLabel}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
                <Link to="/call">
                  <MessageSquare className="mr-2 w-5 h-5" />
                  {ctaCallLabel}
                </Link>
              </Button>
            </div>

            {/* Trust Bar */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-muted-foreground">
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

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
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
              <h3 className="text-xl font-semibold mb-3">1. Pitch It</h3>
              <p className="text-muted-foreground">
                Tell us your idea, goals, and must-have features in a quick intake form.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">2. Scope It</h3>
              <p className="text-muted-foreground">
                We create a detailed scope, wireframes, and timeline within 48 hours.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Cog className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">3. Build It</h3>
              <p className="text-muted-foreground">
                Daily updates as we code your app with modern tech stack and best practices.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-accent rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">4. Launch It</h3>
              <p className="text-muted-foreground">
                Deploy, handoff source code, and 14-day bug fix guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              No hourly rates, no scope creep, no surprises. Just fast, quality development at a flat rate.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Standard */}
            <Card className="relative">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Standard Build</CardTitle>
                <div className="text-4xl font-bold text-foreground mt-4">
                  $2,000
                  <span className="text-lg font-normal text-muted-foreground">/flat</span>
                </div>
                <CardDescription>Perfect for MVPs and simple tools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Responsive UI</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>LLM-Ready Architecture</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Source Code Handoff</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>14-Day Bug Fix Guarantee</span>
                </div>
                <Button
                  className="w-full mt-6"
                  variant="outline"
                  onClick={() => handlePlanSelect('Standard Build')}
                >
                  Choose Standard
                </Button>
              </CardContent>
            </Card>

            {/* Launch Ready */}
            <Card className="relative border-primary shadow-elegant">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-primary">
                Most Popular
              </Badge>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Launch Ready</CardTitle>
                <div className="text-4xl font-bold text-foreground mt-4">
                  $2,500
                  <span className="text-lg font-normal text-muted-foreground">/flat</span>
                </div>
                <CardDescription>Ready for real users and traffic</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Everything in Standard</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Production Deployment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Domain & SSL Setup</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Performance Optimization</span>
                </div>
                <Button
                  className="w-full mt-6 bg-gradient-primary shadow-elegant"
                  onClick={() => handlePlanSelect('Launch Ready')}
                >
                  Choose Launch Ready
                </Button>
              </CardContent>
            </Card>

            {/* Scaling Support */}
            <Card className="relative">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Scaling Support</CardTitle>
                <div className="text-4xl font-bold text-foreground mt-4">
                  $2,750
                  <span className="text-lg font-normal text-muted-foreground">/mo</span>
                </div>
                <CardDescription>Ongoing development & maintenance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Everything in Launch Ready</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Monthly Feature Updates</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Priority Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Analytics & Monitoring</span>
                </div>
                <Button
                  className="w-full mt-6"
                  variant="outline"
                  onClick={() => handlePlanSelect('Scaling Support')}
                >
                  Choose Scaling
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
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
                    "SprintBuilds delivered our scraper dashboard in exactly 2 weeks. 
                    It's saving our team 15 hours per week on manual data collection."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground">
                    — Sarah Chen, Founder at DataFlow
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
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your App?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join 100+ founders who've shipped their ideas in just 2 weeks. 
            No contracts, no hourly billing, no surprises.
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

          <div className="flex items-center justify-center gap-4 text-white/80">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Next Start: July 29</span>
            </div>
            <div className="w-1 h-1 bg-white/60 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>2 Slots Left This Month</span>
            </div>
          </div>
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
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  What if I need more features after the initial build?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  No problem! We offer additional feature development at $500 per feature or you can upgrade to our Scaling Support plan for ongoing development at $2,750/month.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Do I own the code and can I make changes myself?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Absolutely. You get full source code ownership with complete documentation. The code is clean, well-commented, and built with standard frameworks so any developer can maintain it.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  What technology stacks do you use?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We primarily use React, Next.js, Node.js, and modern databases like Supabase or PostgreSQL. For AI features, we integrate with OpenAI, Claude, and other leading APIs. We choose the best stack for your specific needs.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Can I get help after the app launches?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! Every project includes a 14-day bug fix guarantee. After that, you can get ongoing support through our Scaling Support plan or purchase individual updates as needed.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">SprintBuilds</span>
            </div>

            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <a href="mailto:hello@sprintbuilds.dev" className="hover:text-foreground transition-colors">
                hello@sprintbuilds.dev
              </a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2024 SprintBuilds. Built for founders who ship fast.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:hidden z-50">
        <Button asChild className="w-full bg-gradient-primary shadow-elegant">
          <Link to="/start">{ctaStartLabel} - $2,000</Link>
        </Button>
      </div>
    </div>
  );
};

export default SprintBuildsLanding;