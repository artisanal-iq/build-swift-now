import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..', '..')

describe('Frontend components — structure and exports', () => {
  const pages = [
    'src/pages/Index.tsx', 'src/pages/Start.tsx', 'src/pages/Call.tsx',
    'src/pages/Login.tsx', 'src/pages/Dashboard.tsx', 'src/pages/BlogIndex.tsx',
    'src/pages/BlogPost.tsx', 'src/pages/NotFound.tsx', 'src/pages/FAQ.tsx',
    'src/pages/Pricing.tsx', 'src/pages/HowItWorks.tsx',
  ]

  for (const page of pages) {
    it(`page exists: ${page}`, () => {
      assert.ok(existsSync(resolve(ROOT, page)), `Missing page: ${page}`)
    })

    it(`page exports default: ${page}`, () => {
      const content = readFileSync(resolve(ROOT, page), 'utf8')
      assert.ok(content.includes('export default'), `Page ${page} missing default export`)
    })
  }

  const components = [
    'src/components/SEO.tsx', 'src/components/RequireAuth.tsx',
    'src/components/SprintTracker.tsx', 'src/components/PRDViewer.tsx',
    'src/components/FileUploads.tsx', 'src/components/Messages.tsx',
    'src/components/SprintBuildsLanding.tsx', 'src/components/SiteHeader.tsx',
    'src/components/SiteFooter.tsx', 'src/components/BlogCard.tsx',
  ]

  const namedExportComponents = ['src/components/SiteHeader.tsx', 'src/components/SiteFooter.tsx', 'src/components/BlogCard.tsx']

  for (const comp of components) {
    it(`component exists: ${comp}`, () => {
      assert.ok(existsSync(resolve(ROOT, comp)), `Missing component: ${comp}`)
    })

    if (namedExportComponents.includes(comp)) {
      it(`component has named export: ${comp}`, () => {
        const content = readFileSync(resolve(ROOT, comp), 'utf8')
        assert.ok(content.includes('export'), `Component ${comp} missing any export`)
      })
    } else {
      it(`component exports default: ${comp}`, () => {
        const content = readFileSync(resolve(ROOT, comp), 'utf8')
        assert.ok(content.includes('export default'), `Component ${comp} missing default export`)
      })
    }
  }

  it('App.tsx has all expected route registrations', () => {
    const content = readFileSync(resolve(ROOT, 'src/App.tsx'), 'utf8')
    const expectedRoutes = ['/start', '/call', '/login', '/dashboard', '/blog', '/blog/:slug']
    for (const route of expectedRoutes) {
      assert.ok(content.includes(route), `Route ${route} not found in App.tsx`)
    }
  })

  it('AuthContext provides signIn, signOut, user, loading, role', () => {
    const content = readFileSync(resolve(ROOT, 'src/context/AuthContext.tsx'), 'utf8')
    assert.ok(content.includes('signIn'))
    assert.ok(content.includes('signOut'))
    assert.ok(content.includes('user'))
    assert.ok(content.includes('loading'))
    assert.ok(content.includes('role'))
  })

  it('RequireAuth guards dashboard routes', () => {
    const content = readFileSync(resolve(ROOT, 'src/components/RequireAuth.tsx'), 'utf8')
    assert.ok(content.includes('/login'))
    assert.ok(content.includes('Navigate'))
  })
})

describe('Utility lib tests', () => {
  it('cn utility has expected function signature', () => {
    const content = readFileSync(resolve(ROOT, 'src/lib/utils.ts'), 'utf8')
    assert.ok(content.includes('export function cn'))
    assert.ok(content.includes('twMerge'))
    assert.ok(content.includes('clsx'))
  })

  it('supabaseClient creates client with env vars', () => {
    const content = readFileSync(resolve(ROOT, 'src/lib/supabaseClient.ts'), 'utf8')
    assert.ok(content.includes('VITE_SUPABASE_URL'))
    assert.ok(content.includes('VITE_SUPABASE_ANON_KEY'))
    assert.ok(content.includes('createClient'))
  })

  it('server supabaseClient has mock/fallback for missing config', () => {
    const content = readFileSync(resolve(ROOT, 'server/src/lib/supabaseClient.ts'), 'utf8')
    assert.ok(content.includes('createMockClient') || content.includes('NOT_CONFIGURED'))
    assert.ok(content.includes('Proxy'))
  })
})
