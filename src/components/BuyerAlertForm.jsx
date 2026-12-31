import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useToast, NpnLookup, Agree } from './ui'
import { submitBuyerAlert } from '../lib/store'
import { PRODUCT_TYPES } from '../lib/data'
import { CONTACT_EMAIL, PRICES, FOUNDING, TERMS_VERSION } from '../lib/site'
import { licenseProblem } from '../lib/validate'

const SIZES = ['Any size', 'Under $50K in annual commissions', '$50K to $150K', '$150K to $500K', '$500K+']

// Buyers register what they want to acquire. We email them when a matching
// book is listed, and sellers see that real demand exists.
export default function BuyerAlertForm({ preset = {}, compact = false, source = 'buyers-page' }) {
  const toast = useToast()
  const [f, setF] = useState({
    name: '', email: '', npn: '', states: preset.states || '',
    types: preset.types || [], size: SIZES[0], notes: '',
  })
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const toggleType = (key) => setF({ ...f, types: f.types.includes(key) ? f.types.filter((t) => t !== key) : [...f.types, key] })

  const send = async (e) => {
    e.preventDefault()
    if (!f.name || !f.email || !f.npn || !f.states) { toast('Please add your name, email, license number and target states.', 'error'); return }
    if (licenseProblem(f.npn)) { toast(licenseProblem(f.npn), 'error'); return }
    if (!agreed) { toast('Please tick the box to agree to the terms.', 'error'); return }
    setBusy(true)
    const res = await submitBuyerAlert({ ...f, source, listingCode: preset.listingCode || null, agreedTerms: TERMS_VERSION })
    setBusy(false)
    if (!res.ok) { toast(`We couldn't save that. Please try again, or email ${CONTACT_EMAIL}.`, 'error'); return }
    setDone(true)
  }

  if (done) {
    return (
      <div className="alert-form alert-done">
        <h3>You're on the buyer list.</h3>
        <p>We'll check your license, then email you at <strong>{f.email}</strong> when a book matching your criteria is listed. Being on the list is free. {FOUNDING.active ? `Introductions are free as well during the founding offer, until ${FOUNDING.listings} books are listed.` : `Buyer Access ($${PRICES.buyer} a month, cancel any time) starts only when you ask for an introduction to a seller.`}</p>
        <p style={{ marginTop: 10 }}><Link to="/guides/how-to-buy-a-book-of-business">Read the buyer's due diligence guide</Link> while you wait.</p>
      </div>
    )
  }

  return (
    <form className={`alert-form ${compact ? 'compact' : ''}`} onSubmit={send} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="ba-name">Full name <span className="req-star">*</span></label>
          <input id="ba-name" value={f.name} onChange={set('name')} autoComplete="name" />
        </div>
        <div className="form-group">
          <label htmlFor="ba-email">Email <span className="req-star">*</span></label>
          <input id="ba-email" type="email" value={f.email} onChange={set('email')} autoComplete="email" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="ba-npn">NPN or state license number <span className="req-star">*</span> <NpnLookup /></label>
          <input id="ba-npn" value={f.npn} onChange={set('npn')} placeholder="e.g. 12345678" aria-invalid={!!licenseProblem(f.npn)} />
          <span className="field-hint">The number, not the state. We check every buyer's license before making an introduction.</span>
          {licenseProblem(f.npn) && <span className="field-error" role="alert">{licenseProblem(f.npn)}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="ba-states">States you want to buy in <span className="req-star">*</span></label>
          <input id="ba-states" value={f.states} onChange={set('states')} placeholder="e.g. TX, OK, AR" />
        </div>
      </div>
      <div className="form-group">
        <label>Product lines</label>
        <div className="chip-row">
          {PRODUCT_TYPES.map((t) => (
            <button type="button" key={t.key} className={`filter-chip ${f.types.includes(t.key) ? 'active' : ''}`} aria-pressed={f.types.includes(t.key)} onClick={() => toggleType(t.key)}>{t.label}</button>
          ))}
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="ba-size">Book size</label>
          <select id="ba-size" value={f.size} onChange={set('size')}>{SIZES.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <div className="form-group">
          <label htmlFor="ba-notes">Anything else (optional)</label>
          <input id="ba-notes" value={f.notes} onChange={set('notes')} placeholder="Funding, timeline, carriers you're appointed with" />
        </div>
      </div>
      <Agree id="agree-buyer" checked={agreed} onChange={setAgreed} />
      <button className="btn btn-gold btn-block" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Add me to the buyer list'}</button>
      <p className="form-fine">Free. Your details go to BidMyBook only and are never shown publicly. See our <Link to="/privacy">privacy policy</Link>.</p>
    </form>
  )
}
