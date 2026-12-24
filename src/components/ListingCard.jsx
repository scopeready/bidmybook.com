import React from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './ui'
import { fmtMoney, fmtMult } from '../lib/valuation'

export default function ListingCard({ listing, saved, onToggleSave }) {
  const l = listing
  const isSold = l.status === 'sold'
  const mult = fmtMult(isSold ? l.soldPrice : l.price, l.commissions)

  return (
    <Link to={`/listings/${l.id}`} className={`card listing-card ${l.featured && !l.sample ? 'is-featured' : ''} ${l.sample ? 'is-sample' : ''}`}>
      {l.sample && <div className="sample-banner">Example listing</div>}
      {l.featured && !l.sample && <div className="featured-banner">Featured listing</div>}
      <div className="card-header">
        {onToggleSave && !isSold && !l.sample && (
          <button
            className={`save-btn ${saved ? 'saved' : ''}`}
            aria-label={saved ? 'Remove from saved' : 'Save listing'}
            aria-pressed={Boolean(saved)}
            onClick={(e) => { e.preventDefault(); onToggleSave(l.id) }}
          >{saved ? '★' : '☆'}</button>
        )}
        <div className="chd-top">
          <div>
            <div className="card-type">{l.typeLabel} · #{l.code}</div>
            <div className="card-name">{l.title}</div>
            <div className="card-location"><Icon name="pin" size={14} /> {l.region} · {l.clients} clients</div>
          </div>
          {l.status === 'under_offer' && <span className="badge badge-hot">Under offer</span>}
          {isSold && <span className="badge badge-sold">Sold</span>}
        </div>
      </div>
      <div className="card-body">
        <div className="metrics-grid">
          <div className="metric-box"><div className="ml">Annual renewals</div><div className="mv green">{fmtMoney(l.commissions)}</div></div>
          <div className="metric-box"><div className="ml">Retention</div><div className="mv">{l.retention}%</div></div>
          <div className="metric-box"><div className="ml">Clients</div><div className="mv">{l.clients}</div></div>
          <div className="metric-box"><div className="ml">{l.avgAge ? 'Avg client age' : 'Carriers'}</div><div className="mv">{l.avgAge ? `${l.avgAge} yrs` : l.carriers}</div></div>
        </div>
        <div className="card-footer">
          <div>
            <div className="asking-label">{isSold ? 'Sold for' : 'Asking price'}{mult ? ` · ${mult} renewals` : ''}</div>
            <div className={`asking-price ${isSold ? 'sold' : ''}`}>{isSold ? fmtMoney(l.soldPrice) : (l.price ? fmtMoney(l.price) : 'Offers invited')}</div>
          </div>
          {!isSold && <span className="nda-btn">{l.sample ? 'See example' : 'View listing'}</span>}
        </div>
      </div>
    </Link>
  )
}
