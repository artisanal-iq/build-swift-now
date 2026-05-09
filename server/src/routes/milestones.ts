import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const milestoneRouter: Router = Router();

/**
 * GET /api/milestones?build_id=<id>
 * List milestones for a sprint build, ordered by day.
 */
milestoneRouter.get('/', async (req: Request, res: Response) => {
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
});

/**
 * PATCH /api/milestones/:id
 * Update milestone status (e.g., mark complete, add blocked reason).
 */
milestoneRouter.patch('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprint_milestones')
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
