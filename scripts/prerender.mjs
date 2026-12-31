// Renders every public route to static HTML after `vite build`, so search
// engines and AI crawlers (which do not run JavaScript) receive full pages.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { render, defaultHead, GUIDES, LISTINGS, LISTING_COLUMNS, rowToListing, sortListings, isReal, SITE_URL, PRICES, CONTACT_EMAIL, HOME_FAQS, BASE_MULTIPLES, sourcesFor } = ssr

function readEnv() {
  const env = { ...process.env }
  for (const f of ['.env.production', '.env']) {
    const p = path.join(root, f)
    if (!fs.existsSync(p)) continue
    for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m && !(m[1] in env)) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  return env
}

async function loadListings() {
  const env = readEnv()
  const url = env.VITE_SUPABASE_URL, key = env.VITE_SUPABASE_ANON_KEY
  if (url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/bmb_listings?select=${LISTING_COLUMNS}`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(8000),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const rows = await res.json()
      if (Array.isArray(rows) && rows.length) {
        console.log(`prerender: ${rows.length} listings from the database`)
        return sortListings(rows.map(rowToListing))
      }
    } catch (e) {
      console.warn(`prerender: database unavailable (${e.message}); using bundled examples`)
    }
  }
  return sortListings(LISTINGS)
}

const listings = await loadListings()
const data = { listings }
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const dataScript = `<script>window.__BMB_DATA__=${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

// Preload the two text fonts so the first paint uses them.
const assets = fs.readdirSync(path.join(dist, 'assets'))
const preload = ['dm-sans-latin-wght-normal', 'fraunces-latin-wght-normal']
  .map((n) => assets.find((f) => f.startsWith(n) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n')

function page({ head, html = '' }) {
  return template
    .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head)
    .replace('<!--preload-->', () => preload)
    .replace('<!--app-->', () => html)
    .replace('<!--data-->', () => dataScript)
}

function write(file, contents) {
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, contents)
}

const today = new Date().toISOString().slice(0, 10)
const routes = [
  { path: '/', priority: '1.0' },
  { path: '/listings', priority: '0.9' },
  { path: '/sell', priority: '0.9' },
  { path: '/buyers', priority: '0.8' },
  { path: '/valuation', priority: '0.9' },
  { path: '/statement-reader', priority: '0.8' },
  { path: '/pricing', priority: '0.8' },
  { path: '/how-it-works', priority: '0.8' },
  { path: '/guides', priority: '0.8' },
  ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, priority: '0.8', lastmod: g.updated })),
  { path: '/resources', priority: '0.6' },
  { path: '/about', priority: '0.5' },
  { path: '/affiliates', priority: '0.3' },
  { path: '/mutual-nda', priority: '0.5' },
  { path: '/terms', priority: '0.2' },
  { path: '/privacy', priority: '0.2' },
  { path: '/accessibility', priority: '0.2' },
  ...listings.map((l) => ({ path: `/listings/${l.id}`, priority: '0.7', lastmod: l.listedAt ? l.listedAt.slice(0, 10) : today })),
  { path: '/account' },
  { path: '/dashboard' },
]

const indexable = []
for (const r of routes) {
  const out = render(r.path, data)
  write(r.path === '/' ? 'index.html' : `${r.path.slice(1)}/index.html`, page(out))
  if (!out.noindex) indexable.push(r)
}
write('404.html', page(render('/page-not-found', data)))
// Listing URLs created after this build fall through to the shell and render in the browser.
write('app-shell.html', page({ head: defaultHead() }))

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((r) => `  <url><loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc><lastmod>${r.lastmod || today}</lastmod><priority>${r.priority || '0.5'}</priority></url>`).join('\n')}
</urlset>
`)

// llms.txt: a plain-text summary for AI assistants, generated from the same content as the pages.
const live = listings.filter(isReal)
const overview = `# BidMyBook

> BidMyBook (${SITE_URL}) is an online marketplace where licensed insurance agents list, value and sell books of business: Medicare Advantage, Medicare Supplement, life, annuity and P&C. Listings are anonymous, buyers' licenses are checked, both sides sign an NDA before documents are shared, and sellers pay a flat listing fee with no commission on the sale.

## Key facts

- BidMyBook is an independent business. Mailing address: 6760 Buckskin Ave, Las Vegas, NV 89108. Contact: hello@bidmybook.com.
- Seller Basic: $${PRICES.basic} one time (1 listing, 6 months). Seller Pro: $${PRICES.pro} one time (up to 3 listings, 12 months, shown first and emailed to matching buyers). Buyer Access: $${PRICES.buyer} per month, needed only to be introduced to a seller.
- BidMyBook takes no commission or success fee. Payment is collected after a listing is reviewed and approved.
- BidMyBook is a listing marketplace. It is not a broker, law firm, escrow agent or insurance agency, and it never collects client-level data. Its statement reader runs in the seller's browser and uploads nothing.
- Listings marked "Example listing" illustrate the format and are not for sale. Live listings right now: ${live.length}.
- Contact: ${CONTACT_EMAIL}

## Typical valuation multiples (of annual renewal commissions)

${Object.values(BASE_MULTIPLES).map((m) => `- ${m.label}: ${m.low.toFixed(1)}x to ${m.high.toFixed(1)}x. ${m.note}`).join('\n')}

These are ranges published by FMOs, advisors and trade publications, not appraisals. Sources are listed in the valuation guide.
`
const pagesList = `
## Main pages

- [Browse listings](${SITE_URL}/listings): books of business for sale
- [List your book](${SITE_URL}/sell): the seller listing form
- [Register as a buyer](${SITE_URL}/buyers): get alerts for matching books
- [Valuation calculator](${SITE_URL}/valuation): free estimate from renewal income, retention, client age and carrier count
- [Commission statement reader](${SITE_URL}/statement-reader): included with Seller Pro. Turns a seller's carrier statements into totals and a file with no client names, inside the browser
- [Pricing](${SITE_URL}/pricing): fees and what each plan includes
- [How it works](${SITE_URL}/how-it-works): the four stages of a sale
- [About and contact](${SITE_URL}/about)

## Guides

${GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`).join('\n')}
`
write('llms.txt', overview + pagesList)
write('llms-full.txt', overview + pagesList + `
## Common questions

${HOME_FAQS.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

${GUIDES.map((g) => `## ${g.title}

URL: ${SITE_URL}/guides/${g.slug}
Last reviewed: ${g.updated}

${g.answer}
${(g.faqs || []).map((f) => `\n### ${f.q}\n${f.a}`).join('\n')}${g.glossary ? '\n' + g.glossary.map(([t, d]) => `- **${t}**: ${d}`).join('\n') : ''}${sourcesFor(g).length ? '\n\nSources:\n' + sourcesFor(g).map(([label, href]) => `- ${label}: ${href}`).join('\n') : ''}`).join('\n\n')}
`)

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerender: ${routes.length} pages written, ${indexable.length} in sitemap, ${listings.filter(isReal).length} live listings`)
