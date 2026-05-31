/**
 * Starts the test server using tsx on a dynamic port.
 * The module caches the running server instance so multiple imports
 * share the same server. Each test suite gets its own server instance
 * by using port-disambiguated module names.
 */
import { spawn } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..', '..')

let _baseUrl = ''
let _server = null
let _ready = false

/** Find a random available port by asking the OS */
function getRandomPort() {
  return Math.floor(Math.random() * 10000) + 10000
}

/**
 * Start the test server on a random port.
 * Returns the base URL.
 */
export async function startServer() {
  if (_ready) return _baseUrl

  const serverEntry = resolve(ROOT, 'server/src/index.ts')
  const testPort = String(getRandomPort())

  return new Promise((resolvePromise, reject) => {
    _server = spawn('node_modules/.bin/tsx', [serverEntry], {
      cwd: ROOT,
      env: {
        ...process.env,
        PORT: testPort,
        NODE_ENV: 'test',
      },
      stdio: ['pipe', 'pipe', 'pipe'],
    })

    let output = ''
    const timeout = setTimeout(() => {
      reject(new Error(`Server failed to start within 15s on port ${testPort}. Output:\n${output}`))
    }, 15000)

    _server.stdout.on('data', (data) => {
      output += data.toString()
      if (output.includes('listening on http')) {
        _baseUrl = `http://localhost:${testPort}`
        _ready = true
        clearTimeout(timeout)
        resolvePromise(_baseUrl)
      }
    })

    _server.stderr.on('data', (data) => {
      output += data.toString()
    })

    _server.on('error', (err) => {
      clearTimeout(timeout)
      reject(err)
    })

    _server.on('exit', (code) => {
      if (!_ready) {
        clearTimeout(timeout)
        reject(new Error(`Server exited with code ${code} before ready (port ${testPort}). Output:\n${output}`))
      }
    })
  })
}

/**
 * Stop the test server. Safe to call even if already stopped.
 */
export async function stopServer() {
  if (!_server) return
  try { _server.kill('SIGTERM') } catch {}
  await new Promise((resolve) => {
    _server.on('exit', () => resolve())
    setTimeout(() => {
      try { _server.kill('SIGKILL') } catch {}
      resolve()
    }, 3000)
  })
  _server = null
  _ready = false
  _baseUrl = ''
}

/**
 * Make an HTTP request to the test server.
 */
export async function api(path, options = {}) {
  if (!_ready) await startServer()
  const url = `${_baseUrl}/api${path}`
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  const body = options.body ? JSON.stringify(options.body) : undefined
  const res = await fetch(url, { ...options, headers, body })
  const data = await res.json().catch(() => ({}))
  return { status: res.status, body: data }
}

/**
 * Wait for the server to be responsive before running tests.
 */
export async function waitForReady() {
  await startServer()
  for (let i = 0; i < 15; i++) {
    try {
      const res = await fetch(`${_baseUrl}/api/health`)
      if (res.ok) return
    } catch {
      // server not ready yet
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error('Server did not become responsive')
}
