import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fmtMoney, fmtMult } from '../lib/valuation'

const BADGE_CLASS = { hot: 'badge-hot', new: 'badge-new', feat: 'badge-feat', ms: 'badge-ms', life: 'badge-life', sold: 'badge-sold' }

export default function ListingCard({ listing, saved, onToggleSave }) {
  const nav = useNavigate()
  const l = listing
  const isSold = l.status === 'sold'
  const mult = fmtMult(isSold ? l.soldPrice : l.price, l.commissions)

  return (
    <Link to={`/listings/${l.id}`} className={`card listing-card ${l.featured ? 'is-featured' : ''}`}>
      {l.featured && <div className="featured-banner">⭐ Featured Listing</div>}
      <div className="card-header">
        {onToggleSave && !isSold && (
          <button
            className={`save-btn ${saved ? 'saved' : ''}`}
            title={saved ? 'Remove from saved' : 'Save listing'}
            onClick={(e) => { e.preventDefault(); onToggleSave(l.id) }}
          >{saved ? '★' : '☆'}</button>
        )}
        <div className="chd-top">
          <div>
            <div className="card-type">{l.typeLabel} · #{l.code}</div>
            <div className="card-name">{l.title}</div>
            <div className="card-location">📍 {l.region} · {l.clients} Clients</div>
          </div>
          {l.badgeLabel && <span className={`badge ${BADGE_CLASS[l.badge] || 'badge-new'}`}>{l.badgeLabel}</span>}
        </div>
      </div>
      <div className="card-body">
        <div className="metrics-grid">
          <div className="metric-box"><div className="ml">Annual Comms</div><div className="mv green">{fmtMoney(l.commissions)}</div></div>
          <div className="metric-box"><div className="ml">Retention</div><div className="mv">{l.retention}%{l.retention >= 90 ? ' ✦' : ''}</div></div>
          <div className="metric-box"><div className="ml">Clients</div><div className="mv">{l.clients}</div></div>
          <div className="metric-box"><div className="ml">{l.avgAge ? 'Avg Client Age' : 'Carriers'}</div><div className="mv">{l.avgAge ? `${l.avgAge} yrs` : l.carriers}</div></div>
        </div>
        <div className="card-footer">
          <div>
            <div className="asking-label">{isSold ? 'Sold For' : 'Asking Price'}{mult ? ` · ${mult} comms` : ''}</div>
            <div className={`asking-price ${isSold ? 'sold' : ''}`}>{isSold ? fmtMoney(l.soldPrice) : (l.price ? fmtMoney(l.price) : 'Offers Invited')}</div>
          </div>
          {!isSold && (
            <button className="nda-btn" onClick={(e) => { e.preventDefault(); nav(`/listings/${l.id}#nda`) }}>
              Request NDA
            </button>
          )}
        </div>
      </div>
    </Link>
  )
}
