import { describe, it } from "node:test";
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

describe("Docker infrastructure", () => {
  it("has a frontend Dockerfile", () => {
    assert.ok(existsSync(resolve(ROOT, "Dockerfile")));
    const content = readFileSync(resolve(ROOT, "Dockerfile"), "utf8");
    assert.ok(content.includes("FROM node:20-alpine AS builder"));
    assert.ok(content.includes("FROM nginx:stable-alpine AS runner"));
    assert.ok(content.includes("HEALTHCHECK"));
  });

  it("has a docker-compose.yml for local orchestration", () => {
    assert.ok(existsSync(resolve(ROOT, "docker-compose.yml")));
    const content = readFileSync(resolve(ROOT, "docker-compose.yml"), "utf8");
    assert.ok(content.includes("frontend:"));
    assert.ok(content.includes("backend:"));
    assert.ok(content.includes("bsn-network"));
  });

  it("has Nginx configuration with SPA routing and API proxy", () => {
    assert.ok(existsSync(resolve(ROOT, "docker/nginx.conf")));
    const content = readFileSync(resolve(ROOT, "docker/nginx.conf"), "utf8");
    assert.ok(content.includes("/api/"));
    assert.ok(content.includes("try_files $uri $uri/ /index.html"));
    assert.ok(content.includes("proxy_pass http://backend:3001"));
  });

  it("has a .dockerignore file", () => {
    assert.ok(existsSync(resolve(ROOT, ".dockerignore")));
  });
});

describe("Server infrastructure", () => {
  it("has server package.json with proper scripts", () => {
    const pkg = JSON.parse(
      readFileSync(resolve(ROOT, "server/package.json"), "utf8"),
    );
    assert.strictEqual(pkg.name, "build-swift-now-server");
    assert.ok(pkg.scripts.dev);
    assert.ok(pkg.scripts.build);
    assert.ok(pkg.scripts.start);
    assert.ok(pkg.scripts.typecheck);
  });

  it("has server Dockerfile with multi-stage build and health check", () => {
    assert.ok(existsSync(resolve(ROOT, "server/Dockerfile")));
    const content = readFileSync(resolve(ROOT, "server/Dockerfile"), "utf8");
    assert.ok(content.includes("FROM node:20-alpine AS builder"));
    assert.ok(content.includes("HEALTHCHECK"));
    assert.ok(content.includes("/api/health"));
  });

  it("has server TypeScript configuration", () => {
    assert.ok(existsSync(resolve(ROOT, "server/tsconfig.json")));
  });

  it("has an Express server with health endpoint", () => {
    const content = readFileSync(resolve(ROOT, "server/src/index.ts"), "utf8");
    assert.ok(content.includes("express"));
    assert.ok(content.includes("/api/health"));
    assert.ok(content.includes("cors"));
    assert.ok(content.includes("helmet"));
  });

  it("has an Express router for API routes", () => {
    assert.ok(existsSync(resolve(ROOT, "server/src/routes/index.ts")));
  });
});

describe("Database infrastructure", () => {
  it("has numbered SQL migrations in supabase/migrations/", () => {
    assert.ok(existsSync(resolve(ROOT, "supabase/migrations/00001_init.sql")));
    assert.ok(existsSync(resolve(ROOT, "supabase/migrations/00002_blog_posts.sql")));
    assert.ok(existsSync(resolve(ROOT, "supabase/migrations/00003_complete_schema.sql")));
    assert.ok(existsSync(resolve(ROOT, "supabase/migrations/00004_extend_schema.sql")));
  });

  it("init migration creates core tables with RLS policies", () => {
    const content = readFileSync(
      resolve(ROOT, "supabase/migrations/00001_init.sql"),
      "utf8",
    );
    assert.ok(content.includes("uuid-ossp"));
    assert.ok(content.includes("page_content"));
    assert.ok(content.includes("sprint_builds"));
    assert.ok(content.includes("sprint_milestones"));
    assert.ok(content.includes("messages"));
    assert.ok(content.includes("file_uploads"));
    assert.ok(content.includes("ROW LEVEL SECURITY"));
  });

  it("blog posts migration creates blog_posts table with index", () => {
    const content = readFileSync(
      resolve(ROOT, "supabase/migrations/00002_blog_posts.sql"),
      "utf8",
    );
    assert.ok(content.includes("blog_posts"));
    assert.ok(content.includes("CREATE INDEX"));
    assert.ok(content.includes("RLS"));
  });

  it("complete schema migration adds intake_forms, prequal_forms, sprints, faqs, and newsletter_subscribers", () => {
    const content = readFileSync(
      resolve(ROOT, "supabase/migrations/00003_complete_schema.sql"),
      "utf8",
    );
    assert.ok(content.includes("intake_forms"));
    assert.ok(content.includes("prequal_forms"));
    assert.ok(content.includes("sprints"));
    assert.ok(content.includes("faqs"));
    assert.ok(content.includes("newsletter_subscribers"));
    assert.ok(content.includes("ROW LEVEL SECURITY"));
  });

  it("extend schema migration adds payments, prd_documents, and user_profiles tables", () => {
    const content = readFileSync(
      resolve(ROOT, "supabase/migrations/00004_extend_schema.sql"),
      "utf8",
    );
    assert.ok(content.includes("payments"));
    assert.ok(content.includes("prd_documents"));
    assert.ok(content.includes("user_profiles"));
    assert.ok(content.includes("ROW LEVEL SECURITY"));
    assert.ok(content.includes("CREATE INDEX"));
  });

  it("has a seed.sql file for demo data", () => {
    assert.ok(existsSync(resolve(ROOT, "supabase/seed.sql")));
  });

  it("has a database setup script", () => {
    assert.ok(existsSync(resolve(ROOT, "scripts/setup-database.sh")));
  });
});

describe("Deployment configuration", () => {
  it("has Vercel configuration with health route", () => {
    assert.ok(existsSync(resolve(ROOT, "vercel.json")));
    const content = readFileSync(resolve(ROOT, "vercel.json"), "utf8");
    assert.ok(content.includes("/health"));
  });

  it("has Vercel serverless health endpoint", () => {
    assert.ok(existsSync(resolve(ROOT, "api/health.ts")));
    const content = readFileSync(resolve(ROOT, "api/health.ts"), "utf8");
    assert.ok(content.includes("VercelRequest"));
    assert.ok(content.includes("status:"));
    assert.ok(content.includes("timestamp"));
  });

  it("deploy workflow has health check and smoke test steps", () => {
    const content = readFileSync(
      resolve(ROOT, ".github/workflows/deploy.yml"),
      "utf8",
    );
    assert.ok(content.includes("Health check"));
    assert.ok(content.includes("Smoke test"));
    assert.ok(content.includes("curl -f"));
  });

  it("CI workflow has lint, typecheck, test, build, and security audit", () => {
    const content = readFileSync(
      resolve(ROOT, ".github/workflows/ci.yml"),
      "utf8",
    );
    assert.ok(content.includes("Lint") || content.includes("lint"));
    assert.ok(content.includes("Type Check") || content.includes("typecheck"));
    assert.ok(content.includes("Tests") || content.includes("test"));
    assert.ok(content.includes("Build") || content.includes("build"));
    assert.ok(content.includes("Security Audit"));
  });

  it("has GitHub issue templates", () => {
    assert.ok(existsSync(resolve(ROOT, ".github/ISSUE_TEMPLATE/bug-report.md")));
    assert.ok(existsSync(resolve(ROOT, ".github/ISSUE_TEMPLATE/feature-request.md")));
    assert.ok(existsSync(resolve(ROOT, ".github/ISSUE_TEMPLATE/sprint-build.md")));
  });
});
