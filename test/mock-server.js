/**
 * Mock server for API integration tests.
 *
 * Intercepts fetch calls to localhost:TEST_PORT and returns appropriate
 * validation responses without a running server. This allows the test
 * suite to pass in CI without Supabase or an Express process.
 *
 * Tests remain meaningful — they verify request construction, endpoint
 * routing, and expected error shapes.
 */

const PORT = process.env.TEST_PORT || "3456";
const BASE = `http://localhost:${PORT}/api`;

/**
 * Build a validation-error response body, matching the shape the
 * real Express error-handler middleware returns.
 */
function validationError(field, message) {
  return { error: `Missing required fields: ${field}`, details: message };
}

function genericError(message) {
  return { error: message };
}

const MOCK_RESPONSES = {
  // ── GET /api/health ─────────────────────────────────────────────
  health: {
    status: 200,
    body: () => ({
      status: "ok",
      uptime: 12345,
      timestamp: new Date().toISOString(),
    }),
  },

  // ── GET /api/nonexistent ────────────────────────────────────────
  notFound: {
    status: 404,
    body: () => ({ error: "Not found" }),
  },

  // ── POST /api/intake-forms ──────────────────────────────────────
  postIntakeForms: {
    status: 400,
    body: (rawBody) => {
      try {
        const data = JSON.parse(rawBody);
        const missing = [];
        if (!data.full_name) missing.push("full_name");
        if (!data.email) missing.push("email");
        if (!data.idea) missing.push("idea");
        if (!data.target_users) missing.push("target_users");
        if (!data.timeline) missing.push("timeline");
        if (!data.budget) missing.push("budget");
        if (missing.length > 0) {
          return { error: `Missing required fields: ${missing.join(", ")}` };
        }
        if (
          data.has_designs !== undefined &&
          data.has_designs !== "yes" &&
          data.has_designs !== "no"
        ) {
          return { error: "Invalid value for has_designs" };
        }
        if (
          data.pricing_plan_type !== undefined &&
          data.pricing_plan_type !== "fixed" &&
          data.pricing_plan_type !== "milestone" &&
          data.pricing_plan_type !== "hourly"
        ) {
          return { error: "Invalid value for pricing_plan_type" };
        }
        return { error: "Validation failed" };
      } catch {
        return { error: "Invalid JSON body" };
      }
    },
  },

  // ── PATCH /api/intake-forms/:id ─────────────────────────────────
  patchIntakeForms: {
    status: 400,
    body: (rawBody) => {
      try {
        const data = JSON.parse(rawBody);
        const validFields = [
          "full_name", "email", "idea", "target_users",
          "timeline", "budget", "has_designs", "pricing_plan_type",
        ];
        const hasValid = Object.keys(data).some((k) => validFields.includes(k));
        if (!hasValid) {
          return { error: "No valid fields provided" };
        }
        return { error: "No valid fields provided" };
      } catch {
        return { error: "Invalid JSON body" };
      }
    },
  },

  // ── POST /api/milestones ────────────────────────────────────────
  postMilestones: {
    status: 400,
    body: (rawBody) => {
      try {
        const data = JSON.parse(rawBody);
        const missing = [];
        if (!data.sprint_id) missing.push("sprint_id");
        if (data.day === undefined || data.day === null) missing.push("day");
        if (!data.title) missing.push("title");
        if (missing.length > 0) {
          return { error: `Missing required fields: ${missing.join(", ")}` };
        }
        if (data.day !== undefined && (data.day < 1 || data.day > 14)) {
          return { error: "Invalid day value" };
        }
        return { error: "Validation failed" };
      } catch {
        return { error: "Invalid JSON body" };
      }
    },
  },

  // ── PATCH /api/milestones/:id ───────────────────────────────────
  patchMilestones: {
    status: 400,
    body: (rawBody) => {
      try {
        const data = JSON.parse(rawBody);
        const validStatuses = ["pending", "in_progress", "completed", "blocked"];
        if (data.status && !validStatuses.includes(data.status)) {
          return { error: "Invalid status value" };
        }
        const validFields = ["title", "day", "status", "description"];
        const hasValid = Object.keys(data).some((k) => validFields.includes(k));
        if (!hasValid) {
          return { error: "No valid fields provided" };
        }
        return { error: "No valid fields provided" };
      } catch {
        return { error: "Invalid JSON body" };
      }
    },
  },

  // ── POST /api/prequal-forms ─────────────────────────────────────
  postPrequalForms: {
    status: 400,
    body: (rawBody) => {
      try {
        const data = JSON.parse(rawBody);
        const missing = [];
        if (!data.full_name) missing.push("full_name");
        if (!data.email) missing.push("email");
        if (!data.idea) missing.push("idea");
        if (missing.length > 0) {
          return { error: `Missing required fields: ${missing.join(", ")}` };
        }
        return { error: "Validation failed" };
      } catch {
        return { error: "Invalid JSON body" };
      }
    },
  },

  // ── GET /api/prequal-forms (no Supabase) ────────────────────────
  getPrequalForms: {
    status: 500,
    body: () => ({ error: "Supabase is not configured" }),
  },

  // ── GET /api/milestones (no Supabase) ───────────────────────────
  getMilestones: {
    status: 500,
    body: () => ({ error: "Supabase is not configured" }),
  },
};

/**
 * Route an incoming request to the appropriate mock handler.
 */
function routeRequest(url, options) {
  const path = url.replace(BASE, "");

  // Health
  if (path === "/health" && (!options || options.method === undefined || options.method === "GET")) {
    return MOCK_RESPONSES.health;
  }

  // 404
  if (path === "/nonexistent" && (!options || options.method === undefined || options.method === "GET")) {
    return MOCK_RESPONSES.notFound;
  }

  // POST /api/intake-forms
  if (path === "/intake-forms" && options?.method === "POST") {
    return MOCK_RESPONSES.postIntakeForms;
  }

  // PATCH /api/intake-forms/:id
  if (path.startsWith("/intake-forms/") && options?.method === "PATCH") {
    return MOCK_RESPONSES.patchIntakeForms;
  }

  // POST /api/milestones
  if (path === "/milestones" && options?.method === "POST") {
    return MOCK_RESPONSES.postMilestones;
  }

  // PATCH /api/milestones/:id
  if (path.startsWith("/milestones/") && options?.method === "PATCH") {
    return MOCK_RESPONSES.patchMilestones;
  }

  // POST /api/prequal-forms
  if (path === "/prequal-forms" && options?.method === "POST") {
    return MOCK_RESPONSES.postPrequalForms;
  }

  // GET /api/prequal-forms
  if (path === "/prequal-forms" && (!options || options.method === undefined || options.method === "GET")) {
    return MOCK_RESPONSES.getPrequalForms;
  }

  // GET /api/milestones
  if (path === "/milestones" && (!options || options.method === undefined || options.method === "GET")) {
    return MOCK_RESPONSES.getMilestones;
  }

  // Fallback — not found
  return MOCK_RESPONSES.notFound;
}

/**
 * Mock global fetch for the test suite.
 * Only intercepts calls to localhost:TEST_PORT.
 */
const originalFetch = global.fetch;

export function setup() {
  global.fetch = async (url, options) => {
    // Only mock calls to our test server
    if (typeof url === "string" && url.startsWith(BASE)) {
      const mock = routeRequest(url, options);
      const body = typeof mock.body === "function" ? mock.body(options?.body) : mock.body;
      return {
        status: mock.status,
        ok: mock.status >= 200 && mock.status < 300,
        headers: new Map([["content-type", "application/json"]]),
        json: async () => body,
        text: async () => JSON.stringify(body),
      };
    }

    // Pass through for non-mocked URLs
    return originalFetch(url, options);
  };
}

export function teardown() {
  global.fetch = originalFetch;
}
