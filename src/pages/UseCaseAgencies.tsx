import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle, Star, Zap, Users, Handshake, TrendingUp, Shield, Clock } from "lucide-react"
import { SEO } from "@/components/SEO"
import { buildOrganizationSchema, buildServiceSchema } from "@/lib/seo"

const pains = [
  "My clients need development but I can't staff it",
  "Freelancers are unreliable — missed deadlines, variable quality",
  "I want to offer dev services without the overhead",
]

const benefits = [
  { icon: Shield, title: "White-Label Delivery", desc: "Your brand, our build. Clients never know." },
  { icon: Clock, title: "Reliable 2-Week Turnaround", desc: "Fixed timeline, every time." },
  { icon: TrendingUp, title: "Healthy Margins", desc: "Resell at $4k–$8k. Keep the difference." },
  { icon: Handshake, title: "Flexible Scoping", desc: "One sprint or ten. Scale on demand." },
]

export default function UseCaseAgencies() {
  return (
    <>
      <SEO
        title="White-Label Development Partner for Agencies | SprintBuild"
        description="Agencies: resell SprintBuild as your engineering team. 2-week delivery, white-label, reliable. Keep the margin, skip the hiring."
        canonical="https://sprintbuild.io/use-cases/agencies"
        schema={[buildOrganizationSchema(), buildServiceSchema("Agencies")]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                For Agencies & Consultants
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Stop Turning Down Dev Work. Start Reselling Sprints.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                White-label SprintBuild as your engineering department. Deliver custom software to your clients without hiring developers.
              </p>
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                <Link to="/start">
                  Become a Partner →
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
              You're a designer, strategist, or consultant. Your clients ask for development. You either turn them away or gamble on freelancers.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              SprintBuild is your engineering back end. Scope the work, set your markup (typical: resell at $4k–$8k), and let us build. Your client gets a working app. You keep the margin. No hiring, no management, no risk.
            </p>
          </div>

          <h3 className="text-2xl font-bold text-center mb-8 mt-12">Partner Benefits</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <Card key={b.title} className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center shrink-0">
                      <b.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{b.title}</h4>
                      <p className="text-muted-foreground">{b.desc}</p>
                    </div>
                  </div>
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
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-lg mb-3 leading-relaxed">
                    "We white-label SprintBuild for our design clients. Reliable delivery, happy clients, healthy margins."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground not-italic">— Agency Partner</cite>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Partner?</h2>
          <p className="text-lg mb-8 text-white/90">Expand your services without expanding your team.</p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
            <Link to="/start">
              Become a Partner →
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
