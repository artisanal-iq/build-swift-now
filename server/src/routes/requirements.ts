import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';
import { asyncHandler } from '../lib/asyncHandler.js';

export const requirementRouter: Router = Router();

const ALLOWED_PRIORITIES = ['low', 'medium', 'high', 'critical'] as const;
const ALLOWED_STATUSES = ['proposed', 'approved', 'in_progress', 'completed', 'cancelled'] as const;
const ALLOWED_UPDATE_FIELDS = ['title', 'description', 'priority', 'sort_order', 'status'] as const;

/**
 * GET /api/requirements?project_id=<id>
 * List requirements for a project, ordered by sort_order then priority.
 */
requirementRouter.get('/', asyncHandler(async (req: Request, res: Response) => {
  const projectId = req.query.project_id as string | undefined;

  let query = supabaseAdmin
    .from('project_requirements')
    .select('*');

  if (projectId) {
    query = query.eq('sprint_build_id', projectId);
  }

  const { data, error } = await query
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * GET /api/requirements/:id
 * Get a single requirement by ID.
 */
requirementRouter.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('project_requirements')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Requirement not found' });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * POST /api/requirements
 * Create a new requirement for a project.
 */
requirementRouter.post('/', asyncHandler(async (req: Request, res: Response) => {
  const { sprint_build_id, title, description, priority, sort_order } = req.body;

  if (!sprint_build_id || !title) {
    res.status(400).json({ error: 'sprint_build_id and title are required' });
    return;
  }

  if (priority && !ALLOWED_PRIORITIES.includes(priority)) {
    res.status(400).json({
      error: `priority must be one of: ${ALLOWED_PRIORITIES.join(', ')}`,
    });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('project_requirements')
    .insert([{
      sprint_build_id,
      title,
      description: description || null,
      priority: priority || 'medium',
      sort_order: sort_order ?? 0,
      status: 'proposed',
    }])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
}));

/**
 * PATCH /api/requirements/:id
 * Update a requirement (title, description, priority, sort_order, status).
 */
requirementRouter.patch('/:id', asyncHandler(async (req: Request, res: Response) => {
  const updates: Record<string, unknown> = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (req.body.priority && !ALLOWED_PRIORITIES.includes(req.body.priority)) {
    res.status(400).json({
      error: `priority must be one of: ${ALLOWED_PRIORITIES.join(', ')}`,
    });
    return;
  }

  if (req.body.status && !ALLOWED_STATUSES.includes(req.body.status)) {
    res.status(400).json({
      error: `status must be one of: ${ALLOWED_STATUSES.join(', ')}`,
    });
    return;
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'No valid fields to update' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('project_requirements')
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
 * DELETE /api/requirements/:id
 * Delete a requirement.
 */
requirementRouter.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('project_requirements')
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
