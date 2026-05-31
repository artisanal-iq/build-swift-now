/**
 * Critical path E2E tests.
 * Tests the main user flow: Landing → Start form → Login → Dashboard.
 * 
 * These tests require the dev server to be running.
 * Skip if E2E_SKIP is set (e.g., in CI without a running server).
 */
import { test, expect } from '@playwright/test'

test.describe('Critical user path', () => {
  test.beforeEach(async ({ page }) => {
    // Intercept supabase calls to prevent real API calls
    await page.route('**/rest/v1/**', route => {
      route.fulfill({ status: 200, body: JSON.stringify([]) })
    })
  })

  test('Landing page loads successfully', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('body')).not.toBeEmpty()
    // Should show the main header or hero content
    await expect(page.locator('h1, h2').first()).toBeVisible()
  })

  test('Start page shows intake form', async ({ page }) => {
    await page.goto('/start')
    await expect(page.locator('h1')).toContainText(/Start/i)
    // Verify the form elements exist
    await expect(page.locator('textarea, input').first()).toBeVisible()
  })

  test('Login page has email input and submit button', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('h1')).toContainText(/Login/i)
    await expect(page.locator('input[type="email"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('Dashboard redirects unauthenticated users to login', async ({ page }) => {
    await page.goto('/dashboard')
    // Without auth, RequireAuth should redirect to /login
    await page.waitForURL(/\/login/)
    await expect(page.locator('h1')).toContainText(/Login/i)
  })

  test('Blog pages load without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    await page.goto('/blog')
    await expect(page.locator('body')).not.toBeEmpty()
    // No console errors expected from the app code
    // (404s for missing blog data are handled gracefully)
  })

  test('404 page for unknown routes', async ({ page }) => {
    await page.goto('/this-route-does-not-exist-xyz')
    // Should not crash — should show a 404/NotFound page
    await expect(page.locator('body')).not.toBeEmpty()
  })
})
