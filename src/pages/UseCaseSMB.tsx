import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle, Star, Zap, Users, BarChart3, Calendar, ClipboardList, ShoppingCart } from "lucide-react"
import { SEO } from "@/components/SEO"
import { buildOrganizationSchema, buildServiceSchema } from "@/lib/seo"

const pains = [
  "Off-the-shelf SaaS doesn't fit our weird workflow",
  "Enterprise software costs more than our rent",
  "Spreadsheets aren't cutting it anymore",
  "I need something my whole team can use",
]

const useCases = [
  { icon: ShoppingCart, title: "Customer Order Portal" },
  { icon: BarChart3, title: "Internal KPI Dashboard" },
  { icon: Calendar, title: "Appointment Scheduling System" },
  { icon: ClipboardList, title: "Inventory Management Tool" },
]

export default function UseCaseSMB() {
  return (
    <>
      <SEO
        title="Custom Business Software for SMBs — Flat $2,000 | SprintBuild"
        description="Small business owners: get custom dashboards, portals, and tools built for your workflow. Production-ready in 14 days. No enterprise pricing."
        canonical="https://sprintbuild.io/use-cases/smb"
        schema={[buildOrganizationSchema(), buildServiceSchema("SMB Owners")]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                For Small Business Owners
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Your Business Deserves Software That Fits
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Custom internal tools, customer portals, and workflow automation — built for your exact needs, not forced into a SaaS box.
              </p>
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                <Link to="/start">
                  Build Your Business Tool →
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
            <div className="bg-muted/50 rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-4 text-destructive">Pain points we solve:</h3>
              <ul className="space-y-4">
                {pains.map((pain) => (
                  <li key={pain} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <span className="text-foreground">{pain}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              You know exactly what your business needs — a dashboard, a customer portal, an inventory tracker. The problem is finding someone to build it without spending your annual IT budget.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              SprintBuild delivers production-quality business software at a price that makes sense for growing companies. One sprint, one app, $2,000.
            </p>
          </div>

          <h3 className="text-2xl font-bold text-center mb-8 mt-12">What Our Clients Build</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((uc) => (
              <Card key={uc.title} className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shrink-0">
                    <uc.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-semibold">{uc.title}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <Card className="p-8">
            <CardContent className="p-0">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-lg mb-3 leading-relaxed">
                    "Our internal CRM was eating hours. SprintBuild automated it in one sprint. Saved us $3k/month in lost productivity."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground not-italic">— SMB Owner</cite>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Streamline Your Business?</h2>
          <p className="text-lg mb-8 text-white/90">Custom software. Flat $2k. Delivered in 2 weeks.</p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
            <Link to="/start">
              Build Your Business Tool →
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
