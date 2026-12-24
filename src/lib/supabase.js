// Listings and form submissions use plain REST calls, which keeps the Supabase
// client library out of the bundle on every page except sign-in.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const hasBackend = Boolean(url && key)

const headers = () => ({ apikey: key, Authorization: `Bearer ${key}` })
const timeout = (ms) => (typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined)

export async function restSelect(table, query, ms = 8000) {
  const res = await fetch(`${url}/rest/v1/${table}?${query}`, { headers: headers(), signal: timeout(ms) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export async function restInsert(table, row, ms = 10000) {
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: { ...headers(), 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
    signal: timeout(ms),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}

export async function rpc(fn, args, ms = 15000) {
  const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: 'POST', headers: { ...headers(), 'Content-Type': 'application/json' }, body: JSON.stringify(args), signal: timeout(ms),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

// Auth only: loaded on demand.
let client = null
export async function getSupabase() {
  if (!hasBackend || typeof window === 'undefined') return null
  if (!client) client = import('@supabase/supabase-js').then(({ createClient }) => createClient(url, key))
  return client
}
