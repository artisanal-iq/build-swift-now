import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle, Star, Zap, Code, Users } from "lucide-react"
import { SEO } from "@/components/SEO"
import { buildOrganizationSchema, buildServiceSchema } from "@/lib/seo"

const pains = [
  "I can't find a technical co-founder",
  "Agencies want $15k+ and 3 months",
  "I don't want to learn to code",
  "I need something to show investors now",
]

export default function UseCaseFounders() {
  return (
    <>
      <SEO
        title="Build an MVP Without a Technical Co-Founder | SprintBuild"
        description="Founders: get a production-ready MVP in 2 weeks for $2,000. Demo to investors, onboard users, iterate. No coding, no co-founder needed."
        canonical="https://sprintbuild.io/use-cases/founders"
        schema={[buildOrganizationSchema(), buildServiceSchema("Founders")]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                For Founders
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                You Have the Vision. We Build the MVP.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Get a production-ready, investor-demoable app in 2 weeks. No co-founder needed.
              </p>
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                <Link to="/start">
                  Build Your MVP With $2k →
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
              You've validated the idea. You've talked to customers. You have a clear vision. The only thing standing between you and your seed round is a working product.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              SprintBuild is built for founders. Describe your MVP, and in 14 days you'll have a tested, deployable app you can demo to investors, onboard early users, and iterate on.
            </p>
            <div className="bg-gradient-primary text-white rounded-2xl p-8 text-center mb-8">
              <p className="text-2xl font-bold">$2,000. 14 days. You own the code.</p>
            </div>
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
                    "I was stuck for 6 months trying to find a CTO. SprintBuild shipped my MVP in 2 weeks. Closed my pre-seed round two weeks later."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground not-italic">— SaaS Founder</cite>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your MVP?</h2>
          <p className="text-lg mb-8 text-white/90">$2,000 flat. 2 weeks. You own everything.</p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
            <Link to="/start">
              Build Your MVP With $2k →
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
