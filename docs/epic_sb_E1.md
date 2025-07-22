**SprintBuilds Development Backlog**

---

### Epic SB-E1: Public Marketing Site

**Description:** Build the high-conversion marketing website that includes key CTAs, value props, and dynamic content.
**Success Criteria:** Site loads in <1s, renders correctly on mobile and desktop, >5% conversion on CTA clicks.
**Estimated Effort:** Medium
**Dependencies:** Design assets, CMS table structure

#### Story SB-E1-S1: Build Hero & CTA Blocks

**Acceptance Criteria:**

* Hero section includes headline, subheadline, and 2 CTA buttons
* Responsive on mobile
* Buttons trigger correct paths (`/start` and `/call`)
  **Effort:** 3 pts

> Task SB-E1-S1-T1: Build React component for hero section
> Task SB-E1-S1-T2: Wire CTA buttons to routes
> Task SB-E1-S1-T3: Ensure responsive Tailwind styling

#### Story SB-E1-S2: Integrate Supabase CMS for Dynamic Content

**Acceptance Criteria:**

* Content pulled dynamically for hero, pricing, FAQ
* Fallback defaults load if CMS is offline
  **Effort:** 5 pts

> Task SB-E1-S2-T1: Create `page_content` table in Supabase
> Task SB-E1-S2-T2: Fetch content via Supabase client SDK
> Task SB-E1-S2-T3: Create admin-friendly key-value schema

---

### Epic SB-E2: Intake & Qualification Flow

**Description:** Build lead intake form and qualified call scheduler.
**Success Criteria:** Form data successfully stored, leads routed to correct next step, <10% drop-off rate.
**Estimated Effort:** High
**Dependencies:** Google Sheet integration, Cal.com account, webhook config

#### Story SB-E2-S1: Build Start My Build Intake Form

**Acceptance Criteria:**

* All required questions with branching logic
* Data saved to Supabase and synced to Google Sheets
  **Effort:** 8 pts

> Task SB-E2-S1-T1: Build multi-step React form with logic
> Task SB-E2-S1-T2: Create Supabase `intake_forms` table
> Task SB-E2-S1-T3: Connect Zapier webhook for Sheets sync
> Task SB-E2-S1-T4: Send confirmation email post-submit

#### Story SB-E2-S2: Build Pre-Call Qualification Flow

**Acceptance Criteria:**

* Prequal form loads before calendar
* If unqualified, redirect to intake
  **Effort:** 5 pts

> Task SB-E2-S2-T1: Build form and logic flow
> Task SB-E2-S2-T2: Add Cal.com widget display conditionally
> Task SB-E2-S2-T3: Track form submissions in Supabase

---

### Epic SB-E3: Client Dashboard

**Description:** Provide secure access to PRD, sprint tracker, file uploads, and comms for each client.
**Success Criteria:** Clients can log in post-Day 0 and track progress without errors.
**Estimated Effort:** Very High
**Dependencies:** Auth provider, Supabase schema, Day 0 trigger logic

#### Story SB-E3-S1: Implement Auth System

**Acceptance Criteria:**

* Clients receive magic link post-Day 0
* Admin access via email domain check
  **Effort:** 5 pts

> Task SB-E3-S1-T1: Configure Supabase Auth with magic link
> Task SB-E3-S1-T2: Build login page and role handler
> Task SB-E3-S1-T3: Restrict views by role (Client/Admin)

#### Story SB-E3-S2: Build PRD Viewer Module

**Acceptance Criteria:**

* Renders markdown securely
* Read-only for client
  **Effort:** 3 pts

> Task SB-E3-S2-T1: Fetch PRD file from Supabase
> Task SB-E3-S2-T2: Render markdown via markdown-it or similar

#### Story SB-E3-S3: Sprint Countdown & Status Tracker

**Acceptance Criteria:**

* Clock updates in real time
* Status updates per milestone
  **Effort:** 6 pts

> Task SB-E3-S3-T1: Implement countdown logic with pausing
> Task SB-E3-S3-T2: Create `sprint_status` table
> Task SB-E3-S3-T3: Admin update interface for status changes

#### Story SB-E3-S4: File Uploads and Messaging

**Acceptance Criteria:**

* Upload + list view for both sides
* Messaging board per client project
  **Effort:** 8 pts

> Task SB-E3-S4-T1: Build upload component and Supabase Storage link
> Task SB-E3-S4-T2: Create threaded message system via `messages` table
> Task SB-E3-S4-T3: Add notifications for new messages

---

### Epic SB-E4: Blog & Email Capture (Post-Launch)

**Description:** Prepare blog infrastructure for future content and SEO growth
**Success Criteria:** Can publish posts with no dev time required
**Estimated Effort:** Medium
**Dependencies:** Markdown renderer, Supabase schema

#### Story SB-E4-S1: Blog Backend + Rendering Logic

**Acceptance Criteria:**

* Pull posts from `blog_posts`
* Render at `/blog/[slug]`
* Only show published = true
  **Effort:** 5 pts

> Task SB-E4-S1-T1: Create Supabase `blog_posts` table
> Task SB-E4-S1-T2: Implement dynamic route handler
> Task SB-E4-S1-T3: Render markdown content via MDX

#### Story SB-E4-S2: Add Email Capture (Post-Launch)

**Acceptance Criteria:**

* Opt-in block renders on blog pages
* Connect to Buttondown or Beehiiv
  **Effort:** 3 pts

> Task SB-E4-S2-T1: Add form to layout
> Task SB-E4-S2-T2: Configure provider integration
> Task SB-E4-S2-T3: Track signups in Supabase or CRM

---

Total Estimated Effort: \~60 pts
Suggested Initial Sprint Focus: E1, E2, and core of E3
