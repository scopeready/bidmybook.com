# BidMyBook.com

The marketplace for buying and selling Medicare & insurance books of business.
React + Vite single-page app with a Supabase backend, deployed on Vercel.

## Stack

- **Frontend:** React 18, React Router 6, Vite 5. No CSS framework — a custom
  design system in `src/styles.css` (ink `#0a0a0a` / gold `#c9962a`, Fraunces +
  Bebas Neue + DM Sans).
- **Backend:** Supabase (Postgres + RLS). Tables are prefixed `bmb_` and live in
  the shared project `irhtqwzazidnbhkayihl`:
  - `bmb_listings` — marketplace listings. Rows with status `active`,
    `under_offer`, or `sold` are publicly readable; everything else is hidden.
  - `bmb_submissions` — write-only inbox for everything the site collects:
    listing submissions (`kind='listing'`), NDA requests (`kind='nda_request'`),
    contact messages (`kind='contact'`), and valuation leads (`kind='valuation'`).
    Anonymous visitors can insert but never read.
- **Hosting:** Vercel. `vercel.json` 301-redirects the old SiteGround `.html`
  URLs to the new clean routes and rewrites everything else to the SPA.

## Pages

| Route | What it is |
|---|---|
| `/` | Homepage — hero, live listings, sold comps, buyer mandates, testimonials |
| `/listings` | Marketplace with working filters (type, state, commissions, retention), sort, and save-to-compare |
| `/listings/:id` | Listing detail — metric grid, market-context pricing vs. the valuation model, NDA-gated data room, document checklist, similar listings |
| `/sell` | 3-step listing wizard with listing-strength meter and live value estimate |
| `/valuation` | Free valuation calculator (the seller lead magnet) with email-report capture |
| `/pricing` | Seller Basic $99 / Seller Pro $299 / Buyer $79-mo, value stack, comparison table |
| `/how-it-works` | 4-step process, seller & buyer journeys, FAQ (with FAQ schema on the legacy static page) |
| `/resources` | Valuation guide, legal basics, HIPAA/CMS FAQ, templates, attorney directory, carrier transfer guide |
| `/about` | Story, mission, contact form, Terms / Privacy / Affiliate program |
| `/account`, `/dashboard` | Registration (seller/buyer roles) and a dashboard for listings, NDA requests, and saved books |

## Data flow

`src/lib/store.js` is the single data layer. With Supabase env vars present it
reads listings from `bmb_listings` and writes all form submissions to
`bmb_submissions`; without them (or if the fetch fails) it falls back to the
seed listings in `src/lib/data.js` and localStorage, so the site is never
broken. The valuation model lives in `src/lib/valuation.js` — multiples of
annual renewal commissions adjusted for retention, client age, and carrier
diversity.

## Develop & deploy

```bash
npm install
npm run dev        # local dev
npm run build      # production build to dist/
```

Env vars (already in `.env.production`; both values are public by design):

```
VITE_SUPABASE_URL=https://irhtqwzazidnbhkayihl.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
```

To review inbound leads/listings/NDA requests, open the Supabase dashboard →
Table Editor → `bmb_submissions`. To publish a submitted listing, insert a row
into `bmb_listings` with `status='active'` (the site picks it up immediately).

`legacy/` holds the original static SiteGround site for reference.
