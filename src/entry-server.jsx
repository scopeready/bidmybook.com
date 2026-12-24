// Build-time renderer. scripts/prerender.mjs calls render() once per route
// and writes the result to static HTML.
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { HeadContext, InitialData } from './components/ui'
import { buildHead } from './lib/head'
import { GUIDES } from './content/guides'
import { LISTINGS } from './lib/data'
import { LISTING_COLUMNS, rowToListing, sortListings, isReal, isOpen } from './lib/listings'
import { SITE_URL, PRICES, CONTACT_EMAIL } from './lib/site'
import { HOME_FAQS } from './pages/Home'
import { BASE_MULTIPLES } from './lib/valuation'
import { sourcesFor } from './content/guides'

export function render(url, data) {
  const head = {}
  const html = renderToString(
    <React.StrictMode>
      <HeadContext.Provider value={head}>
        <InitialData.Provider value={data}>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </InitialData.Provider>
      </HeadContext.Provider>
    </React.StrictMode>
  )
  return { html, head: buildHead(head), noindex: Boolean(head.noindex) }
}

export const defaultHead = () => buildHead({})
export { GUIDES, LISTINGS, LISTING_COLUMNS, rowToListing, sortListings, isReal, isOpen, SITE_URL, PRICES, CONTACT_EMAIL, HOME_FAQS, BASE_MULTIPLES, sourcesFor }
