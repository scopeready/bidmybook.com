import React, { useEffect, useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { Seo, Modal, useToast } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { getListing, getListings, requestNda, getMyNdaRequests, getProfile } from '../lib/store'
import { fmtMoney, fmtMult, estimateValue, BASE_MULTIPLES } from '../lib/valuation'

export default function ListingDetail() {
  const { id } = useParams()
  const { hash } = useLocation()
  const toast = useToast()
  const [listing, setListing] = useState(null)
  const [similar, setSimilar] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [ndaOpen, setNdaOpen] = useState(false)
  const [requested, setRequested] = useState(false)
  const profile = getProfile()
  const [form, setForm] = useState({
    name: profile ? `${profile.firstName || ''} ${profile.lastName || ''}`.trim() : '',
    email: profile?.email || '', license: profile?.license || '', state: profile?.licenseState || '', message: '',
  })

  useEffect(() => {
    getListing(id).then((l) => {
      setListing(l); setLoaded(true)
      if (l) getListings().then((all) => setSimilar(all.filter((x) => x.id !== l.id && x.status !== 'sold' && (x.type === l.type || x.state === l.state)).slice(0, 3)))
    })
    setRequested(getMyNdaRequests().some((r) => r.listingId === id))
  }, [id])

  useEffect(() => {
    if (hash === '#nda' && listing && listing.status !== 'sold' && !requested) setNdaOpen(true)
  }, [hash, listing, requested])

  if (loaded && !listing) {
    return (
      <div className="dash" style={{ textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Fraunces, serif', marginBottom: 12 }}>Listing not found</h1>
        <p style={{ color: 'var(--slate)', marginBottom: 24 }}>This listing may have been sold or removed.</p>
        <Link to="/listings" className="btn btn-gold">Browse Active Listings →</Link>
      </div>
    )
  }
  if (!listing) return <div style={{ minHeight: '60vh' }} />

  const l = listing
  const isSold = l.status === 'sold'
  const mult = fmtMult(isSold ? l.soldPrice : l.price, l.commissions)
  const est = estimateValue({ type: l.type, commissions: l.commissions, retention: l.retention, avgAge: l.avgAge, carriers: l.carriers })
  const base = BASE_MULTIPLES[l.type] || BASE_MULTIPLES.multi

  const submitNda = async () => {
    if (!form.name || !form.email || !form.license) { toast('Please fill in your name, email, and license number.', 'error'); return }
    await requestNda(l, form)
    setRequested(true)
    setNdaOpen(false)
    toast('✓ NDA request sent. The seller will review your profile — you\'ll be notified by email when they approve.')
  }

  return (
    <>
      <Seo title={`${l.title} — #${l.code} | BidMyBook`} description={l.summary} />

      <div className="detail-hero">
        <div className="detail-hero-inner">
          <div className="detail-crumb"><Link to="/listings">← All Listings</Link> · {l.typeLabel} · Listing #{l.code}</div>
          <div className="detail-top">
            <div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-new">{l.typeLabel}</span>
                {l.status === 'under_offer' && <span className="badge badge-hot">Under Offer</span>}
                {isSold && <span className="badge badge-sold">Sold</span>}
                {l.retention >= 90 && !isSold && <span className="badge badge-feat">✦ {l.retention}% Retention</span>}
                {l.featured && <span className="badge badge-new">⭐ Featured</span>}
              </div>
              <h1 className="detail-title">{l.title}</h1>
              <div className="detail-loc">📍 {l.region}, {l.state} · {l.clients} clients · Listed {l.listedDays} day{l.listedDays === 1 ? '' : 's'} ago</div>
            </div>
            <div className="detail-price-box">
              <div className="dp-label">{isSold ? 'Sold For' : 'Asking Price'}</div>
              <div className="dp-price">{isSold ? fmtMoney(l.soldPrice) : (l.price ? fmtMoney(l.price) : 'Offers Invited')}</div>
              {mult && <div className="dp-mult">{mult} annual renewal commissions</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div>
          {/* METRICS */}
          <div className="detail-section">
            <h2>Book Metrics</h2>
            <div className="detail-metrics">
              <div className="detail-metric"><div className="dm-l">Annual Renewal Comms</div><div className="dm-v green">{fmtMoney(l.commissions)}</div></div>
              <div className="detail-metric"><div className="dm-l">Retention Rate</div><div className="dm-v">{l.retention}%</div></div>
              <div className="detail-metric"><div className="dm-l">Active Clients</div><div className="dm-v">{l.clients}</div></div>
              {l.avgAge && <div className="detail-metric"><div className="dm-l">Avg Client Age</div><div className="dm-v">{l.avgAge} yrs</div></div>}
              {l.yearsInForce && <div className="detail-metric"><div className="dm-l">Avg Years In Force</div><div className="dm-v">{l.yearsInForce}</div></div>}
              {l.carriers && <div className="detail-metric"><div className="dm-l">Carriers</div><div className="dm-v">{l.carriers}</div></div>}
            </div>
          </div>

          {/* OVERVIEW */}
          <div className="detail-section detail-prose">
            <h2>Overview</h2>
            <p>{l.summary}</p>
            {!isSold && (
              <>
                {l.planMix && <p><strong>Product mix:</strong> {l.planMix}</p>}
                {l.trend && <p><strong>3-year commission trend:</strong> {l.trend}. <strong>Geography:</strong> {l.geo}.</p>}
                {l.transition && <p><strong>Transition support:</strong> {l.transition}. <strong>Partial sale:</strong> {l.partial}.</p>}
                {l.crossSell && <p><strong>Upside:</strong> {l.crossSell}</p>}
              </>
            )}
          </div>

          {/* MARKET CONTEXT */}
          {!isSold && est && (
            <div className="detail-section">
              <h2>Market Context</h2>
              <p style={{ fontSize: 14.5, color: 'var(--slate)', lineHeight: 1.75, marginBottom: 18 }}>
                {base.label} books typically trade at <strong style={{ color: 'var(--ink)' }}>{base.low}× – {base.high}×</strong> annual renewal commissions.
                Adjusted for this book's retention{l.avgAge ? ', client age' : ''} and carrier mix, our model estimates a fair range of:
              </p>
              <div style={{ background: 'var(--ink)', borderRadius: 6, padding: '22px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                <div>
                  <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 4 }}>Model Estimate</div>
                  <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 900, color: 'var(--white)' }}>{fmtMoney(est.low)} – {fmtMoney(est.high)}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', marginTop: 2 }}>{est.multLow.toFixed(1)}× – {est.multHigh.toFixed(1)}× annual commissions</div>
                </div>
                {l.price && (
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginBottom: 4 }}>Asking</div>
                    <div style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 900, color: l.price <= est.high ? 'var(--green2)' : 'var(--gold2)' }}>{fmtMoney(l.price)}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', marginTop: 2 }}>{l.price <= est.high ? '✓ Within model range' : 'Above model range'}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* NDA-GATED */}
          {!isSold && (
            <div className="detail-section locked-section" id="nda">
              <h2>Full Financials & Data Room</h2>
              <div className="locked-blur">
                <div className="detail-metrics" style={{ marginBottom: 18 }}>
                  <div className="detail-metric"><div className="dm-l">Carrier Breakdown</div><div className="dm-v">████████</div></div>
                  <div className="detail-metric"><div className="dm-l">Commission Statements</div><div className="dm-v">████████</div></div>
                  <div className="detail-metric"><div className="dm-l">Seller Identity</div><div className="dm-v">████████</div></div>
                </div>
                <p style={{ color: 'var(--slate)', fontSize: 14 }}>Carrier names and writing numbers, 3-year commission statements, client demographics, renewal schedule, seller contact information…</p>
              </div>
              <div className="locked-overlay">
                <div className="lo-icon">🔒</div>
                <h4>{requested ? 'NDA Request Pending' : 'Unlocked After NDA'}</h4>
                <p>
                  {requested
                    ? 'Your request has been sent to the seller. Once they approve, the full data room unlocks and you\'ll be notified by email.'
                    : 'The seller reviews every request personally. Once your NDA is signed and approved, this entire section unlocks — including the documents below.'}
                </p>
                {!requested && <button className="btn btn-gold" onClick={() => setNdaOpen(true)}>Request NDA Access →</button>}
                {requested && <span className="status-pill pending">Pending Seller Approval</span>}
              </div>
            </div>
          )}

          {/* DATA ROOM INDEX */}
          {!isSold && l.docs && l.docs.length > 0 && (
            <div className="detail-section">
              <h2>What's in the Data Room</h2>
              <p style={{ fontSize: 14, color: 'var(--slate)', marginBottom: 16, lineHeight: 1.7 }}>
                This seller has prepared the following documents. Contents unlock after NDA approval — the checklist itself tells you this is a serious, organized seller.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
                {l.docs.map((d) => (
                  <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: 4, padding: '12px 16px', fontSize: 13.5, color: 'var(--slate)' }}>
                    <span style={{ color: 'var(--green)', fontWeight: 800 }}>✓</span> {d} <span style={{ marginLeft: 'auto', opacity: .45 }}>🔒</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isSold && (
            <div className="detail-section detail-prose">
              <h2>This Book Has Sold</h2>
              <p>This listing closed at <strong>{fmtMoney(l.soldPrice)}</strong>{mult ? <> — <strong>{mult}</strong> annual renewal commissions</> : null}. We keep sold listings public so sellers can see real multiples paid on this marketplace.</p>
              <p><Link to="/valuation" style={{ color: 'var(--gold)', fontWeight: 700 }}>Get a free estimate for your own book →</Link></p>
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="detail-side">
          {!isSold && (
            <div className="side-card" style={{ borderTop: '4px solid var(--gold)' }}>
              <h4>Interested in This Book?</h4>
              <p style={{ fontSize: 13.5, color: 'var(--slate)', lineHeight: 1.65, marginBottom: 16 }}>
                Request NDA access — it takes 2 minutes and the seller sees your verified profile before approving.
              </p>
              {requested
                ? <div className="status-pill pending" style={{ display: 'inline-block' }}>NDA Pending Approval</div>
                : <button className="btn btn-gold btn-block" onClick={() => setNdaOpen(true)}>Request NDA Access →</button>}
              <div className="trust-strip">
                <span className="trust-chip">🔒 HIPAA-Safe Workflow</span>
                <span className="trust-chip">✓ License Verified</span>
                <span className="trust-chip">📋 APA Included</span>
              </div>
            </div>
          )}
          <div className="side-card">
            <h4>Listing Facts</h4>
            <div className="sc-row"><span>Listing ID</span><strong>#{l.code}</strong></div>
            <div className="sc-row"><span>Product</span><strong>{l.typeLabel}</strong></div>
            <div className="sc-row"><span>State</span><strong>{l.state}</strong></div>
            {mult && <div className="sc-row"><span>Multiple</span><strong>{mult} comms</strong></div>}
            <div className="sc-row"><span>Status</span><strong style={{ textTransform: 'capitalize' }}>{l.status.replace('_', ' ')}</strong></div>
            {!isSold && <div className="sc-row"><span>Partial Sale</span><strong>{l.partial?.startsWith('Yes') ? 'Considered' : 'Full book'}</strong></div>}
          </div>
          <div className="side-card">
            <h4>How Buying Works</h4>
            <ul className="side-steps">
              <li><span className="ss-n">1</span> Verify your insurance license (24 hrs)</li>
              <li><span className="ss-n">2</span> Request NDA — seller reviews your profile</li>
              <li><span className="ss-n">3</span> Full financials + data room unlock</li>
              <li><span className="ss-n">4</span> Make your offer & close with APA template</li>
            </ul>
            <Link to="/how-it-works" style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 700, textDecoration: 'none' }}>Full process →</Link>
          </div>
        </div>
      </div>

      {/* SIMILAR */}
      {similar.length > 0 && (
        <section className="section-sm cream-section" style={{ paddingBottom: 90 }}>
          <div className="container">
            <div className="section-tag">Similar Books</div>
            <h2 className="section-h2" style={{ fontSize: 32 }}>You Might Also Like</h2>
            <div className="listings-grid" style={{ marginTop: 30 }}>
              {similar.map((s) => <ListingCard key={s.id} listing={s} />)}
            </div>
          </div>
        </section>
      )}

      {/* NDA MODAL */}
      <Modal open={ndaOpen} onClose={() => setNdaOpen(false)}>
        <h3>Request NDA Access</h3>
        <p className="modal-sub">
          Listing <strong>#{l.code}</strong> — {l.title}. The seller reviews every request personally. Your info is shared with the seller only, never publicly.
        </p>
        <div className="form-group">
          <label>Full Name <span className="req-star">*</span></label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Smith" />
        </div>
        <div className="form-group">
          <label>Email <span className="req-star">*</span></label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@youragency.com" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Insurance License # <span className="req-star">*</span></label>
            <input value={form.license} onChange={(e) => setForm({ ...form, license: e.target.value })} placeholder="A-1234567" />
          </div>
          <div className="form-group">
            <label>License State</label>
            <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="FL" />
          </div>
        </div>
        <div className="form-group">
          <label>Message to Seller (Optional)</label>
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell the seller why you're a serious buyer — acquisition history, funding, timeline…" />
        </div>
        <button className="btn btn-gold btn-block" onClick={submitNda}>Send NDA Request →</button>
        <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 14, lineHeight: 1.6 }}>
          By requesting access you agree to keep all listing information confidential. We verify your license before your request reaches the seller.
        </p>
      </Modal>
    </>
  )
}
