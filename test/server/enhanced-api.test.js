import { describe, it, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { api, waitForReady, stopServer } from './setup.js'

before(async () => {
  await waitForReady()
})

after(async () => {
  await stopServer()
})

describe('API integration — server responses', () => {
  describe('GET /api/health', () => {
    it('returns ok status with uptime and timestamp', async () => {
      const { status, body } = await api('/health')
      assert.equal(status, 200)
      assert.equal(body.status, 'ok')
      assert.ok(body.uptime !== undefined)
      assert.ok(body.timestamp)
    })
  })

  describe('GET /api/nonexistent', () => {
    it('returns 404 for unknown routes', async () => {
      const { status, body } = await api('/nonexistent')
      assert.equal(status, 404)
      assert.ok(body.error)
    })
  })

  describe('Supabase-dependent endpoints', () => {
    // These endpoints call Supabase which is not configured in test mode.
    // The server's graceful error handling should return a 500 with a clear message.

    const dbEndpoints = [
      { method: 'GET', path: '/clients' },
      { method: 'GET', path: '/projects' },
      { method: 'GET', path: '/milestones' },
      { method: 'GET', path: '/requirements' },
      { method: 'GET', path: '/intake-forms' },
      { method: 'GET', path: '/prequal-forms' },
      { method: 'GET', path: '/sprints' },
    ]

    for (const ep of dbEndpoints) {
      it(`${ep.method} ${ep.path} handles missing Supabase gracefully`, async () => {
        const { status, body } = await api(ep.path, { method: ep.method })
        // Should return 500 with error message — not crash
        assert.equal(status, 500)
        assert.ok(body.error)
      })
    }
  })

  describe('PATCH endpoints with no-cascade errors', () => {
    it('PATCH /api/sprints/:id is handled gracefully', async () => {
      const { status, body } = await api('/sprints/00000000-0000-0000-0000-000000000000', {
        method: 'PATCH',
        body: { status: 'active' },
      })
      // Without Supabase, should return 400 with error message
      assert.equal(status, 400)
      assert.ok(body.error)
    })
  })

  describe('DELETE endpoints are handled gracefully', () => {
    it('DELETE /api/requirements/:id is handled', async () => {
      const { status, body } = await api('/requirements/1', {
        method: 'DELETE',
      })
      assert.equal(status, 400)
      assert.ok(body.error)
    })
  })
})
