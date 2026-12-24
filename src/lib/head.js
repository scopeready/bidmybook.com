// Builds the per-page <head> block. Shared by the prerenderer (HTML string)
// and the client (DOM updates on navigation), so both always agree.
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, OG_IMAGE } from './site'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function canonicalFor(path = '/') {
  const clean = path.split('#')[0].split('?')[0].replace(/\/+$/, '')
  return SITE_URL + (clean || '/')
}

export function normalizeHead(h = {}) {
  return {
    title: h.title || DEFAULT_TITLE,
    description: h.description || DEFAULT_DESCRIPTION,
    canonical: h.canonical || canonicalFor('/'),
    noindex: Boolean(h.noindex),
    type: h.type || 'website',
    jsonLd: h.jsonLd ? (Array.isArray(h.jsonLd) ? h.jsonLd : [h.jsonLd]) : [],
  }
}

export function pageGraph(jsonLd) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLd }).replace(/</g, '\\u003c')
}

export function buildHead(raw) {
  const h = normalizeHead(raw)
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<link rel="canonical" href="${esc(h.canonical)}" />`,
    `<meta name="robots" content="${h.noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large'}" />`,
    `<meta property="og:type" content="${esc(h.type)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${esc(h.canonical)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ]
  if (h.jsonLd.length) tags.push(`<script type="application/ld+json" id="page-ld">${pageGraph(h.jsonLd)}</script>`)
  return tags.join('\n')
}

// ── JSON-LD helpers ──
export const ORG_ID = SITE_URL + '/#organization'

export function breadcrumbLd(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: canonicalFor(path),
    })),
  }
}

export function faqLd(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
