import { ComparisonPage } from "@/components/ComparisonPage";
import { Globe, Users, Shield, Timer, Search, Star } from "lucide-react";

const rows = [
  {
    feature: "Time to Launch",
    sprintbuilds: "14 days guaranteed",
    competitor: "4–12+ weeks (hiring + ramp-up + delivery)",
    sprintbuildsWins: true,
  },
  {
    feature: "Vetting & Quality Control",
    sprintbuilds: "Pre-vetted team — curated talent",
    competitor: "You vet — 50+ proposals to sort, fake reviews",
    sprintbuildsWins: true,
  },
  {
    feature: "Project Management",
    sprintbuilds: "Included — dedicated PM handles everything",
    competitor: "You are the PM — writing tickets, chasing updates",
    sprintbuildsWins: true,
  },
  {
    feature: "Pricing Model",
    sprintbuilds: "Fixed price — know the cost upfront",
    competitor: "Hourly — $20–$200/hr, final cost unpredictable",
    sprintbuildsWins: true,
  },
  {
    feature: "Communication",
    sprintbuilds: "Daily updates, single point of contact",
    competitor: "You coordinate across time zones, platforms, languages",
    sprintbuildsWins: true,
  },
  {
    feature: "Quality Assurance",
    sprintbuilds: "Built-in QA and code review",
    competitor: "You test everything yourself — or hire QA too",
    sprintbuildsWins: true,
  },
  {
    feature: "Scope Management",
    sprintbuilds: "Fixed scope, fixed price — no surprises",
    competitor: "Scope creep is common — milestone disputes, extra charges",
    sprintbuildsWins: true,
  },
  {
    feature: "Post-Launch Support",
    sprintbuilds: "14-day bug fix guarantee",
    competitor: "Depends on freelancer — often ends after payment",
    sprintbuildsWins: true,
  },
  {
    feature: "Stack Cohesion",
    sprintbuilds: "Full-stack consistency — one team, one vision",
    competitor: "Multiple freelancers = integration headaches",
    sprintbuildsWins: true,
  },
  {
    feature: "Risk",
    sprintbuilds: "Low — fixed price, guaranteed delivery, experienced team",
    competitor: "High — ghosting, low quality, scope disputes, missed deadlines",
    sprintbuildsWins: true,
  },
];

const CompareUpwork = () => {
  return (
    <ComparisonPage
      competitorName="Upwork / Marketplaces"
      competitorSlug="upwork"
      competitorIcon={<span>U</span>}
      competitorColor="from-orange-500 to-red-600"
      headline="SprintBuilds vs Upwork: Managed Excellence vs. Managed Chaos"
      subheadline="Upwork gives you access to millions of freelancers — but someone still has to manage them. Here's why an integrated team beats the marketplace lottery."
      introParagraph="Upwork and similar freelance marketplaces offer unmatched access to global talent. The catch? You become the project manager, QA tester, and hiring department all at once. Sorting through proposals, managing time zones, resolving disputes, and praying the final deliverable matches the spec — it's a full-time job. SprintBuilds eliminates all of that: one intake form, one team, one deadline, one price."
      rows={rows}
      whySprintBuilds={{
        title: "Why Managed Delivery Beats Marketplace Roulette",
        items: [
          {
            icon: <Search className="w-6 h-6 text-white" />,
            title: "No Vetting. No Risk.",
            description: "Upwork requires you to review proposals, check reviews, run test projects, and still hope for the best. We're pre-vetted — you skip straight to building.",
          },
          {
            icon: <Users className="w-6 h-6 text-white" />,
            title: "Full Team, Not a Single Person",
            description: "On Upwork, you hire one person and hope they have all the skills you need. If they don't, you hire another. We provide a full team: PM, engineers, QA — all working together.",
          },
          {
            icon: <Timer className="w-6 h-6 text-white" />,
            title: "14 Days, Guaranteed",
            description: "Upwork projects slip because freelancers juggle clients, scope changes, and miscommunication. We ship in 14 days with a fixed scope and fixed price — period.",
          },
          {
            icon: <Shield className="w-6 h-6 text-white" />,
            title: "You Don't Become a Project Manager",
            description: "The hidden cost of Upwork is your time. Writing specs, reviewing code, chasing updates, resolving disputes. We handle all of that so you can focus on your business.",
          },
          {
            icon: <Star className="w-6 h-6 text-white" />,
            title: "Consistent Quality, Every Time",
            description: "Upwork quality varies wildly — a 5-star dev on one project might deliver garbage on the next. Our team has a consistent process, code standards, and QA pipeline.",
          },
          {
            icon: <Globe className="w-6 h-6 text-white" />,
            title: "No Integration Nightmares",
            description: "Hire two freelancers on Upwork — a frontend dev and a backend dev — and suddenly they're pointing fingers at each other. One team, one codebase, no blame game.",
          },
        ],
      }}
    />
  );
};

export default CompareUpwork;
