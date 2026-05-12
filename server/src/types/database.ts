/**
 * TypeScript definitions for SprintBuilds database tables.
 *
 * These types mirror the Supabase/PostgreSQL schema defined in
 * supabase/migrations/. Use them in API routes and service layers
 * to keep DB access type-safe.
 *
 * When you add a new migration, extend this file with the new tables.
 */

// ── Timestamp helper ─────────────────────────────────────────────
type DbTimestamptz = string; // ISO 8601 from Postgres

// ── page_content ──────────────────────────────────────────────────
// CMS-driven content blocks keyed by page + block (or key + value).
export interface PageContent {
  id: string;
  page: string;
  block: string;
  content: string;
  key: string | null;
  value: string | null;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type PageContentInsert = Pick<PageContent, 'page' | 'block' | 'content'>;
export type PageContentUpdate = Partial<Pick<PageContent, 'content' | 'key' | 'value'>>;

// ── sprint_builds ─────────────────────────────────────────────────
// Top-level project record created when a client is onboarded.
export interface SprintBuild {
  id: string;
  client_name: string;
  client_email: string;
  status: 'onboarding' | 'in_progress' | 'qa' | 'delivered' | 'cancelled';
  scope: string | null;
  budget: number | null;
  deposit_paid: boolean;
  day7_paid: boolean;
  day14_paid: boolean;
  started_at: DbTimestamptz | null;
  delivered_at: DbTimestamptz | null;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type SprintBuildInsert = Pick<SprintBuild, 'client_name' | 'client_email'> &
  Partial<Pick<SprintBuild, 'status' | 'scope' | 'budget'>>;
export type SprintBuildUpdate = Partial<
  Pick<SprintBuild, 'status' | 'scope' | 'budget' | 'deposit_paid' | 'day7_paid' | 'day14_paid' | 'started_at' | 'delivered_at'>
>;

// ── sprint_milestones ─────────────────────────────────────────────
// Day 0-14 milestones for a sprint_build.
export interface SprintMilestone {
  id: string;
  sprint_id: string;
  day: number;
  title: string;
  description: string | null;
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  reason_blocked: string | null;
  due_date: DbTimestamptz | null;
  completed_at: DbTimestamptz | null;
  created_at: DbTimestamptz;
}

export type SprintMilestoneInsert = Pick<SprintMilestone, 'sprint_id' | 'day' | 'title'> &
  Partial<Pick<SprintMilestone, 'description' | 'status' | 'due_date'>>;
export type SprintMilestoneUpdate = Partial<
  Pick<SprintMilestone, 'status' | 'description' | 'reason_blocked' | 'completed_at'>
>;

// ── messages ──────────────────────────────────────────────────────
// Async threaded messages between client and admin per sprint.
export interface Message {
  id: string;
  sprint_id: string;
  user_id: string | null;
  author_role: 'client' | 'admin';
  author_name: string;
  content: string;
  read: boolean;
  created_at: DbTimestamptz;
}

export type MessageInsert = Pick<Message, 'sprint_id' | 'author_role' | 'author_name' | 'content'> &
  Partial<Pick<Message, 'user_id'>>;
export type MessageUpdate = Partial<Pick<Message, 'read'>>;

// ── file_uploads ──────────────────────────────────────────────────
// Two-way file sharing between client and admin.
export interface FileUpload {
  id: string;
  sprint_id: string;
  uploaded_by: 'client' | 'admin';
  file_name: string;
  file_size: number | null;
  file_type: string | null;
  storage_path: string;
  created_at: DbTimestamptz;
}

export type FileUploadInsert = Pick<FileUpload, 'sprint_id' | 'uploaded_by' | 'file_name' | 'storage_path'> &
  Partial<Pick<FileUpload, 'file_size' | 'file_type'>>;

// ── blog_posts ────────────────────────────────────────────────────
// Blog system (hidden until post-launch).
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string | null;
  published: boolean;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type BlogPostInsert = Pick<BlogPost, 'slug' | 'title' | 'content'> &
  Partial<Pick<BlogPost, 'excerpt' | 'published'>>;
export type BlogPostUpdate = Partial<Pick<BlogPost, 'title' | 'content' | 'excerpt' | 'published'>>;

// ── intake_forms ──────────────────────────────────────────────────
// "Start My Build" form submissions.
export interface IntakeForm {
  id: string;
  full_name: string;
  email: string;
  company: string | null;
  idea: string;
  target_users: string;
  has_designs: 'figma' | 'sketch' | 'no';
  design_link: string | null;
  timeline: string;
  budget: string;
  features: string | null;
  integrations: string | null;
  referral: string | null;
  selected_plan: string | null;
  pricing_plan_type: 'flat' | 'recurring';
  created_at: DbTimestamptz;
}

export type IntakeFormInsert = Omit<IntakeForm, 'id' | 'created_at'>;

// ── prequal_forms ─────────────────────────────────────────────────
// "Book a Call" prequalification submissions.
export interface PrequalForm {
  id: string;
  idea: string;
  timeline: string;
  budget: string;
  reason: string;
  qualified: boolean;
  created_at: DbTimestamptz;
}

export type PrequalFormInsert = Omit<PrequalForm, 'id' | 'created_at' | 'qualified'> & {
  qualified?: boolean;
};

// ── sprints (client-facing) ───────────────────────────────────────
// Client-facing sprint representation tied to a sprint_build.
export interface Sprint {
  id: string;
  sprint_build_id: string | null;
  user_id: string | null;
  status: 'pending' | 'in_progress' | 'qa' | 'delivered' | 'cancelled';
  end_date: DbTimestamptz | null;
  started_at: DbTimestamptz | null;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type SprintInsert = Partial<Pick<Sprint, 'sprint_build_id' | 'user_id' | 'status' | 'end_date' | 'started_at'>>;
export type SprintUpdate = Partial<Pick<Sprint, 'status' | 'end_date'>>;

// ── faqs ──────────────────────────────────────────────────────────
// CMS-driven FAQ entries.
export interface Faq {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  published: boolean;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type FaqInsert = Pick<Faq, 'question' | 'answer'> & Partial<Pick<Faq, 'sort_order' | 'published'>>;
export type FaqUpdate = Partial<Pick<Faq, 'question' | 'answer' | 'sort_order' | 'published'>>;

// ── newsletter_subscribers ────────────────────────────────────────
// Email capture list (post-launch).
export interface NewsletterSubscriber {
  id: string;
  email: string;
  source: string;
  subscribed_at: DbTimestamptz;
}

export type NewsletterSubscriberInsert = Pick<NewsletterSubscriber, 'email'> &
  Partial<Pick<NewsletterSubscriber, 'source'>>;

// ── payments ─────────────────────────────────────────────────────
// Individual Stripe/LemonSqueezy payment transactions for the
// 50/25/25 deposit → Day 7 → Day 14 payment schedule.
export interface Payment {
  id: string;
  sprint_build_id: string;
  amount: number;
  currency: string;
  milestone: 'deposit' | 'day7' | 'day14';
  status: 'pending' | 'succeeded' | 'failed' | 'refunded';
  provider: 'stripe' | 'lemonsqueezy';
  provider_payment_id: string | null;
  paid_at: DbTimestamptz | null;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type PaymentInsert = Pick<Payment, 'sprint_build_id' | 'amount' | 'milestone'> &
  Partial<Pick<Payment, 'currency' | 'status' | 'provider' | 'provider_payment_id' | 'paid_at'>>;
export type PaymentUpdate = Partial<Pick<Payment, 'status' | 'provider_payment_id' | 'paid_at'>>;

// ── prd_documents ─────────────────────────────────────────────────
// Product Requirements Document per sprint build.
export interface PrdDocument {
  id: string;
  sprint_build_id: string;
  title: string;
  content: string;
  version: number;
  published: boolean;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type PrdDocumentInsert = Pick<PrdDocument, 'sprint_build_id' | 'content'> &
  Partial<Pick<PrdDocument, 'title' | 'version' | 'published'>>;
export type PrdDocumentUpdate = Partial<Pick<PrdDocument, 'title' | 'content' | 'version' | 'published'>>;

// ── user_profiles ─────────────────────────────────────────────────
// Extended user profile data linked to Supabase Auth.
export interface UserProfile {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  company: string | null;
  avatar_url: string | null;
  role: 'client' | 'admin' | 'superadmin';
  sprint_build_id: string | null;
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type UserProfileInsert = Pick<UserProfile, 'user_id' | 'full_name' | 'email'> &
  Partial<Pick<UserProfile, 'company' | 'avatar_url' | 'role' | 'sprint_build_id'>>;
export type UserProfileUpdate = Partial<Pick<UserProfile, 'full_name' | 'company' | 'avatar_url' | 'sprint_build_id'>>;

// ── project_requirements ──────────────────────────────────────────
// Structured requirements per sprint build, supporting priority ordering.
export interface ProjectRequirement {
  id: string;
  sprint_build_id: string;
  title: string;
  description: string | null;
  priority: 'low' | 'medium' | 'high' | 'critical';
  sort_order: number;
  status: 'proposed' | 'approved' | 'in_progress' | 'completed' | 'cancelled';
  created_at: DbTimestamptz;
  updated_at: DbTimestamptz;
}

export type ProjectRequirementInsert = Pick<ProjectRequirement, 'sprint_build_id' | 'title'> &
  Partial<Pick<ProjectRequirement, 'description' | 'priority' | 'sort_order' | 'status'>>;
export type ProjectRequirementUpdate = Partial<
  Pick<ProjectRequirement, 'title' | 'description' | 'priority' | 'sort_order' | 'status'>
>;

// ── Database schema map ──────────────────────────────────────────
// Use this type to keep table references consistent.
export interface Database {
  page_content: PageContent;
  sprint_builds: SprintBuild;
  sprint_milestones: SprintMilestone;
  messages: Message;
  file_uploads: FileUpload;
  blog_posts: BlogPost;
  intake_forms: IntakeForm;
  prequal_forms: PrequalForm;
  sprints: Sprint;
  faqs: Faq;
  newsletter_subscribers: NewsletterSubscriber;
  payments: Payment;
  prd_documents: PrdDocument;
  user_profiles: UserProfile;
  project_requirements: ProjectRequirement;
}
