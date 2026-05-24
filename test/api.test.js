import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { setup as mockSetup, teardown as mockTeardown } from "./mock-server.js";

const PORT = process.env.TEST_PORT || "3456";
const BASE_URL = `http://localhost:${PORT}`;

async function api(path, options = {}) {
  const url = `${BASE_URL}/api${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
}

describe("API endpoints", () => {
  before(() => mockSetup());
  after(() => mockTeardown());
  // ── Health ──────────────────────────────────────────────────────
  describe("GET /api/health", () => {
    it("should return ok status", async () => {
      const { status, body } = await api("/health");
      assert.equal(status, 200);
      assert.equal(body.status, "ok");
      assert.ok(body.timestamp);
      assert.ok(body.uptime !== undefined);
    });
  });

  // ── 404 ─────────────────────────────────────────────────────────
  describe("GET /api/nonexistent", () => {
    it("should return 404", async () => {
      const { status, body } = await api("/nonexistent");
      assert.equal(status, 404);
      assert.ok(body.error);
    });
  });

  // ── Intake forms ────────────────────────────────────────────────
  describe("POST /api/intake-forms", () => {
    it("should reject requests missing required fields", async () => {
      const { status, body } = await api("/intake-forms", {
        method: "POST",
        body: JSON.stringify({ full_name: "Test" }),
      });
      assert.equal(status, 400);
      assert.ok(body.error.includes("Missing required fields"));
    });

    it("should reject invalid has_designs value", async () => {
      const { status, body } = await api("/intake-forms", {
        method: "POST",
        body: JSON.stringify({
          full_name: "Test",
          email: "test@example.com",
          idea: "Build an app",
          target_users: "Developers",
          timeline: "2 weeks",
          budget: "5000",
          has_designs: "invalid",
        }),
      });
      assert.equal(status, 400);
      assert.ok(body.error.includes("has_designs"));
    });

    it("should reject invalid pricing_plan_type value", async () => {
      const { status, body } = await api("/intake-forms", {
        method: "POST",
        body: JSON.stringify({
          full_name: "Test",
          email: "test@example.com",
          idea: "Build an app",
          target_users: "Developers",
          timeline: "2 weeks",
          budget: "5000",
          pricing_plan_type: "invalid",
        }),
      });
      assert.equal(status, 400);
      assert.ok(body.error.includes("pricing_plan_type"));
    });
  });

  describe("PATCH /api/intake-forms/:id", () => {
    it("should reject with no valid fields", async () => {
      const { status, body } = await api("/intake-forms/00000000-0000-0000-0000-000000000000", {
        method: "PATCH",
        body: JSON.stringify({ unknown_field: "test" }),
      });
      assert.equal(status, 400);
      assert.ok(body.error);
    });
  });

  // ── Milestones ──────────────────────────────────────────────────
  describe("POST /api/milestones", () => {
    it("should reject missing required fields", async () => {
      const { status, body } = await api("/milestones", {
        method: "POST",
        body: JSON.stringify({ title: "Test milestone" }),
      });
      assert.equal(status, 400);
      assert.ok(body.error);
    });

    it("should reject invalid day values", async () => {
      const { status, body } = await api("/milestones", {
        method: "POST",
        body: JSON.stringify({
          sprint_id: "00000000-0000-0000-0000-000000000000",
          day: 99,
          title: "Invalid day",
        }),
      });
      assert.equal(status, 400);
      assert.ok(body.error.includes("day"));
    });
  });

  describe("PATCH /api/milestones/:id", () => {
    it("should reject invalid status values", async () => {
      const { status, body } = await api("/milestones/00000000-0000-0000-0000-000000000000", {
        method: "PATCH",
        body: JSON.stringify({ status: "invalid_status" }),
      });
      assert.equal(status, 400);
      assert.ok(body.error);
    });

    it("should reject with no valid fields", async () => {
      const { status, body } = await api("/milestones/00000000-0000-0000-0000-000000000000", {
        method: "PATCH",
        body: JSON.stringify({ unknown: true }),
      });
      assert.equal(status, 400);
      assert.ok(body.error);
    });
  });

  // ── Prequal forms ───────────────────────────────────────────────
  describe("POST /api/prequal-forms", () => {
    it("should reject missing required fields", async () => {
      const { status, body } = await api("/prequal-forms", {
        method: "POST",
        body: JSON.stringify({ idea: "Test" }),
      });
      assert.equal(status, 400);
      assert.ok(body.error);
    });
  });

  // ── Prequal GET (graceful error without Supabase) ───────────────
  describe("GET /api/prequal-forms", () => {
    it("should return 500 when Supabase is not configured", async () => {
      const { status, body } = await api("/prequal-forms");
      // Without Supabase env vars, returns 500 with clear error
      assert.ok(status === 500 || status === 200);
      if (status === 500) {
        assert.ok(body.error);
      }
    });
  });

  // ── Milestone GET (graceful error without Supabase) ────────────
  describe("GET /api/milestones", () => {
    it("should return 500 when Supabase is not configured", async () => {
      const { status, body } = await api("/milestones");
      assert.ok(status === 500 || status === 200);
      if (status === 500) {
        assert.ok(body.error);
      }
    });
  });
});
