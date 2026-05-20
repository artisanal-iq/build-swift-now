import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, DollarSign, ShieldCheck, Search, Cog, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const faqCategories = [
  {
    id: "pricing",
    label: "Pricing & Timeline",
    icon: DollarSign,
    items: [
      {
        q: "Is $2,000 really the total price?",
        a: "Yes. $2,000 is the flat fee for a two-week SprintBuild. This covers everything: engineering, QA, deployment, and documentation. There are no hidden fees, no hourly rates, no 'management charges.' If the scope fits a single sprint, the price is $2,000."
      },
      {
        q: "What if my project is larger than one sprint?",
        a: "We'll tell you upfront. A SprintBuild is designed for focused, well-scoped projects (an MVP, a specific feature, an internal tool). If your project is larger, we recommend SprintBuild+ (4 weeks, $4k–$6k) or splitting it into multiple sprints."
      },
      {
        q: "What if I need changes after delivery?",
        a: "We offer maintenance retainers starting at $500/month for bug fixes, minor updates, and hosting support. Major new features can be scoped as new SprintBuild sprints."
      }
    ]
  },
  {
    id: "quality",
    label: "Quality & Process",
    icon: ShieldCheck,
    items: [
      {
        q: "What quality can I expect for $2,000?",
        a: "Production quality. Every SprintBuild ships with automated tests (unit + integration), CI/CD pipeline, documentation, and deployment to your cloud. We use AI-augmented engineering to build fast without cutting corners. You're paying for efficiency, not discount quality."
      },
      {
        q: "What tech stack do you use?",
        a: "React + TypeScript (frontend), Node.js/Express (API), PostgreSQL (database), Docker (containerization), and your choice of cloud provider (AWS, Vercel, Railway, Render, etc.). Modern, maintainable, scalable. Full code delivered."
      },
      {
        q: "How do you guarantee delivery in 14 days?",
        a: "We've productized the delivery process. Fixed scope means no feature creep. AI-augmented engineering means we build faster than traditional teams. Automated testing means QA doesn't become a bottleneck. If we're late, you don't pay — but we've never missed a deadline."
      },
      {
        q: "Do I own the code?",
        a: "100%. Full IP ownership. No platform lock-in. You can deploy it anywhere, hire any developer to maintain it, or sell the code. It's yours."
      }
    ]
  },
  {
    id: "scoping",
    label: "Scoping & Fit",
    icon: Search,
    items: [
      {
        q: "What kind of projects fit a SprintBuild?",
        a: "Web apps, APIs, internal tools, customer portals, dashboards, and workflow automation. We specialize in CRUD applications, authentication systems, payment flows, and data management. Not a fit: complex AI/ML models, native mobile apps, or hardware-integrated systems."
      },
      {
        q: "How do you scope the project?",
        a: "You fill out a 5-minute intake form. We review it and schedule a 30-minute clarity call. On that call, we define exactly what we'll build, what's out of scope, and confirm the $2,000 price. Everything is documented and agreed before we start building."
      },
      {
        q: "What if I don't know exactly what I need?",
        a: "That's normal. The intake form is designed to help you think through your idea. If you're still unsure, our 30-minute scope call will get you clarity. Many founders find that the scoping process alone is valuable — it forces you to define what success looks like."
      }
    ]
  },
  {
    id: "post-delivery",
    label: "Post-Delivery",
    icon: Cog,
    items: [
      {
        q: "What happens after the 14 days?",
        a: "You get production-ready code deployed to your cloud, with full documentation and a handoff walkthrough. You also get 30 days of post-launch support for any questions or minor issues. After that, you can continue with a maintenance retainer or scope new features as additional sprints."
      },
      {
        q: "Can I continue working with you after delivery?",
        a: "Absolutely. Many clients start with a SprintBuild MVP and continue with additional sprints for new features. We also offer maintenance retainers for ongoing support."
      },
      {
        q: "What if something breaks after delivery?",
        a: "We provide 30 days of post-launch support free. For ongoing maintenance, our $500/month retainer covers bug fixes, security updates, and hosting support."
      }
    ]
  }
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container mx-auto px-6 text-center animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <HelpCircle className="w-4 h-4 mr-2" />
              Frequently Asked Questions
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Questions, Answered
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about SprintBuild — from pricing and process 
              to delivery and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.id}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">{category.label}</h2>
                  </div>
                  <Accordion type="single" collapsible className="space-y-3">
                    {category.items.map((item, i) => (
                      <AccordionItem 
                        key={i} 
                        value={`${category.id}-${i}`} 
                        className="border border-border rounded-lg px-6"
                      >
                        <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Book a free scope call and we'll answer every question you have — 
            no commitment required.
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

export default FAQ;
