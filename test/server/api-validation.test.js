import { describe, it, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { api, waitForReady, stopServer } from './setup.js'

before(async () => {
  await waitForReady()
})

after(async () => {
  await stopServer()
})

describe('API input validation', () => {
  // ── Clients ───────────────────────────────────────────────────
  describe('POST /api/clients', () => {
    it('rejects missing client_name', async () => {
      const { status, body } = await api('/clients', {
        method: 'POST',
        body: { client_email: 'test@example.com' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('client_name'))
    })

    it('rejects missing client_email', async () => {
      const { status, body } = await api('/clients', {
        method: 'POST',
        body: { client_name: 'Test' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('client_email'))
    })
  })

  describe('PATCH /api/clients/:id', () => {
    it('rejects empty update', async () => {
      const { status, body } = await api('/clients/00000000-0000-0000-0000-000000000000', {
        method: 'PATCH',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error)
    })
  })

  // ── Milestones ────────────────────────────────────────────────
  describe('POST /api/milestones', () => {
    it('rejects missing sprint_id', async () => {
      const { status, body } = await api('/milestones', {
        method: 'POST',
        body: { day: 1, title: 'Kickoff' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('sprint_id'))
    })

    it('rejects missing day', async () => {
      const { status, body } = await api('/milestones', {
        method: 'POST',
        body: { sprint_id: '1', title: 'Kickoff' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('day'))
    })

    it('rejects day below 0', async () => {
      const { status, body } = await api('/milestones', {
        method: 'POST',
        body: { sprint_id: '1', day: -1, title: 'Bad' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('day'))
    })

    it('rejects day above 14', async () => {
      const { status, body } = await api('/milestones', {
        method: 'POST',
        body: { sprint_id: '1', day: 99, title: 'Bad' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('day'))
    })
  })

  describe('PATCH /api/milestones/:id', () => {
    it('rejects invalid status', async () => {
      const { status, body } = await api('/milestones/00000000-0000-0000-0000-000000000000', {
        method: 'PATCH',
        body: { status: 'invalid_status' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('status'))
    })

    it('rejects empty update', async () => {
      const { status, body } = await api('/milestones/00000000-0000-0000-0000-000000000000', {
        method: 'PATCH',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error)
    })
  })

  // ── Requirements ─────────────────────────────────────────────
  describe('POST /api/requirements', () => {
    it('rejects missing sprint_build_id', async () => {
      const { status, body } = await api('/requirements', {
        method: 'POST',
        body: { title: 'Test' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('sprint_build_id'))
    })

    it('rejects missing title', async () => {
      const { status, body } = await api('/requirements', {
        method: 'POST',
        body: { sprint_build_id: '1' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('title'))
    })

    it('rejects invalid priority', async () => {
      const { status, body } = await api('/requirements', {
        method: 'POST',
        body: { sprint_build_id: '1', title: 'Test', priority: 'urgent' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('priority'))
    })
  })

  describe('PATCH /api/requirements/:id', () => {
    it('rejects invalid priority', async () => {
      const { status, body } = await api('/requirements/1', {
        method: 'PATCH',
        body: { priority: 'extreme' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('priority'))
    })

    it('rejects invalid status', async () => {
      const { status, body } = await api('/requirements/1', {
        method: 'PATCH',
        body: { status: 'unknown' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('status'))
    })

    it('rejects empty update', async () => {
      const { status, body } = await api('/requirements/1', {
        method: 'PATCH',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('No valid fields'))
    })
  })

  // ── Intake forms ─────────────────────────────────────────────
  describe('POST /api/intake-forms', () => {
    it('rejects missing required fields', async () => {
      const { status, body } = await api('/intake-forms', {
        method: 'POST',
        body: { full_name: 'Test' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('Missing required fields'))
    })

    it('rejects invalid has_designs', async () => {
      const { status, body } = await api('/intake-forms', {
        method: 'POST',
        body: {
          full_name: 'Test', email: 't@t.com', idea: 'App',
          target_users: 'U', timeline: '2w', budget: '2k',
          has_designs: 'invalid',
        },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('has_designs'))
    })

    it('rejects invalid pricing_plan_type', async () => {
      const { status, body } = await api('/intake-forms', {
        method: 'POST',
        body: {
          full_name: 'Test', email: 't@t.com', idea: 'App',
          target_users: 'U', timeline: '2w', budget: '2k',
          pricing_plan_type: 'invalid',
        },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('pricing_plan_type'))
    })
  })

  // ── Prequal forms ────────────────────────────────────────────
  describe('POST /api/prequal-forms', () => {
    it('rejects missing required fields', async () => {
      const { status, body } = await api('/prequal-forms', {
        method: 'POST',
        body: { idea: 'Test' },
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('Missing required fields'))
    })
  })

  // ── Projects ─────────────────────────────────────────────────
  describe('POST /api/projects/:id/milestones', () => {
    it('rejects missing milestones array', async () => {
      const { status, body } = await api('/projects/1/milestones', {
        method: 'POST',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('milestones'))
    })
  })

  describe('POST /api/projects/:id/payments', () => {
    it('rejects missing amount', async () => {
      const { status, body } = await api('/projects/1/payments', {
        method: 'POST',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('amount'))
    })
  })

  describe('POST /api/projects/:id/prd', () => {
    it('rejects missing content', async () => {
      const { status, body } = await api('/projects/1/prd', {
        method: 'POST',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('content'))
    })
  })

  describe('POST /api/projects/:id/requirements', () => {
    it('rejects missing title', async () => {
      const { status, body } = await api('/projects/1/requirements', {
        method: 'POST',
        body: {},
      })
      assert.equal(status, 400)
      assert.ok(body.error.includes('title'))
    })
  })
})
