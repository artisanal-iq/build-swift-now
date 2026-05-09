import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const contentRouter: Router = Router();

/**
 * GET /api/content/:page
 * Get all content blocks for a given page (e.g., "home", "pricing").
 */
contentRouter.get('/:page', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('page_content')
    .select('*')
    .eq('page', req.params.page);

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/content/:page/:block
 * Get a specific content block.
 */
contentRouter.get('/:page/:block', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('page_content')
    .select('*')
    .eq('page', req.params.page)
    .eq('block', req.params.block)
    .single();

  if (error) {
    res.status(404).json({ error: 'Content block not found' });
    return;
  }

  res.json({ success: true, data });
});

/**
 * PATCH /api/content/:page/:block
 * Update a content block.
 */
contentRouter.patch('/:page/:block', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('page_content')
    .update(req.body)
    .eq('page', req.params.page)
    .eq('block', req.params.block)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});
