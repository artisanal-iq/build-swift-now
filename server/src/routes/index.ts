import { Router, Request, Response } from "express";
import { intakeFormRouter } from "./intakeForms.js";
import { sprintRouter } from "./sprints.js";
import { milestoneRouter } from "./milestones.js";
import { messageRouter } from "./messages.js";
import { faqRouter } from "./faqs.js";
import { blogRouter } from "./blog.js";
import { contentRouter } from "./content.js";

export const apiRouter: Router = Router();

/**
 * GET /api/example
 * Example endpoint — remove or extend with real routes.
 */
apiRouter.get("/example", (_req: Request, res: Response) => {
  res.json({ message: "Hello from the Express API!" });
});

// ── Database-backed API routes ───────────────────────────────────

// Content management (page_content table)
apiRouter.use("/content", contentRouter);

// Intake form submissions (intake_forms table)
apiRouter.use("/intake-forms", intakeFormRouter);

// Sprint management (sprints table)
apiRouter.use("/sprints", sprintRouter);

// Sprint milestone tracking (sprint_milestones table)
apiRouter.use("/milestones", milestoneRouter);

// Messaging (messages table)
apiRouter.use("/messages", messageRouter);

// FAQ management (faqs table)
apiRouter.use("/faqs", faqRouter);

// Blog posts (blog_posts table)
apiRouter.use("/blog", blogRouter);
