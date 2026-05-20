import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, MessageSquare, Zap, Shield, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/sonner";

const plans = [
  {
    name: "SprintBuild",
    price: "$2,000",
    period: "flat",
    description: "One production-ready app delivered in 14 days",
    popular: true,
    features: [
      "Full-stack React + TypeScript + Node.js + PostgreSQL",
      "Automated tests (unit + integration)",
      "CI/CD pipeline (push to deploy)",
      "Deployed to your cloud (AWS, Vercel, Railway, etc.)",
      "Full source code ownership — no lock-in",
      "Full documentation and handoff guide",
      "30 days of post-launch support",
      "30-minute scope clarity call"
    ],
    cta: "Start Your Sprint Build",
    ctaVariant: "default" as const
  },
  {
    name: "SprintBuild+",
    price: "$4k–$6k",
    period: "flat",
    description: "Larger scopes delivered in 4 weeks",
    popular: false,
    features: [
      "Everything in SprintBuild",
      "4-week delivery timeline",
      "Larger feature scope",
      "Multiple user roles & permissions",
      "Extended documentation",
      "Priority support during build",
      "Post-launch monitoring setup"
    ],
    cta: "Ask About SprintBuild+",
    ctaVariant: "outline" as const
  },
  {
    name: "SprintPack",
    price: "$8,500",
    period: "5 builds",
    description: "5 SprintBuild credits at a bulk discount",
    popular: false,
    features: [
      "5 SprintBuild credits to use on your schedule",
      "Dedicated project manager",
      "Priority scheduling",
      "Bulk discount vs. individual sprints",
      "Ideal for agencies & growing teams",
      "Consistent branding across builds",
      "Volume pricing for 10+ packs available"
    ],
    cta: "Ask About SprintPack",
    ctaVariant: "outline" as const
  }
];

const Pricing = () => {
  const navigate = useNavigate();

  const handlePlanSelect = (plan: string) => {
    sessionStorage.setItem('selectedPlan', plan);
    toast('✅ Plan selected. Redirecting to intake form...');
    navigate('/start');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Flat pricing — no hourly rates, no hidden fees
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Flat $2,000. No Surprises.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              One SprintBuild = One production-ready app delivered in 14 days.
              For larger scopes, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative flex flex-col ${plan.popular ? 'border-primary shadow-elegant' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-primary whitespace-nowrap">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold text-foreground mt-4">
                    {plan.price}
                    <span className="text-lg font-normal text-muted-foreground">/{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.popular ? 'bg-gradient-primary shadow-elegant' : ''}`}
                    variant={plan.ctaVariant}
                    onClick={() => handlePlanSelect(plan.name)}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">
              Still Have Questions About Pricing?
            </h2>
            <div className="grid gap-6 text-left">
              <div className="p-6 rounded-lg bg-background border">
                <h3 className="font-semibold text-foreground mb-2">Is $2,000 really the total price?</h3>
                <p className="text-muted-foreground">
                  Yes. $2,000 is the flat fee for a two-week SprintBuild. This covers everything: engineering, 
                  QA, deployment, and documentation. There are no hidden fees, no hourly rates, no "management 
                  charges." If the scope fits a single sprint, the price is $2,000.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-background border">
                <h3 className="font-semibold text-foreground mb-2">What quality can I expect for $2,000?</h3>
                <p className="text-muted-foreground">
                  Production quality. Every SprintBuild ships with automated tests (unit + integration), CI/CD 
                  pipeline, documentation, and deployment to your cloud. We use AI-augmented engineering to 
                  build fast without cutting corners. You're paying for efficiency, not discount quality.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-background border">
                <h3 className="font-semibold text-foreground mb-2">What if my project is larger than one sprint?</h3>
                <p className="text-muted-foreground">
                  We'll tell you upfront. A SprintBuild is designed for focused, well-scoped projects (an MVP, 
                  a specific feature, an internal tool). If your project is larger, we recommend SprintBuild+ 
                  (4 weeks, $4k–$6k) or splitting it into multiple sprints.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Not Sure Which Plan Fits?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Book a free scope call. We'll review your project and recommend the right approach — no commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
              <Link to="/call">
                <MessageSquare className="mr-2 w-5 h-5" />
                Book a Free Scope Call
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 bg-transparent border-white/20 text-white hover:bg-white/10"
            >
              <Link to="/start">
                Start Your Sprint Build
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
