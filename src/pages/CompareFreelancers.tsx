import { ComparisonPage } from "@/components/ComparisonPage";
import { Timer, UserCheck, Users, Shield, MessageSquare, Bug } from "lucide-react";

const rows = [
  {
    feature: "Time to Launch",
    sprintbuilds: "14 days guaranteed",
    competitor: "Varies — often 1–4 months (or longer)",
    sprintbuildsWins: true,
  },
  {
    feature: "Pricing Model",
    sprintbuilds: "Fixed price ($2k–$2.75k)",
    competitor: "Hourly ($30–$150/hr) or project-based",
    sprintbuildsWins: true,
  },
  {
    feature: "Quality Assurance",
    sprintbuilds: "Built-in code review + QA process",
    competitor: "Self-managed — no built-in QA",
    sprintbuildsWins: true,
  },
  {
    feature: "Team Coverage",
    sprintbuilds: "Full team (PM + engineers + QA)",
    competitor: "Single person (vacation = no progress)",
    sprintbuildsWins: true,
  },
  {
    feature: "Communication",
    sprintbuilds: "Daily updates through dedicated PM",
    competitor: "You manage — async, sporadic",
    sprintbuildsWins: true,
  },
  {
    feature: "Source Code Ownership",
    sprintbuilds: "100% yours",
    competitor: "100% yours (if specified)",
    sprintbuildsWins: false,
  },
  {
    feature: "Post-Launch Support",
    sprintbuilds: "14-day bug fix guarantee",
    competitor: "Depends on individual agreement",
    sprintbuildsWins: true,
  },
  {
    feature: "Bus Factor",
    sprintbuilds: "Low — team redundancy",
    competitor: "High — single point of failure",
    sprintbuildsWins: true,
  },
  {
    feature: "Stack Expertise",
    sprintbuilds: "Full modern stack (React, Supabase, Auth, Payments)",
    competitor: "Varies — freelancer's specific skillset",
    sprintbuildsWins: true,
  },
  {
    feature: "Risk",
    sprintbuilds: "Low — fixed scope, fixed price, guaranteed timeline",
    competitor: "High — timeline slips, quality varies, scope disputes",
    sprintbuildsWins: true,
  },
];

const CompareFreelancers = () => {
  return (
    <ComparisonPage
      competitorName="Freelancers"
      competitorSlug="freelancers"
      competitorIcon={<span>F</span>}
      competitorColor="from-teal-500 to-emerald-600"
      headline="SprintBuilds vs Freelancers: Team Reliability Without the Hiring Headache"
      subheadline="Freelancers offer flexibility, but managing a solo developer means carrying all the risk yourself. Here's why a managed team beats going it alone."
      introParagraph="Hiring a freelancer can work well — if you find the right person, at the right price, with the right availability, who doesn't get sick, take vacation, or vanish mid-project. That's a lot of ifs. SprintBuilds gives you a complete team with built-in project management, QA, and guaranteed delivery. No hiring, no vetting, no management overhead."
      rows={rows}
      whySprintBuilds={{
        title: "Why a Team Beats a Solo Developer",
        items: [
          {
            icon: <Timer className="w-6 h-6 text-white" />,
            title: "Guaranteed 14-Day Delivery",
            description: "Freelancers juggle multiple clients and projects. We dedicate a full team to your build and deliver in 14 days — no excuses, no delays.",
          },
          {
            icon: <Users className="w-6 h-6 text-white" />,
            title: "Built-in Redundancy",
            description: "When a freelancer is sick or on vacation, your project stops. Our team structure means there's always someone available to keep things moving.",
          },
          {
            icon: <Shield className="w-6 h-6 text-white" />,
            title: "Quality You Don't Have to Manage",
            description: "Freelancers expect you to define specs, review code, and test features. We handle QA internally and deliver a polished product you can ship immediately.",
          },
          {
            icon: <UserCheck className="w-6 h-6 text-white" />,
            title: "No Hiring or Vetting",
            description: "Finding a good freelancer takes weeks of interviewing, test projects, and reference checks. We're pre-vetted and ready to start — just fill out the intake form.",
          },
          {
            icon: <MessageSquare className="w-6 h-6 text-white" />,
            title: "Full-Stack Expertise, Not a Single Skillset",
            description: "Freelancers specialize — a React expert might not know Supabase, and a backend dev might not handle deployment. Our team covers the full modern stack end-to-end.",
          },
          {
            icon: <Bug className="w-6 h-6 text-white" />,
            title: "14-Day Bug Fix Guarantee",
            description: "If a freelancer disappears after delivering buggy code, you're stuck. We guarantee fixes for 14 days post-launch, no questions asked.",
          },
        ],
      }}
    />
  );
};

export default CompareFreelancers;
