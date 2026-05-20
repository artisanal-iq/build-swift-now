import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  XCircle,
  Zap,
  Star,
  Shield,
  Clock,
  MessageSquare,
} from "lucide-react";
import { ReactNode } from "react";
import { toast } from "@/components/ui/sonner";

interface ComparisonRow {
  feature: string;
  sprintbuilds: string | ReactNode;
  competitor: string | ReactNode;
  sprintbuildsWins?: boolean;
}

interface ComparisonPageProps {
  competitorName: string;
  competitorSlug: string;
  competitorIcon: ReactNode;
  competitorColor: string;
  headline: string;
  subheadline: string;
  introParagraph: string;
  rows: ComparisonRow[];
  whySprintBuilds: {
    title: string;
    items: { icon: ReactNode; title: string; description: string }[];
  };
}

export const ComparisonPage = ({
  competitorName,
  competitorSlug,
  competitorIcon,
  competitorColor,
  headline,
  subheadline,
  introParagraph,
  rows,
  whySprintBuilds,
}: ComparisonPageProps) => {
  const navigate = useNavigate();

  const handleStartBuild = () => {
    toast("✅ Redirecting to intake form...");
    navigate("/start");
  };

  const getResultIcon = (value: string | ReactNode) => {
    if (value === "✅" || value === "✓") return null;
    return null;
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Breadcrumb */}
      <div className="container mx-auto px-6 pt-6 text-sm text-muted-foreground">
        <Link to="/compare" className="hover:text-foreground transition-colors">Comparisons</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">vs {competitorName}</span>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden py-12 md:py-20">
        <div className="container mx-auto px-6 animate-fade-in">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-2 inline-flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full ${competitorColor} flex items-center justify-center text-white text-xs font-bold`}>
                {competitorIcon}
              </span>
              vs SprintBuilds
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              {headline}
            </h1>
            <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed">
              {subheadline}
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {introParagraph}
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Side-by-Side Comparison</h2>
            <p className="text-lg text-muted-foreground">
              Feature by feature, see how SprintBuilds compares to {competitorName}
            </p>
          </div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b-2">
                  <TableHead className="w-1/3 text-base font-semibold">Feature</TableHead>
                  <TableHead className="w-1/3 text-base font-semibold text-primary">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      SprintBuilds
                    </div>
                  </TableHead>
                  <TableHead className="w-1/3 text-base font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      {competitorIcon}
                      {competitorName}
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row, i) => (
                  <TableRow key={i} className={row.sprintbuildsWins ? "bg-primary/5" : ""}>
                    <TableCell className="font-medium">{row.feature}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {row.sprintbuildsWins && (
                          <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                        )}
                        <span>{row.sprintbuilds}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{row.competitor}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Why SprintBuilds */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Why SprintBuilds
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {whySprintBuilds.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {whySprintBuilds.items.map((item, i) => (
              <Card key={i} className="hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Ship in 14 Days?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            {competitorName === "Agencies"
              ? "No retainer. No scope creep. No 6-month wait. Just fast, quality development."
              : competitorName === "Freelancers"
              ? "Skip the hiring hassle. Get a dedicated team with guaranteed delivery."
              : competitorName === "No-Code Platforms"
              ? "Get custom code you fully own, with no monthly platform fees."
              : "Skip the marketplace noise. Get a vetted team with a single point of contact."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
              <Link to="/start">
                Start My Build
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
                Book a Free Call
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};
