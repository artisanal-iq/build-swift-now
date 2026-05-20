import { ComparisonPage } from "@/components/ComparisonPage";
import { Building2, Timer, DollarSign, Users, Code, Shield } from "lucide-react";

const rows = [
  {
    feature: "Time to Launch",
    sprintbuilds: "14 days guaranteed",
    competitor: "3–6 months (often longer)",
    sprintbuildsWins: true,
  },
  {
    feature: "Pricing Model",
    sprintbuilds: "Flat fee ($2k–$2.75k)",
    competitor: "Hourly ($15k–$100k+) or retainer",
    sprintbuildsWins: true,
  },
  {
    feature: "Scope Management",
    sprintbuilds: "Fixed scope, fixed price",
    competitor: "Change orders, scope creep",
    sprintbuildsWins: true,
  },
  {
    feature: "Dedicated Team",
    sprintbuilds: "Yes — PM + engineers",
    competitor: "Yes — account manager + team",
    sprintbuildsWins: false,
  },
  {
    feature: "Source Code Ownership",
    sprintbuilds: "100% yours",
    competitor: "100% yours",
    sprintbuildsWins: false,
  },
  {
    feature: "Post-Launch Support",
    sprintbuilds: "14-day bug fix guarantee",
    competitor: "Often extra cost / retainer",
    sprintbuildsWins: true,
  },
  {
    feature: "Discovery Phase",
    sprintbuilds: "Included (48h PRD)",
    competitor: "Separate phase (2–4 weeks)",
    sprintbuildsWins: true,
  },
  {
    feature: "Best For",
    sprintbuilds: "MVPs, internal tools, AI apps",
    competitor: "Enterprise, large-scale platforms",
    sprintbuildsWins: true,
  },
  {
    feature: "Minimum Engagement",
    sprintbuilds: "$2,000 flat",
    competitor: "$15,000–$50,000 minimum",
    sprintbuildsWins: true,
  },
  {
    feature: "Risk",
    sprintbuilds: "Low — fixed price and scope",
    competitor: "Medium — hourly billing can balloon",
    sprintbuildsWins: true,
  },
];

const CompareAgencies = () => {
  return (
    <ComparisonPage
      competitorName="Agencies"
      competitorSlug="agencies"
      competitorIcon={<span>A</span>}
      competitorColor="from-blue-500 to-indigo-600"
      headline="SprintBuilds vs Traditional Agencies: Speed Without the Bloat"
      subheadline="Full-service agencies deliver quality but at 10x the cost and 5x the timeline. Here's why SprintBuilds is often the smarter choice for early-stage products."
      introParagraph="Traditional agencies bring polished processes, senior talent, and enterprise-grade delivery — but they also bring overhead, slow timelines, and premium pricing. For startups building MVPs, internal tools, or AI prototypes, paying agency rates often means burning cash on process instead of product. SprintBuilds strips away the overhead and focuses on what matters: shipping working software fast."
      rows={rows}
      whySprintBuilds={{
        title: "Why SprintBuilds Wins for Early-Stage Products",
        items: [
          {
            icon: <Timer className="w-6 h-6 text-white" />,
            title: "14-Day Delivery vs 3–6 Months",
            description: "Agencies spend weeks on discovery and design. We compress the entire process into 14 days by using battle-tested templates, modern tooling, and focused execution.",
          },
          {
            icon: <DollarSign className="w-6 h-6 text-white" />,
            title: "Flat Fee, No Surprises",
            description: "Agencies charge by the hour or month. We charge a flat rate — $2k to $2.75k — so you know exactly what you're paying before we start. No change orders, no billing surprises.",
          },
          {
            icon: <Building2 className="w-6 h-6 text-white" />,
            title: "Agency-Grade Quality, Startup Speed",
            description: "We use the same modern tech stack (React, Supabase, Tailwind) and engineering best practices as top agencies, but without the 3-week sprint ceremonies and Jira overhead.",
          },
          {
            icon: <Users className="w-6 h-6 text-white" />,
            title: "Single Point of Contact",
            description: "Unlike agencies where you talk to an account manager who talks to a project manager who talks to developers, you work directly with the team building your product.",
          },
          {
            icon: <Code className="w-6 h-6 text-white" />,
            title: "Source Code Delivered",
            description: "When the build is done, you get full source code ownership — the same as any agency. No platform lock-in, no recurring fees for what we've built.",
          },
          {
            icon: <Shield className="w-6 h-6 text-white" />,
            title: "14-Day Bug Fix Guarantee",
            description: "If something breaks after launch, we fix it free for two weeks. Agencies often charge for post-launch support as a separate retainer.",
          },
        ],
      }}
    />
  );
};

export default CompareAgencies;
