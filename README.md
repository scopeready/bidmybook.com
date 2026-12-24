# BidMyBook

Marketplace site for buying and selling insurance books of business (www.bidmybook.com).

## Stack

- React 18 + Vite 5, react-router 6
- Supabase (Postgres + auth) for listings and form submissions
- Deployed on Vercel from `scopeready/bidmybook.com` (`main` auto-deploys)

## How the build works

`npm run build` does three things:

1. `vite build` produces the client bundle in `dist/`.
2. `vite build --ssr src/entry-server.jsx` produces a Node bundle of the app.
3. `scripts/prerender.mjs` renders every public route to static HTML, so search
   engines and AI crawlers (which do not run JavaScript) receive full pages. It
   also writes `sitemap.xml`, `llms.txt`, `llms-full.txt`, `404.html` and
   `app-shell.html`.

Listings are read from Supabase at build time and embedded in each page. The
browser refreshes them after load. If the database is unreachable the build
falls back to the example listings in `src/lib/data.js`.

**Publishing a new listing:** set its row to `status = 'active'` and
`sample = false` in `bmb_listings`, then redeploy (Vercel > Deployments >
Redeploy) so the listing gets its own prerendered page and sitemap entry. Until
then it still appears on the site, rendered in the browser.

## Where things live

| Path | What |
| --- | --- |
| `src/pages/` | One file per route |
| `src/content/guides.jsx` | The long-form guides, with sources and review dates |
| `src/components/ui.jsx` | Shared pieces: `Seo`, `Faq`, `Icon`, `Modal`, toasts |
| `src/lib/site.js` | Site name, contact email, prices |
| `src/lib/head.js` | Per-page title, meta and JSON-LD helpers |
| `src/lib/valuation.js` | Multiples used by the calculator |
| `src/lib/statements.js` | Reads commission statements for `/statement-reader`. Runs only in the browser; never send its rows anywhere |
| `src/lib/store.js` | Data access (listings, form submissions, local dashboard state) |
| `vercel.json` | Redirects from the old site, 404 handling, cache and security headers |

## Database

- `bmb_listings`: public can read rows with status `active`, `under_offer` or
  `sold`, and only the non-contact columns. `sample = true` marks example
  listings, which are labeled on the site and excluded from search indexing.
- `bmb_submissions`: insert-only from the site. `kind` is one of `listing`,
  `nda_request`, `contact`, `valuation`, `buyer_alert`. Read it in the Supabase
  dashboard; set `handled = true` once dealt with.

## Local development

```
npm install
npm run dev      # client-rendered dev server
npm run build    # full production build with prerendering
```

## Editing content

- Prices and contact email: `src/lib/site.js`
- Guides: `src/content/guides.jsx` (update the `updated` date when you revise one)
- Valuation ranges: `src/lib/valuation.js` (keep them in line with the cited sources)
