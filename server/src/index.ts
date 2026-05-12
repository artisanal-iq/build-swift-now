import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { apiRouter } from "./routes/index.js";
import { sitemapRouter } from "./routes/sitemap.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app: express.Express = express();
const PORT = parseInt(process.env.PORT || "3001", 10);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:8080";
const NODE_ENV = process.env.NODE_ENV || "development";
const SITE_URL = process.env.SITE_URL || "https://sprintbuild.com";

// ── Middleware ──────────────────────────────────────────────────────
app.use(
  helmet({
    // HSTS — enable only in production; for dev, localhost doesn't support it
    strictTransportSecurity:
      NODE_ENV === "production"
        ? {
            maxAge: 31536000, // 1 year in seconds
            includeSubDomains: true,
            preload: true,
          }
        : false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "blob:"],
        connectSrc: ["'self'", ...(NODE_ENV === "development" ? ["http://localhost:8080"] : [])],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        baseUri: ["'self'"],
      },
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    crossOriginOpenerPolicy: { policy: "same-origin" },
    crossOriginEmbedderPolicy: false, // needed for some third-party scripts
  })
);
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(morgan("short"));
app.use(express.json());

// ── Health check ───────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// ── Sitemap (outside /api so it serves at /sitemap-blog.xml) ──────
app.use(sitemapRouter);

// ── API routes ─────────────────────────────────────────────────────
app.use("/api", apiRouter);

// ── 404 handler ────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// ── Error handler (centralized) ───────────────────────────────────
app.use(errorHandler);

// ── Global unhandled-rejection handler ─────────────────────────────
// Catch promise rejections from async Express route handlers so that
// the process does not crash on DB configuration errors or transient
// Supabase failures. The error-handler middleware will still format
// the response for the client.
process.on('unhandledRejection', (reason) => {
  console.error('[unhandledRejection]', reason);
});

// ── Start ──────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
  console.log(`[server] environment: ${NODE_ENV}`);
  console.log(`[server] site url: ${SITE_URL}`);
});

export default app;
