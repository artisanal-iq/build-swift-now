import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const sprintRouter: Router = Router();

/**
 * GET /api/sprints
 * List all sprints (admin).
 */
sprintRouter.get('/', async (_req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprints')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/sprints/:id
 * Get a single sprint by ID.
 */
sprintRouter.get('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprints')
    .select('*, sprint_builds(*)')
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Not found' });
    return;
  }

  res.json({ success: true, data });
});

/**
 * PATCH /api/sprints/:id
 * Update sprint status, end_date, etc.
 */
sprintRouter.patch('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprints')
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
 * GET /api/sprints/user/:userId
 * Get the sprint for a specific user (client-facing).
 */
sprintRouter.get('/user/:userId', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprints')
    .select('*')
    .eq('user_id', req.params.userId)
    .single();

  if (error) {
    res.status(404).json({ error: 'No sprint found for this user' });
    return;
  }

  res.json({ success: true, data });
});
