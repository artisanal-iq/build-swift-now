import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_KEY || '';

// ── Lazy initialization ══════════════════════════════════════════
// We defer createClient() until first use so that the server can start
// and serve non-DB routes (health, 404) even when Supabase env vars
// are not configured. DB routes will return a clear connection error.

let _client: SupabaseClient | MockClient | null = null;



const NOT_CONFIGURED_RESULT = {
  data: null,
  error: {
    message: 'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_KEY environment variables.',
    details: '',
    hint: '',
    code: 'NOT_CONFIGURED',
  },
};

function getClient(): SupabaseClient | MockClient {
  if (!_client) {
    if (!supabaseUrl || !supabaseKey) {
      console.warn(
        '[supabase] NOT CONFIGURED — set SUPABASE_URL and SUPABASE_SERVICE_KEY. ' +
        'DB routes will return errors until configured.'
      );
      _client = createMockClient();
    } else {
      _client = createClient(supabaseUrl, supabaseKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
    }
  }
  return _client;
}

// ── Chainable query types ────────────────────────────────────────────

interface ChainableQuery<T> extends Promise<T> {
  select: (...args: unknown[]) => ChainableQuery<T>;
  insert: (...args: unknown[]) => ChainableQuery<T>;
  update: (...args: unknown[]) => ChainableQuery<T>;
  delete: (...args: unknown[]) => ChainableQuery<T>;
  eq: (...args: unknown[]) => ChainableQuery<T>;
  order: (...args: unknown[]) => ChainableQuery<T>;
  single: (...args: unknown[]) => ChainableQuery<T>;
  limit: (...args: unknown[]) => ChainableQuery<T>;
}

interface MockClient {
  from: (table: string) => ChainableQuery<typeof NOT_CONFIGURED_RESULT>;
  rpc: (fn: string) => ChainableQuery<typeof NOT_CONFIGURED_RESULT>;
  channel: (name: string) => { on: (event: string, callback?: () => void) => { subscribe: () => void } };
}

function notConfiguredPromise(): ChainableQuery<typeof NOT_CONFIGURED_RESULT> {
  const p = Promise.resolve(NOT_CONFIGURED_RESULT) as ChainableQuery<typeof NOT_CONFIGURED_RESULT>;
  p.select = () => notConfiguredPromise();
  p.insert = () => notConfiguredPromise();
  p.update = () => notConfiguredPromise();
  p.delete = () => notConfiguredPromise();
  p.eq = () => notConfiguredPromise();
  p.order = () => notConfiguredPromise();
  p.single = () => notConfiguredPromise();
  p.limit = () => notConfiguredPromise();
  return p;
}

function createMockClient(): MockClient {
  return {
    from: () => notConfiguredPromise(),
    rpc: () => notConfiguredPromise(),
    channel: () => ({ on: () => ({ subscribe: () => {} }) }),
  };
}

/**
 * Lazy-initialized Supabase admin client (service role).
 * If Supabase env vars are not configured, returns a mock client that
 * returns a clear error message from every query. The server will not
 * crash — all DB routes will gracefully report the missing config.
 * Never expose the service key to the frontend.
 */
export const supabaseAdmin: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = getClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});

/**
 * Create a Supabase client scoped to the user's session.
 * Use this when you have a verified auth token from the request.
 */
export function createSupabaseClient(accessToken: string): SupabaseClient {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      'Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_KEY environment variables.'
    );
  }
  return createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
