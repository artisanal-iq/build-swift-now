import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';
import { asyncHandler } from '../lib/asyncHandler.js';

const ALLOWED_UPDATE_FIELDS = [
  'full_name', 'email', 'company', 'idea', 'target_users', 'has_designs',
  'design_link', 'timeline', 'budget', 'features', 'integrations',
  'referral', 'selected_plan', 'pricing_plan_type',
] as const;

export const intakeFormRouter: Router = Router();

/**
 * GET /api/intake-forms
 * List all intake form submissions (admin only).
 */
intakeFormRouter.get('/', asyncHandler(async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('intake_forms')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * GET /api/intake-forms/:id
 * Get a single intake form by ID.
 */
intakeFormRouter.get('/:id', asyncHandler(async (req: Request, res: Response) => {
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
}));

/**
 * POST /api/intake-forms
 * Create a new intake form submission with input validation.
 */
intakeFormRouter.post('/', asyncHandler(async (req: Request, res: Response) => {
  const { full_name, email, idea, target_users, timeline, budget } = req.body;

  if (!full_name || !email || !idea || !target_users || !timeline || !budget) {
    res.status(400).json({
      error: 'Missing required fields: full_name, email, idea, target_users, timeline, budget',
    });
    return;
  }

  // Validate enum fields
  const { has_designs, pricing_plan_type } = req.body;
  if (has_designs && !['figma', 'sketch', 'no'].includes(has_designs)) {
    res.status(400).json({ error: 'has_designs must be one of: figma, sketch, no' });
    return;
  }
  if (pricing_plan_type && !['flat', 'recurring'].includes(pricing_plan_type)) {
    res.status(400).json({ error: 'pricing_plan_type must be one of: flat, recurring' });
    return;
  }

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
}));

/**
 * PATCH /api/intake-forms/:id
 * Update an intake form submission (admin). Only allows known fields.
 */
intakeFormRouter.patch('/:id', asyncHandler(async (req: Request, res: Response) => {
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
    .from('intake_forms')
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
 * DELETE /api/intake-forms/:id
 * Delete an intake form submission (admin cleanup).
 */
intakeFormRouter.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('intake_forms')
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
