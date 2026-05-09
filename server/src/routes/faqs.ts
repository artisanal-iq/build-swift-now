import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const faqRouter: Router = Router();

/**
 * GET /api/faqs
 * List all published FAQs, ordered by sort_order.
 */
faqRouter.get('/', async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('faqs')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/faqs/all
 * List all FAQs including unpublished (admin).
 */
faqRouter.get('/all', async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/faqs
 * Create a new FAQ entry.
 */
faqRouter.post('/', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('faqs')
    .insert([req.body])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
});

/**
 * PATCH /api/faqs/:id
 * Update an FAQ entry.
 */
faqRouter.patch('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('faqs')
    .update(req.body)
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * DELETE /api/faqs/:id
 * Delete an FAQ entry.
 */
faqRouter.delete('/:id', async (req: Request, res: Response) => {
  const { error } = await supabaseAdmin
    .from('faqs')
    .delete()
    .eq('id', req.params.id);

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true });
});
