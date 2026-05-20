import { Router, Request, Response } from "express";
import { supabaseAdmin } from "../lib/supabaseClient.js";

export const sitemapRouter: Router = Router();

const SITE_URL = process.env.SITE_URL || "https://sprintbuild.com";

/**
 * GET /sitemap-blog.xml
 * Generate a dynamic sitemap of all published blog posts.
 * This is registered at the app level (not under /api) so it
 * serves as /sitemap-blog.xml as referenced by the sitemap index.
 */
sitemapRouter.get("/sitemap-blog.xml", async (_req: Request, res: Response) => {
  try {
    const { data: posts, error } = await supabaseAdmin
      .from("blog_posts")
      .select("slug, updated_at, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Sitemap error:", error);
      // Still return a valid sitemap with just static entries
      res.status(200);
      res.set("Content-Type", "application/xml");
      res.send(generateBlogSitemapXml([]));
      return;
    }

    res.set("Content-Type", "application/xml");
    res.set("Cache-Control", "public, max-age=3600, s-maxage=3600");
    res.send(generateBlogSitemapXml(posts || []));
  } catch (err) {
    console.error("Sitemap generation error:", err);
    res.status(500).send("Internal Server Error");
  }
});

function generateBlogSitemapXml(
  posts: { slug: string; updated_at?: string | null; created_at?: string | null }[]
): string {
  const urls = posts
    .map((post) => {
      const lastmod = post.updated_at || post.created_at || "2026-05-10";
      const date = lastmod.split("T")[0]; // Just the date part
      return `  <url>
    <loc>${SITE_URL}/blog/${escapeXml(post.slug)}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

function escapeXml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
