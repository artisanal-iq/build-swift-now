import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, MessageSquare, FileText, Code, ShieldCheck, Rocket } from "lucide-react";

const steps = [
  {
    day: "Day 1",
    title: "Submit Your Idea",
    details: [
      "Fill out our structured intake form (5 minutes)",
      "Tell us about your users, workflow, and success criteria",
      "Share any designs, wireframes, or examples you have"
    ]
  },
  {
    day: "Day 2-3",
    title: "Scope Lock",
    details: [
      "30-minute clarity call with our team",
      "We define the exact feature set, tech stack, and deliverables",
      "You approve the scope in writing"
    ]
  },
  {
    day: "Day 4-12",
    title: "Build Sprint",
    details: [
      "Our AI-augmented engineering team builds your app",
      "You get daily build log updates (what shipped today)",
      "Mid-sprint check-in to review progress",
      "Automated tests run on every change"
    ]
  },
  {
    day: "Day 13",
    title: "QA & Polish",
    details: [
      "Full regression test suite",
      "Performance audit",
      "Documentation written"
    ]
  },
  {
    day: "Day 14",
    title: "Delivery",
    details: [
      "Code pushed to your repository",
      "App deployed to your cloud account",
      "Handoff call + walkthrough",
      "30 days of post-launch support included"
    ]
  }
];

const deliveryItems = [
  "Full source code (private repo, your account)",
  "CI/CD pipeline (push to deploy)",
  "Automated test suite (unit + integration)",
  "API documentation",
  "Deployment guide",
  "Architecture overview",
  "Admin credentials and setup guide"
];

const HowItWorks = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              From Idea to Production in 14 Days
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Here's exactly what happens when you start a SprintBuild.
              No black boxes, no surprise delays, no hidden costs.
            </p>
            <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
              <Link to="/start">
                Start Your Sprint Build
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px"></div>

              <div className="space-y-12">
                {steps.map((step, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <div key={index} className={`relative flex flex-col md:flex-row items-start gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                      <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 mt-6 z-10"></div>
                      <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                        <span className="text-sm font-semibold text-primary mb-2 block">{step.day}</span>
                        <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                        <ul className={`space-y-2 ${isLeft ? 'md:text-right' : ''}`}>
                          {step.details.map((detail, i) => (
                            <li key={i} className={`flex items-start gap-2 text-muted-foreground ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                              <CheckCircle className="w-4 h-4 text-primary mt-1 shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get at Delivery */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What You Get at Delivery
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every SprintBuild ships with everything you need to own, run, and grow your application.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-4">
              {deliveryItems.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-muted/30">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-gradient-primary shadow-elegant text-lg px-8 py-4">
              <Link to="/start">
                Start Your Sprint Build
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <div className="mt-4">
              <Button asChild variant="link" size="lg">
                <Link to="/pricing">
                  See pricing
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
