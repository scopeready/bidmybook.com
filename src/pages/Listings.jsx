import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { getListings, getSaved, toggleSaved } from '../lib/store'
import { PRODUCT_TYPES } from '../lib/data'

const COMM_BANDS = [
  { key: 'any', label: 'Any Size', min: 0, max: Infinity },
  { key: 'u50', label: 'Under $50K', min: 0, max: 50000 },
  { key: '50-150', label: '$50K – $150K', min: 50000, max: 150000 },
  { key: '150-500', label: '$150K – $500K', min: 150000, max: 500000 },
  { key: '500+', label: '$500K+', min: 500000, max: Infinity },
]

const SORTS = [
  { key: 'newest', label: 'Newest First' },
  { key: 'comm-desc', label: 'Highest Commission' },
  { key: 'mult-asc', label: 'Lowest Multiple' },
  { key: 'ret-desc', label: 'Highest Retention' },
  { key: 'price-asc', label: 'Lowest Price' },
]

export default function Listings() {
  const [all, setAll] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [saved, setSaved] = useState(getSaved())
  const [chip, setChip] = useState('all')
  const [types, setTypes] = useState(new Set())
  const [states, setStates] = useState(new Set())
  const [comm, setComm] = useState('any')
  const [minRet, setMinRet] = useState(0)
  const [showSold, setShowSold] = useState(true)
  const [sort, setSort] = useState('newest')

  useEffect(() => { getListings().then((l) => { setAll(l); setLoaded(true) }) }, [])

  const allStates = useMemo(() => [...new Set(all.map((l) => l.state))].sort(), [all])

  const filtered = useMemo(() => {
    let out = all.filter((l) => {
      if (!showSold && l.status === 'sold') return false
      if (chip !== 'all' && l.type !== chip) return false
      if (types.size > 0 && !types.has(l.type)) return false
      if (states.size > 0 && !states.has(l.state)) return false
      const band = COMM_BANDS.find((b) => b.key === comm)
      if (band && (l.commissions < band.min || l.commissions >= band.max)) return false
      if (minRet > 0 && l.retention < minRet) return false
      return true
    })
    const mult = (l) => ((l.status === 'sold' ? l.soldPrice : l.price) || 0) / (l.commissions || 1)
    switch (sort) {
      case 'comm-desc': out.sort((a, b) => b.commissions - a.commissions); break
      case 'mult-asc': out.sort((a, b) => mult(a) - mult(b)); break
      case 'ret-desc': out.sort((a, b) => b.retention - a.retention); break
      case 'price-asc': out.sort((a, b) => ((a.price || a.soldPrice || 9e9) - (b.price || b.soldPrice || 9e9))); break
      default: out.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.listedDays - b.listedDays)
    }
    return out
  }, [all, chip, types, states, comm, minRet, showSold, sort])

  const activeCount = all.filter((l) => l.status !== 'sold').length

  const toggleSet = (set, val, setter) => {
    const next = new Set(set)
    next.has(val) ? next.delete(val) : next.add(val)
    setter(next)
  }

  return (
    <>
      <Seo
        title="Browse Books for Sale — BidMyBook"
        description="Browse anonymized Medicare and insurance books of business for sale. Filter by state, product type, commissions, retention, and multiple. Request NDA access with one click."
      />
      <div className="search-hero">
        <div className="search-hero-inner">
          <h1>Browse <em>{loaded ? activeCount : '…'}</em> Active Books</h1>
          <p>Anonymized listings with real metrics. Request NDA access with one click — full financials unlock after the seller approves.</p>
        </div>
      </div>

      <div className="results-bar">
        <div className="results-bar-inner">
          <p className="results-count">Showing <strong>{filtered.length} listing{filtered.length === 1 ? '' : 's'}</strong></p>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="filter-chips">
              <button className={`filter-chip ${chip === 'all' ? 'active' : ''}`} onClick={() => setChip('all')}>All</button>
              {PRODUCT_TYPES.filter((t) => t.key !== 'pnc').map((t) => (
                <button key={t.key} className={`filter-chip ${chip === t.key ? 'active' : ''}`} onClick={() => setChip(t.key)}>
                  {t.key === 'ms' ? 'Med Supp' : t.label}
                </button>
              ))}
            </div>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="listings-main">
        <div className="listings-layout">
          <aside className="filter-sidebar">
            <h3>Filter Listings</h3>
            <div className="filter-section">
              <h4>Product Type</h4>
              {PRODUCT_TYPES.map((t) => (
                <div className="checkbox-item" key={t.key}>
                  <input type="checkbox" id={`t-${t.key}`} checked={types.has(t.key)} onChange={() => toggleSet(types, t.key, setTypes)} />
                  <label htmlFor={`t-${t.key}`}>{t.label}</label>
                </div>
              ))}
            </div>
            <div className="filter-section">
              <h4>State</h4>
              {allStates.map((s) => (
                <div className="checkbox-item" key={s}>
                  <input type="checkbox" id={`s-${s}`} checked={states.has(s)} onChange={() => toggleSet(states, s, setStates)} />
                  <label htmlFor={`s-${s}`}>{s}</label>
                </div>
              ))}
            </div>
            <div className="filter-section">
              <h4>Annual Commissions</h4>
              {COMM_BANDS.map((b) => (
                <div className="checkbox-item" key={b.key}>
                  <input type="radio" name="comm" id={`c-${b.key}`} checked={comm === b.key} onChange={() => setComm(b.key)} />
                  <label htmlFor={`c-${b.key}`}>{b.label}</label>
                </div>
              ))}
            </div>
            <div className="filter-section">
              <h4>Minimum Retention</h4>
              {[0, 85, 90, 95].map((r) => (
                <div className="checkbox-item" key={r}>
                  <input type="radio" name="ret" id={`r-${r}`} checked={minRet === r} onChange={() => setMinRet(r)} />
                  <label htmlFor={`r-${r}`}>{r === 0 ? 'Any' : `${r}%+`}</label>
                </div>
              ))}
            </div>
            <div className="filter-section">
              <h4>Sold Comps</h4>
              <div className="checkbox-item">
                <input type="checkbox" id="show-sold" checked={showSold} onChange={() => setShowSold(!showSold)} />
                <label htmlFor="show-sold">Show sold listings</label>
              </div>
            </div>
            <div style={{ background: 'var(--ink)', borderRadius: 6, padding: '22px 20px', marginTop: 10 }}>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 17, fontWeight: 900, color: 'var(--white)', marginBottom: 8 }}>Not Sure What Your Book Is Worth?</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.45)', lineHeight: 1.6, marginBottom: 16 }}>Use our free valuation calculator — built specifically for Medicare and insurance books.</p>
              <Link to="/valuation" className="btn btn-gold btn-sm">Free Valuation →</Link>
            </div>
          </aside>

          <div>
            <div className="listings-grid">
              {filtered.map((l) => (
                <ListingCard key={l.id} listing={l} saved={saved.includes(l.id)} onToggleSave={(id) => setSaved(toggleSaved(id))} />
              ))}
              {loaded && filtered.length === 0 && (
                <div className="no-results">
                  <h3>No listings match those filters.</h3>
                  <p>Try widening your criteria — or <Link to="/account" style={{ color: 'var(--gold)' }}>create a buyer alert</Link> and we'll email you the moment a matching book is listed.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
