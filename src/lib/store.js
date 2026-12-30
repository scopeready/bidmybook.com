// Data access layer: Supabase when reachable, build-time snapshot or example
// listings otherwise. Form submissions also keep a local copy for the dashboard.
import { restSelect, restInsert, hasBackend } from './supabase'
import { LISTINGS } from './data'
import { LISTING_COLUMNS, rowToListing, sortListings } from './listings'

const LS = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
  },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)) } catch { /* private mode */ } },
}

// The calculator remembers the renewal figure on this device, so the listing
// form can point out when the two don't agree.
export const rememberCalc = (v) => LS.set('bmb_calc', v)
export const recallCalc = () => LS.get('bmb_calc', null)

// ── Listings ──
// Snapshot embedded in prerendered pages, so first paint has data without a round trip.
export function getInitialListings() {
  if (typeof window !== 'undefined' && window.__BMB_DATA__ && Array.isArray(window.__BMB_DATA__.listings)) {
    return window.__BMB_DATA__.listings
  }
  return null
}

let listingsCache = null
export async function getListings() {
  if (listingsCache) return listingsCache
  if (hasBackend) {
    try {
      const data = await restSelect('bmb_listings', `select=${LISTING_COLUMNS}&status=in.(active,under_offer,sold)`)
      if (Array.isArray(data) && data.length > 0) {
        listingsCache = sortListings(data.map(rowToListing))
        return listingsCache
      }
    } catch { /* fall through */ }
  }
  listingsCache = getInitialListings() || sortListings(LISTINGS)
  return listingsCache
}

export async function getListing(id) {
  const all = await getListings()
  return all.find((l) => l.id === id) || null
}

// ── Submissions ──
async function submit(kind, payload, localKey) {
  let saved = false
  if (hasBackend) {
    try {
      await restInsert('bmb_submissions', { kind, payload })
      saved = true
    } catch { /* keep the local copy below */ }
  }
  const ok = saved || !hasBackend
  if (ok && localKey) {
    const items = LS.get(localKey, [])
    items.push({ ...payload, submittedAt: new Date().toISOString() })
    LS.set(localKey, items)
  }
  return { ok, saved }
}

export const submitListing = (payload) => submit('listing', payload, 'bmb_submissions')
export const submitContact = (payload) => submit('contact', payload, 'bmb_contacts')
export const submitValuationLead = (payload) => submit('valuation', payload, null)
export const submitBuyerAlert = (payload) => submit('buyer_alert', payload, 'bmb_alerts')

export function requestNda(listing, buyer) {
  const record = {
    listingId: listing.id, listingCode: listing.code, listingTitle: listing.title,
    buyer, status: 'pending', requestedAt: new Date().toISOString(),
  }
  return submit('nda_request', record, 'bmb_nda_requests')
}

export const getMySubmissions = () => LS.get('bmb_submissions', [])
export const getMyNdaRequests = () => LS.get('bmb_nda_requests', [])
export const getMyAlerts = () => LS.get('bmb_alerts', [])

// ── Saved listings ──
export function getSaved() { return LS.get('bmb_saved', []) }
export function toggleSaved(id) {
  const saved = getSaved()
  const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id]
  LS.set('bmb_saved', next)
  return next
}

// ── Lightweight account (profile stored locally; Supabase auth when configured) ──
export function getProfile() { return LS.get('bmb_profile', null) }
export function saveProfile(profile) { LS.set('bmb_profile', profile); return profile }
export function clearProfile() { LS.set('bmb_profile', null) }
