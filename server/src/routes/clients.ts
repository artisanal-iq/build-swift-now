import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';

export const clientRouter: Router = Router();

/**
 * GET /api/clients
 * List all clients (sprint_builds with their user_profiles).
 * Supports optional status filter via query param.
 */
clientRouter.get('/', async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;

  let query = supabaseAdmin
    .from('sprint_builds')
    .select(`
      *,
      user_profiles (*)
    `)
    .order('created_at', { ascending: false });

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/clients/:id
 * Get a single client (sprint_build) with all related data.
 */
clientRouter.get('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprint_builds')
    .select(`
      *,
      user_profiles (*),
      payments (*),
      prd_documents (*),
      sprint_milestones (*)
    `)
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Client not found' });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/clients
 * Create a new sprint_build (onboard a client).
 * Optionally also create or link a user_profile.
 */
clientRouter.post('/', async (req: Request, res: Response) => {
  const {
    client_name,
    client_email,
    status,
    scope,
    budget,
    user_id,       // optional: link to existing auth user
    full_name,     // optional: create user_profile with this name
  } = req.body;

  if (!client_name || !client_email) {
    res.status(400).json({ error: 'client_name and client_email are required' });
    return;
  }

  // Create the sprint_build
  const { data: sprintBuild, error: sbError } = await supabaseAdmin
    .from('sprint_builds')
    .insert([{
      client_name,
      client_email,
      status: status || 'onboarding',
      scope: scope || null,
      budget: budget || null,
    }])
    .select()
    .single();

  if (sbError) {
    res.status(400).json({ error: sbError.message });
    return;
  }

  // If user_id + full_name provided, also create/update user_profile
  if (user_id && full_name) {
    const { error: upError } = await supabaseAdmin
      .from('user_profiles')
      .upsert({
        user_id,
        full_name: full_name || client_name,
        email: client_email,
        sprint_build_id: sprintBuild.id,
        role: 'client',
      }, { onConflict: 'user_id' })
      .select()
      .single();

    if (upError) {
      // Don't fail the whole request, but log the error
      console.error('[clients] Failed to create user_profile:', upError.message);
    }
  }

  res.status(201).json({ success: true, data: sprintBuild });
});

/**
 * PATCH /api/clients/:id
 * Update a sprint_build record (status, scope, budget, payment flags, etc.).
 */
clientRouter.patch('/:id', async (req: Request, res: Response) => {
  const allowedFields = [
    'client_name',
    'client_email',
    'status',
    'scope',
    'budget',
    'deposit_paid',
    'day7_paid',
    'day14_paid',
    'started_at',
    'delivered_at',
  ];

  const updates: Record<string, unknown> = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'No valid fields to update' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('sprint_builds')
    .update(updates)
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
 * DELETE /api/clients/:id
 * Delete a sprint_build and cascaded records (admin only).
 */
clientRouter.delete('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprint_builds')
    .delete()
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});
