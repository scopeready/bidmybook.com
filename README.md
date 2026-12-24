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
| `src/lib/paidTool.js` | Opens the paid statement reader. Its engine is not in this repo; see below |
| `src/lib/store.js` | Data access (listings, form submissions, local dashboard state) |
| `vercel.json` | Redirects from the old site, 404 handling, cache and security headers |

## Database

- `bmb_listings`: public can read rows with status `active`, `under_offer` or
  `sold`, and only the non-contact columns. `sample = true` marks example
  listings, which are labeled on the site and excluded from search indexing.
- `bmb_submissions`: insert-only from the site. `kind` is one of `listing`,
  `nda_request`, `contact`, `valuation`, `buyer_alert`. Read it in the Supabase
  dashboard; set `handled = true` once dealt with.

## Private deal scoring

Every listing submission is scored inside the database the moment it arrives and
the result is saved to `bmb_book_scores` (owner only: row level security on, no
policies, no grants to the public key). The score is included in the owner's text
alert. To re-score a submission: `select public.bmb_score_submission('<submission id>');`
Market roll-up: `select * from public.bmb_market_summary;`
When a book sells, fill in `sold_price` and `sold_on` on its row so the model can
be checked against real prices. The scoring rules live in the database, not in
this repo.

## Paid tool: statement reader

`/statement-reader` is locked. The page is public, but the engine that reads
statements is stored in the `bmb_paid_tools` table and is only returned by the
`bmb_open_tool` function when given an active access code. Do not commit the
engine here: this repo may be public.

After a customer pays, run this in the Supabase SQL Editor and email them the
code it returns (it lasts 365 days):

```sql
select public.bmb_new_access('customer@example.com');
```

To turn a code off: `update public.bmb_access_codes set active = false where email = 'customer@example.com';`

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
