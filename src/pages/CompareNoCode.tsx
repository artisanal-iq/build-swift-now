import { ComparisonPage } from "@/components/ComparisonPage";
import { Workflow, Code, Unlock, Database, Zap, Shield } from "lucide-react";

const rows = [
  {
    feature: "Custom Logic & Complexity",
    sprintbuilds: "Unlimited — full code, no constraints",
    competitor: "Limited by platform abstractions",
    sprintbuildsWins: true,
  },
  {
    feature: "Source Code Ownership",
    sprintbuilds: "100% yours — full repo delivered",
    competitor: "Locked into platform — limited export",
    sprintbuildsWins: true,
  },
  {
    feature: "Platform Lock-In Risk",
    sprintbuilds: "None — standard tech stack",
    competitor: "High — dependent on vendor",
    sprintbuildsWins: true,
  },
  {
    feature: "Time to Launch",
    sprintbuilds: "14 days (includes everything: auth, payments, DB)",
    competitor: "Days to weeks (for the UI — backend takes longer)",
    sprintbuildsWins: false,
  },
  {
    feature: "Cost",
    sprintbuilds: "$2k–$2.75k flat fee",
    competitor: "Free to start, $200–$2k+/mo as you scale",
    sprintbuildsWins: true,
  },
  {
    feature: "Scalability",
    sprintbuilds: "Production-grade — handles thousands of users",
    competitor: "Limited — some platforms cap at 10k rows or 1M API calls",
    sprintbuildsWins: true,
  },
  {
    feature: "Integrations",
    sprintbuilds: "Any API, any service — full code access",
    competitor: "Pre-built connectors only — custom = expensive",
    sprintbuildsWins: true,
  },
  {
    feature: "Security & Compliance",
    sprintbuilds: "Full control — Supabase + Vercel (SOC 2, HIPAA options)",
    competitor: "Platform-dependent — shared infra, limited controls",
    sprintbuildsWins: true,
  },
  {
    feature: "Learning Curve",
    sprintbuilds: "None for you — we build, you launch",
    competitor: "Low to medium — you learn the platform",
    sprintbuildsWins: false,
  },
  {
    feature: "Ability to Hire Later",
    sprintbuilds: "Easy — standard React + Node.js codebase",
    competitor: "Hard — niche platform skills, hard to find devs",
    sprintbuildsWins: true,
  },
];

const CompareNoCode = () => {
  return (
    <ComparisonPage
      competitorName="No-Code Platforms"
      competitorSlug="no-code"
      competitorIcon={<span>NC</span>}
      competitorColor="from-purple-500 to-pink-600"
      headline="SprintBuilds vs No-Code: Custom Power Without the Platform Prison"
      subheadline="No-code is great for simple prototypes, but when you need real features, real scale, and real ownership, custom code wins every time."
      introParagraph="No-code platforms (Bubble, Webflow, Retool, FlutterFlow) make it easy to spin up a UI fast. But as your product grows, so do the limitations — data caps, locked-in pricing, and features you simply can't build without custom code. SprintBuilds gives you a full custom-coded application with modern architecture, complete ownership, and zero platform dependency — delivered in the same timeframe as a no-code build."
      rows={rows}
      whySprintBuilds={{
        title: "Why Custom Code Beats No-Code for Real Products",
        items: [
          {
            icon: <Unlock className="w-6 h-6 text-white" />,
            title: "100% Ownership, Zero Lock-In",
            description: "No-code platforms own your infrastructure. We deliver a full Git repository with standard React, Supabase, and Node.js — you can take it anywhere, hire any dev, or self-host.",
          },
          {
            icon: <Code className="w-6 h-6 text-white" />,
            title: "No Feature Ceilings",
            description: "Hit a no-code limitation? You're stuck or paying for an expensive workaround. With custom code, any feature is possible — AI integrations, complex APIs, real-time data, custom auth flows.",
          },
          {
            icon: <Database className="w-6 h-6 text-white" />,
            title: "Real Database, Real Scale",
            description: "No-code platforms often limit rows, API calls, or users unless you pay premium. We build on Supabase (Postgres) — the same database powering billion-dollar companies.",
          },
          {
            icon: <Zap className="w-6 h-6 text-white" />,
            title: "Fast Like No-Code, More Powerful",
            description: "We ship in 14 days — comparable to no-code build times — but with production-grade architecture: auth, payments, CI/CD, hosting, and a fully typed codebase.",
          },
          {
            icon: <Shield className="w-6 h-6 text-white" />,
            title: "Hire Any Developer Later",
            description: "No-code skills are niche. React developers are everywhere. When you need to scale your team, finding devs for a standard tech stack is infinitely easier and cheaper.",
          },
          {
            icon: <Workflow className="w-6 h-6 text-white" />,
            title: "We Handle the Hard Parts",
            description: "No-code means you figure out auth, databases, and deployment yourself. We build the entire thing — auth, payments, storage, deployment, domain — so you just launch.",
          },
        ],
      }}
    />
  );
};

export default CompareNoCode;
