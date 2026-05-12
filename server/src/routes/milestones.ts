import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';
import { asyncHandler } from '../lib/asyncHandler.js';

export const milestoneRouter: Router = Router();

const ALLOWED_MILESTONE_STATUSES = ['pending', 'in_progress', 'completed', 'blocked'] as const;
const ALLOWED_UPDATE_FIELDS = ['status', 'description', 'reason_blocked', 'completed_at'] as const;

/**
 * GET /api/milestones?build_id=<id>
 * List milestones for a sprint build, ordered by day.
 */
milestoneRouter.get('/', asyncHandler(async (req: Request, res: Response) => {
  const buildId = req.query.build_id as string | undefined;

  let query = supabaseAdmin.from('sprint_milestones').select('*');

  if (buildId) {
    query = query.eq('sprint_id', buildId);
  }

  const { data, error } = await query.order('day', { ascending: true });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * GET /api/milestones/:id
 * Get a single milestone by ID.
 */
milestoneRouter.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprint_milestones')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Milestone not found' });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * POST /api/milestones
 * Create a new milestone for a sprint build.
 */
milestoneRouter.post('/', asyncHandler(async (req: Request, res: Response) => {
  const { sprint_id, day, title, description } = req.body;

  if (!sprint_id || day === undefined || !title) {
    res.status(400).json({ error: 'sprint_id, day, and title are required' });
    return;
  }

  if (typeof day !== 'number' || day < 0 || day > 14) {
    res.status(400).json({ error: 'day must be a number between 0 and 14' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('sprint_milestones')
    .insert([{ sprint_id, day, title, description: description || null, status: 'pending' }])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
}));

/**
 * PATCH /api/milestones/:id
 * Update milestone status (e.g., mark complete, add blocked reason).
 * Only allows known fields with enum validation on status.
 */
milestoneRouter.patch('/:id', asyncHandler(async (req: Request, res: Response) => {
  const updates: Record<string, unknown> = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (req.body.status && !ALLOWED_MILESTONE_STATUSES.includes(req.body.status)) {
    res.status(400).json({
      error: `status must be one of: ${ALLOWED_MILESTONE_STATUSES.join(', ')}`,
    });
    return;
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'No valid fields to update' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('sprint_milestones')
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
