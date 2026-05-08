import { describe, it } from "node:test";
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

describe("build-swift-now project scaffold", () => {
  it("has a valid package.json with correct metadata", () => {
    const pkg = JSON.parse(readFileSync(resolve(ROOT, "package.json"), "utf8"));
    assert.strictEqual(pkg.name, "build-swift-now");
    assert.ok(pkg.version);
    assert.ok(pkg.scripts.dev);
    assert.ok(pkg.scripts.build);
    assert.ok(pkg.scripts.test);
  });

  it("has Vite configuration", () => {
    assert.ok(existsSync(resolve(ROOT, "vite.config.ts")));
  });

  it("has TypeScript configuration", () => {
    assert.ok(existsSync(resolve(ROOT, "tsconfig.json")));
    assert.ok(existsSync(resolve(ROOT, "tsconfig.app.json")));
  });

  it("has Tailwind configuration", () => {
    assert.ok(existsSync(resolve(ROOT, "tailwind.config.ts")));
    assert.ok(existsSync(resolve(ROOT, "postcss.config.js")));
  });

  it("has GitHub CI/CD workflows", () => {
    assert.ok(existsSync(resolve(ROOT, ".github/workflows/ci.yml")));
    assert.ok(existsSync(resolve(ROOT, ".github/workflows/deploy.yml")));
  });

  it("has GitHub issue templates", () => {
    assert.ok(existsSync(resolve(ROOT, ".github/ISSUE_TEMPLATE/bug-report.md")));
    assert.ok(existsSync(resolve(ROOT, ".github/ISSUE_TEMPLATE/feature-request.md")));
    assert.ok(existsSync(resolve(ROOT, ".github/ISSUE_TEMPLATE/sprint-build.md")));
  });

  it("has documentation files", () => {
    assert.ok(existsSync(resolve(ROOT, "README.md")));
    assert.ok(existsSync(resolve(ROOT, "CONTRIBUTING.md")));
    assert.ok(existsSync(resolve(ROOT, "SECURITY.md")));
    assert.ok(existsSync(resolve(ROOT, "docs/engineering-standards.md")));
    assert.ok(existsSync(resolve(ROOT, "docs/prd.md")));
    assert.ok(existsSync(resolve(ROOT, "docs/runbook.md")));
  });

  it("has environment configuration", () => {
    assert.ok(existsSync(resolve(ROOT, ".env.example")));
    assert.ok(existsSync(resolve(ROOT, ".gitignore")));
    assert.ok(existsSync(resolve(ROOT, "CODEOWNERS")));
  });

  it("has infrastructure scripts", () => {
    assert.ok(existsSync(resolve(ROOT, "scripts/rotate-github-pat.sh")));
    assert.ok(existsSync(resolve(ROOT, "scripts/setup-branch-protection.sh")));
  });

  it("has Supabase migrations", () => {
    assert.ok(existsSync(resolve(ROOT, "supabase/migrations/00001_init.sql")));
    assert.ok(existsSync(resolve(ROOT, "supabase/migrations/00002_blog_posts.sql")));
  });

  it("has Supabase seed data", () => {
    assert.ok(existsSync(resolve(ROOT, "supabase/seed.sql")));
  });

  it("has Vercel deployment configuration", () => {
    assert.ok(existsSync(resolve(ROOT, "vercel.json")));
  });

  it("has health endpoint API function", () => {
    assert.ok(existsSync(resolve(ROOT, "api/health.ts")));
  });

  it("has application source files", () => {
    assert.ok(existsSync(resolve(ROOT, "src/main.tsx")));
    assert.ok(existsSync(resolve(ROOT, "src/App.tsx")));
    assert.ok(existsSync(resolve(ROOT, "src/lib/supabaseClient.ts")));
    assert.ok(existsSync(resolve(ROOT, "src/context/AuthContext.tsx")));
  });

  it("has route pages", () => {
    const pages = [
      "src/pages/Index.tsx",
      "src/pages/Start.tsx",
      "src/pages/Call.tsx",
      "src/pages/Login.tsx",
      "src/pages/Dashboard.tsx",
      "src/pages/BlogIndex.tsx",
      "src/pages/BlogPost.tsx",
      "src/pages/NotFound.tsx",
    ];
    for (const page of pages) {
      assert.ok(existsSync(resolve(ROOT, page)), `Missing page: ${page}`);
    }
  });

  it("has a valid ESLint configuration", () => {
    assert.ok(existsSync(resolve(ROOT, "eslint.config.js")));
  });
});
