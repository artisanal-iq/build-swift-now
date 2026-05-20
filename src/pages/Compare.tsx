import SEO from "@/components/SEO";
import { breadcrumbListSchema } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  UserCheck,
  Workflow,
  Globe,
  Scale,
  Zap,
  CheckCircle,
} from "lucide-react";
import { toast } from "@/components/ui/sonner";

const comparisons = [
  {
    target: "agencies",
    label: "Traditional Agencies",
    icon: Building2,
    description: "Full-service agencies charge $15k–$100k+ and take 3–6 months to deliver. See how SprintBuilds delivers the same quality in 14 days at a fraction of the cost.",
    color: "from-blue-500 to-indigo-600",
    gradient: "bg-gradient-to-br",
  },
  {
    target: "freelancers",
    label: "Freelancers",
    icon: UserCheck,
    description: "Hiring a freelancer means managing timelines, quality, and scope alone. Compare our team-based approach with the risks of going solo.",
    color: "from-teal-500 to-emerald-600",
    gradient: "bg-gradient-to-br",
  },
  {
    target: "no-code",
    label: "No-Code Platforms",
    icon: Workflow,
    description: "No-code is great for simple apps, but what about custom logic, integrations, and scaling? See when custom code wins.",
    color: "from-purple-500 to-pink-600",
    gradient: "bg-gradient-to-br",
  },
  {
    target: "upwork",
    label: "Upwork / Marketplaces",
    icon: Globe,
    description: "Upwork gives you access to global talent, but vetting, managing, and coordinating freelancers is a full-time job. See the managed alternative.",
    color: "from-orange-500 to-red-600",
    gradient: "bg-gradient-to-br",
  },
];

const CompareIndex = () => {
  const navigate = useNavigate();

  const handleStartBuild = () => {
    toast("✅ Redirecting to intake form...");
    navigate("/start");
  };

  return (
    <>
      <SEO
        title="SprintBuild vs Agencies, Freelancers & No-Code — Honest Comparison"
        description="See how SprintBuild stacks up against traditional agencies, freelancers, Upwork, and no-code platforms. Fixed price, 2-week delivery, full code ownership."
        canonical="/compare"
        schema={[
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Compare", path: "/compare" },
          ]),
        ]}
      />
      <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <Scale className="w-4 h-4 mr-2" />
              Honest Comparisons
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              How Does SprintBuilds<br />Stack Up?
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              We believe in transparency. Here's how we compare against every viable
              alternative for getting your MVP or internal tool built.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
                <Link to="/start">
                  Start My Build
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
                <Link to="/call">
                  Book a Call
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Cards */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {comparisons.map((comp) => {
              const Icon = comp.icon;
              return (
                <Link key={comp.target} to={`/compare/${comp.target}`} className="group">
                  <Card className="h-full hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-2">
                        <div className={`w-14 h-14 ${comp.gradient} ${comp.color} rounded-xl flex items-center justify-center`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                            vs {comp.label}
                          </CardTitle>
                          <CardDescription className="text-sm">See the full breakdown</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{comp.description}</p>
                      <div className="mt-4 flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                        Compare <ArrowRight className="ml-1 w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build the Better Way?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Stop comparing and start building. Your MVP could be live in 14 days.
          </p>
          <div className="flex items-center justify-center gap-4 text-white/80 mb-8">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              <span>14-Day Delivery</span>
            </div>
            <div className="w-1 h-1 bg-white/60 rounded-full"></div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Flat Rate Pricing</span>
            </div>
            <div className="w-1 h-1 bg-white/60 rounded-full"></div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Source Code Included</span>
            </div>
          </div>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
            <Link to="/start">
              Start My Build
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      <SiteFooter />
      </div>
    </>
  );
};

export default CompareIndex;
