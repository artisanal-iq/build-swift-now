import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const intakeFormRouter: Router = Router();

/**
 * GET /api/intake-forms
 * List all intake form submissions (admin only).
 */
intakeFormRouter.get('/', async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('intake_forms')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/intake-forms/:id
 * Get a single intake form by ID.
 */
intakeFormRouter.get('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('intake_forms')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Not found' });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/intake-forms
 * Create a new intake form submission.
 */
intakeFormRouter.post('/', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('intake_forms')
    .insert([req.body])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
});
