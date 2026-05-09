import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const messageRouter: Router = Router();

/**
 * GET /api/messages?sprint_id=<id>
 * List messages for a sprint build.
 */
messageRouter.get('/', async (req: Request, res: Response) => {
  const sprintId = req.query.sprint_id as string | undefined;

  let query = supabaseAdmin.from('messages').select('*');

  if (sprintId) {
    query = query.eq('sprint_id', sprintId);
  }

  const { data, error } = await query.order('created_at', { ascending: true });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/messages
 * Send a new message.
 */
messageRouter.post('/', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('messages')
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
 * PATCH /api/messages/:id/read
 * Mark a message as read.
 */
messageRouter.patch('/:id/read', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('messages')
    .update({ read: true })
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});
