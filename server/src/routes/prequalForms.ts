import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';
import { asyncHandler } from '../lib/asyncHandler.js';

export const prequalRouter: Router = Router();

const ALLOWED_UPDATE_FIELDS = ['qualified', 'idea', 'timeline', 'budget', 'reason'] as const;

/**
 * POST /api/prequal-forms
 * Submit a prequalification form (Book a Call flow).
 * Returns whether the lead is qualified for a call.
 */
prequalRouter.post('/', asyncHandler(async (req: Request, res: Response) => {
  const { idea, timeline, budget, reason } = req.body;

  if (!idea || !timeline || !budget || !reason) {
    res.status(400).json({ error: 'Missing required fields: idea, timeline, budget, reason' });
    return;
  }

  // Simple qualification logic: leads with a budget >= 3000 are qualified
  const budgetNum = parseInt(budget.replace(/[^0-9]/g, ''), 10);
  const qualified = !isNaN(budgetNum) && budgetNum >= 3000;

  const { data, error } = await supabaseAdmin
    .from('prequal_forms')
    .insert([{ idea, timeline, budget, reason, qualified }])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
}));

/**
 * GET /api/prequal-forms
 * List all prequalification submissions (admin only).
 */
prequalRouter.get('/', asyncHandler(async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('prequal_forms')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * GET /api/prequal-forms/:id
 * Get a single prequal form submission by ID.
 */
prequalRouter.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('prequal_forms')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Not found' });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * PATCH /api/prequal-forms/:id
 * Update a prequal form submission (admin override qualification, etc.).
 */
prequalRouter.patch('/:id', asyncHandler(async (req: Request, res: Response) => {
  const updates: Record<string, unknown> = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'No valid fields to update' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('prequal_forms')
    .update(updates)
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * DELETE /api/prequal-forms/:id
 * Delete a prequal form submission (admin cleanup).
 */
prequalRouter.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('prequal_forms')
    .delete()
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));
