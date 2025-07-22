🛠️ Product Requirements Document (PRD)
Project: SprintBuilds Web Platform
Version: v1.0
Date: July 22, 2025
Owner: Jay Jordan

🧭 Overview
SprintBuilds is a rapid-execution app studio that takes early-stage startup ideas from intake to fully built MVP in 14 days for a flat fee. The goal of this web platform is to convert qualified leads into clients, manage the intake and sprint kickoff process, and provide a streamlined client dashboard experience.

The MVP will be hosted on Vercel with a Supabase backend and designed to launch lean but with scalable backend infrastructure. The blog and email capture will be built but hidden until post-launch.

🎯 Goals
Convert site visitors into qualified leads or paid SprintBuild clients

Streamline the intake → PRD → sprint process

Provide clients with a transparent, lightweight dashboard

Prepare infrastructure for post-launch growth (blog, email capture, content ops)

🧱 Core Features & Requirements
1. Marketing Site (Public)
Feature	Description
Hero Section	Clear statement of value + CTA buttons
CTAs	Start My Build and Book a Call
Pricing Display	Static or CMS-driven section showing tiers
Client Logos / Trust	Optional slider for credibility
FAQs Section	Dynamic via Supabase CMS

2. Start My Build – Intake Flow
Step	Description
Form	Multi-step form (built in React) with branching logic for:
• Idea summary
• Target user
• Timeline
• Budget
• Key features
• Integrations
Data Storage	Submissions sent to Supabase and synced to Google Sheets (for backlog tracking)
Next Step	Confirmation screen → email with payment instructions for 50% deposit
Post-Payment	Triggers AI Agent onboarding chat for PRD generation
Admin View	Team can monitor backlog via Supabase or Google Sheets

3. Book a Call – Qualified Lead Flow
Step	Description
Prequal Form	Form gated questions:
• Idea summary
• Timeline
• Budget
• Why not use AI intake?
If Qualified	Show calendar (Calendly or Cal.com) for scheduling
If Not Qualified	Redirect to Start My Build intake with message
Admin Note	Option to auto-send pre-call doc or qualification checklist

4. Client Dashboard (Post-Day 0 Access)
Module	Description
Auth/Login	Supabase Auth, magic link or OAuth2
Dashboard Home	Sprint status + countdown clock
PRD Viewer	Markdown-rendered read-only view of scoped PRD
Sprint Status	Milestone tracker (Day 0–14) with status labels
File Uploads	Two-way uploads (client and admin) via Supabase Storage
Messages	Async threaded messages; admin + client visible
Countdown Clock	Real-time, pauses for client delays with reason noted

5. Payments
Item	Description
Milestones	50% deposit upfront → 25% on Day 7 → 25% on Day 14
Processor	Stripe or LemonSqueezy
Status Flags	Payment events update sprint status automatically

6. Blog System (Hidden at Launch)
Module	Description
Supabase Table	blog_posts: title, slug, markdown, tags, published flag
Frontend Pages	/blog index and [slug] for post rendering
Markdown Render	Styled with Tailwind
Visibility	Posts hidden until published = true

7. CMS / Content Ops
Feature	Description
Content Table	Dynamic content blocks in Supabase (page_content)
Editable Fields	Hero headline, subhead, pricing, FAQs
Future	Can be connected to a simple internal editor if needed

⚙️ Tech Stack
Layer	Tech
Frontend	Next.js, Tailwind, deployed via Vercel
Backend	Supabase (Auth, DB, Storage)
Automation	Webhooks + Zapier for Sheets sync
Calendar	Cal.com or Calendly
Payments	Stripe or LemonSqueezy
CMS	Supabase (custom table structure)

⏱️ Timeline Milestones
Week	Deliverable
1	Site UI, intake form, Supabase schema setup
2	Sprint clock logic, dashboard, auth, file uploads
3	Blog scaffolding, CMS blocks, final polish
4	Final testing, deploy to production, go live

🔒 Out of Scope for v1
Email capture / newsletter

Public blog visibility

Onboarding tours or chat support

Multi-user dashboards (per company/team)

Analytics dashboard for admin

