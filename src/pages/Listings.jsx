import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, useListings } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { getSaved, toggleSaved } from '../lib/store'
import { PRODUCT_TYPES } from '../lib/data'
import { isReal, isOpen } from '../lib/listings'
import { breadcrumbLd, canonicalFor } from '../lib/head'

const COMM_BANDS = [
  { key: 'any', label: 'Any size', min: 0, max: Infinity },
  { key: 'u50', label: 'Under $50K', min: 0, max: 50000 },
  { key: '50-150', label: '$50K to $150K', min: 50000, max: 150000 },
  { key: '150-500', label: '$150K to $500K', min: 150000, max: 500000 },
  { key: '500+', label: '$500K+', min: 500000, max: Infinity },
]

const SORTS = [
  { key: 'newest', label: 'Newest first' },
  { key: 'comm-desc', label: 'Highest renewals' },
  { key: 'mult-asc', label: 'Lowest multiple' },
  { key: 'ret-desc', label: 'Highest retention' },
  { key: 'price-asc', label: 'Lowest price' },
]

export default function Listings() {
  const { listings: all, loaded } = useListings()
  const [saved, setSaved] = useState([])
  const [types, setTypes] = useState(new Set())
  const [states, setStates] = useState(new Set())
  const [comm, setComm] = useState('any')
  const [minRet, setMinRet] = useState(0)
  const [sort, setSort] = useState('newest')
  useEffect(() => { setSaved(getSaved()) }, [])

  const allStates = useMemo(() => [...new Set(all.map((l) => l.state))].sort(), [all])
  const liveCount = all.filter((l) => isReal(l) && isOpen(l)).length

  const filtered = useMemo(() => {
    const band = COMM_BANDS.find((b) => b.key === comm)
    const out = all.filter((l) => {
      if (types.size > 0 && !types.has(l.type)) return false
      if (states.size > 0 && !states.has(l.state)) return false
      if (band && (l.commissions < band.min || l.commissions >= band.max)) return false
      if (minRet > 0 && l.retention < minRet) return false
      return true
    })
    const mult = (l) => ((l.status === 'sold' ? l.soldPrice : l.price) || 9e9) / (l.commissions || 1)
    switch (sort) {
      case 'comm-desc': out.sort((a, b) => b.commissions - a.commissions); break
      case 'mult-asc': out.sort((a, b) => mult(a) - mult(b)); break
      case 'ret-desc': out.sort((a, b) => b.retention - a.retention); break
      case 'price-asc': out.sort((a, b) => ((a.price || a.soldPrice || 9e9) - (b.price || b.soldPrice || 9e9))); break
      default: break // store order: real first, featured, newest
    }
    return out
  }, [all, types, states, comm, minRet, sort])

  const real = filtered.filter(isReal)
  const examples = filtered.filter((l) => l.sample)

  const toggleSet = (set, val, setter) => {
    const next = new Set(set)
    next.has(val) ? next.delete(val) : next.add(val)
    setter(next)
  }
  const card = (l) => <ListingCard key={l.id} listing={l} saved={saved.includes(l.id)} onToggleSave={(id) => setSaved(toggleSaved(id))} />

  const itemList = all.filter((l) => isReal(l) && isOpen(l)).map((l, i) => ({
    '@type': 'ListItem', position: i + 1, name: l.title, url: canonicalFor(`/listings/${l.id}`),
  }))

  return (
    <>
      <Seo
        title="Insurance Books of Business for Sale | BidMyBook"
        description="Browse Medicare Advantage, Medicare Supplement, life and P&C books of business for sale. Each listing shows renewal income, retention and the asking multiple."
        jsonLd={[
          breadcrumbLd([['Home', '/'], ['Listings', '/listings']]),
          ...(itemList.length ? [{ '@type': 'ItemList', name: 'Books of business for sale', itemListElement: itemList }] : []),
        ]}
      />
      <div className="search-hero">
        <div className="search-hero-inner">
          <h1>Books of business <em>for sale</em></h1>
          <p>
            {liveCount > 0
              ? `${liveCount} live listing${liveCount === 1 ? '' : 's'}. Each one shows renewal income, retention, client count and the asking multiple. A seller's identity is shared only with a buyer that seller approves.`
              : "Every listing shows renewal income, retention, client count and the asking multiple. A seller's identity is shared only with a buyer that seller approves."}
          </p>
        </div>
      </div>

      <div className="results-bar">
        <div className="results-bar-inner">
          <p className="results-count"><strong>{real.length}</strong> live listing{real.length === 1 ? '' : 's'}{examples.length > 0 ? <> · {examples.length} example{examples.length === 1 ? '' : 's'}</> : null}</p>
          <label className="sort-wrap">
            <span className="sr-only">Sort listings</span>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="listings-main">
        <div className="listings-layout">
          <aside className="filter-sidebar" aria-label="Filter listings">
            <h2 className="fs-title">Filter</h2>
            <fieldset className="filter-section">
              <legend>Product type</legend>
              {PRODUCT_TYPES.map((t) => (
                <div className="checkbox-item" key={t.key}>
                  <input type="checkbox" id={`t-${t.key}`} checked={types.has(t.key)} onChange={() => toggleSet(types, t.key, setTypes)} />
                  <label htmlFor={`t-${t.key}`}>{t.label}</label>
                </div>
              ))}
            </fieldset>
            <fieldset className="filter-section">
              <legend>State</legend>
              {allStates.map((s) => (
                <div className="checkbox-item" key={s}>
                  <input type="checkbox" id={`s-${s}`} checked={states.has(s)} onChange={() => toggleSet(states, s, setStates)} />
                  <label htmlFor={`s-${s}`}>{s}</label>
                </div>
              ))}
              <p className="filter-note">Only states with a book listed appear here. Buyers and sellers in every state can use BidMyBook. <Link to="/buyers">Get an email when a book is listed in your state</Link>.</p>
            </fieldset>
            <fieldset className="filter-section">
              <legend>Annual renewal commissions</legend>
              {COMM_BANDS.map((b) => (
                <div className="checkbox-item" key={b.key}>
                  <input type="radio" name="comm" id={`c-${b.key}`} checked={comm === b.key} onChange={() => setComm(b.key)} />
                  <label htmlFor={`c-${b.key}`}>{b.label}</label>
                </div>
              ))}
            </fieldset>
            <fieldset className="filter-section">
              <legend>Minimum retention</legend>
              {[0, 85, 90, 95].map((r) => (
                <div className="checkbox-item" key={r}>
                  <input type="radio" name="ret" id={`r-${r}`} checked={minRet === r} onChange={() => setMinRet(r)} />
                  <label htmlFor={`r-${r}`}>{r === 0 ? 'Any' : `${r}%+`}</label>
                </div>
              ))}
            </fieldset>
            <div className="side-promo">
              <div className="sp-title">Selling a book?</div>
              <p>Get a free estimate based on published multiples for your product line.</p>
              <Link to="/valuation" className="btn btn-gold btn-sm">Estimate my book's value</Link>
            </div>
          </aside>

          <div>
            {loaded && liveCount === 0 && (
              <div className="notice-card">
                <h2>No books are live right now.</h2>
                <p>We're a new marketplace and every listing is reviewed before it's published. Register what you're looking for and we'll email you as soon as a matching book goes live.</p>
                <div className="notice-actions">
                  <Link to="/buyers" className="btn btn-gold btn-sm">Get listing alerts</Link>
                  <Link to="/sell" className="btn btn-outline-dark btn-sm">List a book</Link>
                </div>
              </div>
            )}

            {real.length > 0 && (
              <>
                <h2 className="group-head">Live listings</h2>
                <div className="listings-grid">{real.map(card)}</div>
              </>
            )}
            {loaded && liveCount > 0 && real.length === 0 && (
              <div className="no-results">
                <h3>No live listings match those filters.</h3>
                <p>Widen your criteria, or <Link to="/buyers">register a buyer alert</Link> and we'll email you when a matching book is listed.</p>
              </div>
            )}

            {examples.length > 0 && (
              <>
                <h2 className="group-head" style={{ marginTop: real.length > 0 || liveCount === 0 ? 44 : 0 }}>Example listings</h2>
                <p className="group-sub">Illustrations of the listing format, not books for sale. They show the level of detail a real listing carries.</p>
                <div className="listings-grid">{examples.map(card)}</div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
