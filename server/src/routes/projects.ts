import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../lib/supabaseClient.js';
import { asyncHandler } from '../lib/asyncHandler.js';

export const projectRouter: Router = Router();

/**
 * GET /api/projects
 * List all projects (sprint_builds) with milestone/payment/prd counts.
 * Supports optional status filter via query param.
 */
projectRouter.get('/', async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;

  let query = supabaseAdmin
    .from('sprint_builds')
    .select(`
      *,
      sprint_milestones (id, status),
      payments (id, amount, milestone, status),
      prd_documents (id, version, published)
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

  // Enrich response with computed counts for dashboard cards
  const enriched = data?.map((project) => ({
    ...project,
    milestone_count: project.sprint_milestones?.length ?? 0,
    completed_milestones: project.sprint_milestones?.filter(
      (m: { status: string }) => m.status === 'completed'
    ).length ?? 0,
    payment_count: project.payments?.length ?? 0,
    total_paid: project.payments
      ?.filter((p: { status: string }) => p.status === 'succeeded')
      .reduce((sum: number, p: { amount: number }) => sum + p.amount, 0) ?? 0,
    prd_count: project.prd_documents?.length ?? 0,
  }));

  res.json({ success: true, data: enriched });
});

/**
 * GET /api/projects/:id
 * Get a single project with full details (milestones, payments, PRDs, messages).
 */
projectRouter.get('/:id', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprint_builds')
    .select(`
      *,
      sprint_milestones (*),
      payments (*),
      prd_documents (*),
      messages (*),
      file_uploads (*)
    `)
    .eq('id', req.params.id)
    .single();

  if (error) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }

  res.json({ success: true, data });
});

/**
 * PATCH /api/projects/:id
 * Update project-level fields (status, scope, budget, timeline).
 */
projectRouter.patch('/:id', async (req: Request, res: Response) => {
  const allowedFields = [
    'status',
    'scope',
    'budget',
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
 * GET /api/projects/:id/milestones
 * List milestones for a specific project.
 */
projectRouter.get('/:id/milestones', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('sprint_milestones')
    .select('*')
    .eq('sprint_id', req.params.id)
    .order('day', { ascending: true });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/projects/:id/milestones
 * Create milestones for a project (e.g., on project start, auto-generate Day 0–14).
 */
projectRouter.post('/:id/milestones', async (req: Request, res: Response) => {
  const milestones = req.body.milestones;

  if (!Array.isArray(milestones) || milestones.length === 0) {
    res.status(400).json({ error: 'milestones array is required' });
    return;
  }

  // Attach sprint_id to each milestone
  const records = milestones.map(
    (m: { day: number; title: string; description?: string }) => ({
      sprint_id: req.params.id,
      day: m.day,
      title: m.title,
      description: m.description || null,
      status: 'pending' as const,
    })
  );

  const { data, error } = await supabaseAdmin
    .from('sprint_milestones')
    .insert(records)
    .select();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
});

/**
 * GET /api/projects/:id/payments
 * List payments for a specific project.
 */
projectRouter.get('/:id/payments', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('payments')
    .select('*')
    .eq('sprint_build_id', req.params.id)
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/projects/:id/payments
 * Record a new payment for a project.
 */
projectRouter.post('/:id/payments', async (req: Request, res: Response) => {
  const { amount, milestone, provider, provider_payment_id } = req.body;

  if (!amount || !milestone) {
    res.status(400).json({ error: 'amount and milestone are required' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('payments')
    .insert([{
      sprint_build_id: req.params.id,
      amount,
      milestone,
      provider: provider || 'stripe',
      provider_payment_id: provider_payment_id || null,
      status: 'pending',
    }])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
});

/**
 * GET /api/projects/:id/prd
 * List PRD documents for a specific project.
 */
projectRouter.get('/:id/prd', async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('prd_documents')
    .select('*')
    .eq('sprint_build_id', req.params.id)
    .order('version', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * POST /api/projects/:id/prd
 * Create a new PRD document version for a project.
 */
projectRouter.post('/:id/prd', async (req: Request, res: Response) => {
  const { title, content } = req.body;

  if (!content) {
    res.status(400).json({ error: 'content is required' });
    return;
  }

  // Auto-increment version based on existing PRDs
  const { data: existing } = await supabaseAdmin
    .from('prd_documents')
    .select('version')
    .eq('sprint_build_id', req.params.id)
    .order('version', { ascending: false })
    .limit(1);

  const nextVersion = existing && existing.length > 0 ? existing[0].version + 1 : 1;

  const { data, error } = await supabaseAdmin
    .from('prd_documents')
    .insert([{
      sprint_build_id: req.params.id,
      title: title || 'Product Requirements Document',
      content,
      version: nextVersion,
    }])
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.status(201).json({ success: true, data });
});

/**
 * PATCH /api/projects/:id/prd/:prdId
 * Update a PRD document (e.g., publish, edit content).
 */
projectRouter.patch('/:id/prd/:prdId', async (req: Request, res: Response) => {
  const allowedFields = ['title', 'content', 'published'];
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
    .from('prd_documents')
    .update(updates)
    .eq('id', req.params.prdId)
    .eq('sprint_build_id', req.params.id)
    .select()
    .single();

  if (error) {
    res.status(400).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
});

/**
 * GET /api/projects/:id/requirements
 * List requirements for a project, ordered by sort_order then priority.
 */
projectRouter.get('/:id/requirements', asyncHandler(async (req: Request, res: Response) => {
  const { data, error } = await supabaseAdmin
    .from('project_requirements')
    .select('*')
    .eq('sprint_build_id', req.params.id)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }

  res.json({ success: true, data });
}));

/**
 * POST /api/projects/:id/requirements
 * Add a requirement to a project.
 */
projectRouter.post('/:id/requirements', asyncHandler(async (req: Request, res: Response) => {
  const { title, description, priority, sort_order } = req.body;

  if (!title) {
    res.status(400).json({ error: 'title is required' });
    return;
  }

  if (priority && !['low', 'medium', 'high', 'critical'].includes(priority)) {
    res.status(400).json({ error: 'priority must be one of: low, medium, high, critical' });
    return;
  }

  const { data, error } = await supabaseAdmin
    .from('project_requirements')
    .insert([{
      sprint_build_id: req.params.id,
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
