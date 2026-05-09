import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const blogRouter: Router = Router();

/**
 * GET /api/blog
 * List published blog posts ordered by newest first.
 */
blogRouter.get('/', async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/blog/:slug
 * Get a single blog post by slug.
 */
blogRouter.get('/:slug', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('blog_posts')
    .select('*')
    .eq('slug', req.params.slug)
    .eq('published', true)
    .single();

  if (error) {
    res.status(404).json({ error: 'Post not found' });
    return;
  }

  res.json({ success: true, data });
});
