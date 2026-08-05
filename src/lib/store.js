// Data access layer: Supabase when configured, seed data + localStorage otherwise.
import { supabase, hasBackend } from './supabase'
import { LISTINGS } from './data'

const LS = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
  },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)) } catch { /* private mode */ } },
}

// ── Listings ──
function rowToListing(r) {
  return {
    id: r.slug || r.id, code: r.code, type: r.type, typeLabel: r.type_label,
    title: r.title, state: r.state, stateCode: r.state_code, region: r.region,
    clients: r.clients, commissions: Number(r.annual_commissions), retention: Number(r.retention),
    avgAge: r.avg_client_age, yearsInForce: Number(r.years_in_force), carriers: r.carriers,
    carrierMix: r.carrier_mix, planMix: r.plan_mix, trend: r.trend, geo: r.geo,
    transition: r.transition, partial: r.partial_sale, crossSell: r.cross_sell,
    price: r.asking_price ? Number(r.asking_price) : null, soldPrice: r.sold_price ? Number(r.sold_price) : null,
    status: r.status, featured: r.featured, badge: r.badge, badgeLabel: r.badge_label,
    listedDays: r.created_at ? Math.max(1, Math.round((Date.now() - new Date(r.created_at)) / 86400000)) : 1,
    summary: r.summary, docs: r.docs || [],
  }
}

const withTimeout = (promise, ms) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))])

let listingsCache = null
export async function getListings() {
  if (listingsCache) return listingsCache
  if (hasBackend) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('bmb_listings')
          .select('*')
          .in('status', ['active', 'under_offer', 'sold'])
          .order('featured', { ascending: false })
          .order('created_at', { ascending: false }),
        6000
      )
      if (!error && data && data.length > 0) {
        listingsCache = data.map(rowToListing)
        return listingsCache
      }
    } catch { /* fall through to seed */ }
  }
  listingsCache = LISTINGS
  return listingsCache
}

export async function getListing(id) {
  const all = await getListings()
  return all.find((l) => l.id === id) || null
}

// ── Listing submissions (seller wizard) ──
export async function submitListing(payload) {
  if (hasBackend) {
    try {
      const { error } = await withTimeout(supabase.from('bmb_submissions').insert([{ kind: 'listing', payload }]), 5000)
      if (!error) return { ok: true }
    } catch { /* fall through to local */ }
  }
  const subs = LS.get('bmb_submissions', [])
  subs.push({ ...payload, submittedAt: new Date().toISOString() })
  LS.set('bmb_submissions', subs)
  return { ok: true, local: !hasBackend }
}

export function getMySubmissions() {
  return LS.get('bmb_submissions', [])
}

// ── NDA requests ──
export async function requestNda(listing, buyer) {
  const record = {
    listingId: listing.id, listingCode: listing.code, listingTitle: listing.title,
    buyer, status: 'pending', requestedAt: new Date().toISOString(),
  }
  if (hasBackend) {
    try { await withTimeout(supabase.from('bmb_submissions').insert([{ kind: 'nda_request', payload: record }]), 5000) } catch { /* keep local copy */ }
  }
  const reqs = LS.get('bmb_nda_requests', [])
  reqs.push(record)
  LS.set('bmb_nda_requests', reqs)
  return { ok: true }
}

export function getMyNdaRequests() {
  return LS.get('bmb_nda_requests', [])
}

// ── Saved listings ──
export function getSaved() { return LS.get('bmb_saved', []) }
export function toggleSaved(id) {
  const saved = getSaved()
  const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id]
  LS.set('bmb_saved', next)
  return next
}

// ── Contact / leads ──
export async function submitContact(payload) {
  if (hasBackend) {
    try {
      const { error } = await withTimeout(supabase.from('bmb_submissions').insert([{ kind: 'contact', payload }]), 5000)
      if (!error) return { ok: true }
    } catch { /* fall through to local */ }
  }
  const msgs = LS.get('bmb_contacts', [])
  msgs.push({ ...payload, at: new Date().toISOString() })
  LS.set('bmb_contacts', msgs)
  return { ok: true, local: !hasBackend }
}

export async function submitValuationLead(payload) {
  if (hasBackend) {
    try {
      const { error } = await withTimeout(supabase.from('bmb_submissions').insert([{ kind: 'valuation', payload }]), 5000)
      if (!error) return { ok: true }
    } catch { /* fall through to local */ }
  }
  return { ok: true, local: true }
}

// ── Lightweight account (profile stored locally; Supabase auth when configured) ──
export function getProfile() { return LS.get('bmb_profile', null) }
export function saveProfile(profile) { LS.set('bmb_profile', profile); return profile }
export function clearProfile() { LS.set('bmb_profile', null) }
