import { Router, Request, Response } from "express";

export const apiRouter: Router = Router();

/**
 * GET /api/example
 * Example endpoint — remove or extend with real routes.
 */
apiRouter.get("/example", (_req: Request, res: Response) => {
  res.json({ message: "Hello from the Express API!" });
});
