// Pure listing helpers shared by the browser and the build-time prerenderer.

// Columns the public API may read. Seller contact details are never selected
// (and are not granted to the public role in the database either).
export const LISTING_COLUMNS = [
  'id', 'slug', 'code', 'type', 'type_label', 'title', 'state', 'state_code', 'region', 'clients',
  'annual_commissions', 'retention', 'avg_client_age', 'years_in_force', 'carriers', 'carrier_mix',
  'plan_mix', 'trend', 'geo', 'transition', 'partial_sale', 'cross_sell', 'summary', 'docs',
  'asking_price', 'sold_price', 'status', 'featured', 'sample', 'created_at',
].join(',')

// Older rows used dashes inside option values ("Yes — 60 days").
const tidy = (v) => (typeof v === 'string' ? v.replace(/\s+[—–]\s+/g, ', ') : v)

export function rowToListing(r) {
  return {
    id: r.slug || r.id, code: r.code, type: r.type, typeLabel: r.type_label,
    title: r.title, state: r.state, stateCode: r.state_code, region: r.region,
    clients: r.clients, commissions: Number(r.annual_commissions), retention: Number(r.retention),
    avgAge: r.avg_client_age, yearsInForce: r.years_in_force == null ? null : Number(r.years_in_force), carriers: r.carriers,
    carrierMix: r.carrier_mix, planMix: r.plan_mix, trend: r.trend, geo: r.geo,
    transition: tidy(r.transition), partial: tidy(r.partial_sale), crossSell: r.cross_sell,
    price: r.asking_price ? Number(r.asking_price) : null, soldPrice: r.sold_price ? Number(r.sold_price) : null,
    status: r.status, featured: Boolean(r.featured), sample: Boolean(r.sample),
    listedAt: r.created_at || null,
    summary: r.summary, docs: r.docs || [],
  }
}

export const isReal = (l) => !l.sample
export const isOpen = (l) => l.status === 'active' || l.status === 'under_offer'

// Real listings first, then featured, then newest.
export function sortListings(list) {
  return [...list].sort((a, b) =>
    (a.sample ? 1 : 0) - (b.sample ? 1 : 0) ||
    (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
    String(b.listedAt || '').localeCompare(String(a.listedAt || '')))
}
