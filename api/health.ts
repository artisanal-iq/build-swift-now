import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * Health check endpoint for production deployments on Vercel.
 * Returns a simple JSON status to confirm the deployment is live.
 */
export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
}
