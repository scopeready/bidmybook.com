import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { Seo, Modal, Icon, InitialData, useToast, NpnLookup, Agree } from '../components/ui'
import ListingCard from '../components/ListingCard'
import BuyerAlertForm from '../components/BuyerAlertForm'
import { getListing, getListings, requestNda, getMyNdaRequests, getProfile } from '../lib/store'
import { fmtMoney, fmtMult, estimateValue, BASE_MULTIPLES } from '../lib/valuation'
import { breadcrumbLd } from '../lib/head'
import { CONTACT_EMAIL, PRICES, FOUNDING, TERMS_VERSION } from '../lib/site'
import { licenseProblem } from '../lib/validate'
import { NotFound } from './Legal'

const AFTER_NDA = ['Carrier-issued commission statements (24 to 36 months)', 'Production or book-of-business reports by carrier', 'Retention by year', 'Client demographics in aggregate', 'Carrier names and plan mix in full']
const listedOn = (iso) => iso ? new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : null

export default function ListingDetail() {
  const { id } = useParams()
  const { hash } = useLocation()
  const toast = useToast()
  const initial = useContext(InitialData).listings
  const [listing, setListing] = useState(() => (initial ? initial.find((l) => l.id === id) || null : null))
  const [similar, setSimilar] = useState(() => (initial ? pickSimilar(initial, id) : []))
  const [loaded, setLoaded] = useState(Boolean(initial && initial.some((l) => l.id === id)))
  const [open, setOpen] = useState(false)
  const [requested, setRequested] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', license: '', state: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  useEffect(() => {
    let live = true
    getListing(id).then((l) => {
      if (!live) return
      setListing(l); setLoaded(true)
      if (l) getListings().then((all) => live && setSimilar(pickSimilar(all, id)))
    })
    setRequested(getMyNdaRequests().some((r) => r.listingId === id))
    const p = getProfile()
    if (p) setForm((f) => ({ ...f, name: `${p.firstName || ''} ${p.lastName || ''}`.trim(), email: p.email || '', license: p.license || '', state: p.licenseState || '' }))
    return () => { live = false }
  }, [id])

  useEffect(() => {
    if (hash === '#request' && listing && !listing.sample && listing.status !== 'sold' && !requested) setOpen(true)
  }, [hash, listing, requested])

  if (loaded && !listing) return <NotFound />
  if (!listing) return <div style={{ minHeight: '60vh' }} />

  const l = listing
  const isSold = l.status === 'sold'
  const mult = fmtMult(isSold ? l.soldPrice : l.price, l.commissions)
  const est = estimateValue({ type: l.type, commissions: l.commissions, retention: l.retention, avgAge: l.avgAge, carriers: l.carriers })
  const base = BASE_MULTIPLES[l.type] || BASE_MULTIPLES.multi
  const listed = listedOn(l.listedAt)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.license) { toast('Please add your name, email and license number.', 'error'); return }
    if (licenseProblem(form.license)) { toast(licenseProblem(form.license), 'error'); return }
    if (!agreed) { toast('Please tick the box to agree to the terms.', 'error'); return }
    setBusy(true)
    const res = await requestNda(l, { ...form, agreedTerms: TERMS_VERSION })
    setBusy(false)
    if (!res.ok) { toast(`We couldn't send that. Please try again, or email ${CONTACT_EMAIL}.`, 'error'); return }
    setRequested(true)
    setOpen(false)
  }

  return (
    <>
      <Seo
        title={`${l.title}: ${l.typeLabel} Book of Business${l.sample ? ' (Example)' : ` for Sale in ${l.state}`} | BidMyBook`}
        description={l.summary}
        path={`/listings/${l.id}`}
        noindex={l.sample}
        jsonLd={l.sample ? undefined : [breadcrumbLd([['Home', '/'], ['Listings', '/listings'], [l.title, `/listings/${l.id}`]])]}
      />

      {l.sample && (
        <div className="sample-strip" role="note">
          <strong>Example listing.</strong> This book is not for sale. It shows what a complete listing looks like. <Link to="/listings">Back to all listings</Link> or <a href="#alerts">get alerts for books like this</a>.
        </div>
      )}

      <div className={`detail-hero ${l.sample ? 'with-strip' : ''}`}>
        <div className="detail-hero-inner">
          <nav className="detail-crumb" aria-label="Breadcrumb"><Link to="/listings">All listings</Link> · {l.typeLabel} · #{l.code}</nav>
          <div className="detail-top">
            <div>
              <div className="badge-row">
                <span className="badge badge-new">{l.typeLabel}</span>
                {l.sample && <span className="badge badge-sample">Example</span>}
                {l.status === 'under_offer' && <span className="badge badge-hot">Under offer</span>}
                {isSold && <span className="badge badge-sold">Sold</span>}
                {l.featured && !l.sample && <span className="badge badge-feat">Featured</span>}
              </div>
              <h1 className="detail-title">{l.title}</h1>
              <div className="detail-loc"><Icon name="pin" size={15} /> {l.region}, {l.state} · {l.clients} clients{listed && !l.sample ? ` · Listed ${listed}` : ''}</div>
            </div>
            <div className="detail-price-box">
              <div className="dp-label">{isSold ? 'Sold for' : 'Asking price'}</div>
              <div className="dp-price">{isSold ? fmtMoney(l.soldPrice) : (l.price ? fmtMoney(l.price) : 'Offers invited')}</div>
              {mult && <div className="dp-mult">{mult} annual renewal commissions</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div>
          <div className="detail-section">
            <h2>Book metrics</h2>
            <div className="detail-metrics">
              <div className="detail-metric"><div className="dm-l">Annual renewal commissions</div><div className="dm-v green">{fmtMoney(l.commissions)}</div></div>
              <div className="detail-metric"><div className="dm-l">Retention rate</div><div className="dm-v">{l.retention}%</div></div>
              <div className="detail-metric"><div className="dm-l">Active clients</div><div className="dm-v">{l.clients}</div></div>
              {l.avgAge ? <div className="detail-metric"><div className="dm-l">Average client age</div><div className="dm-v">{l.avgAge}</div></div> : null}
              {l.yearsInForce ? <div className="detail-metric"><div className="dm-l">Average years in force</div><div className="dm-v">{l.yearsInForce}</div></div> : null}
              {l.carriers ? <div className="detail-metric"><div className="dm-l">Carriers</div><div className="dm-v">{l.carriers}</div></div> : null}
            </div>
            <p className="fine-print">Figures are supplied by the seller and are not audited by BidMyBook. Buyers verify them against carrier statements during due diligence.</p>
          </div>

          <div className="detail-section detail-prose">
            <h2>Overview</h2>
            <p>{l.summary}</p>
            {!isSold && (
              <dl className="fact-list">
                {l.planMix && <><dt>Product mix</dt><dd>{l.planMix}</dd></>}
                {l.carrierMix && <><dt>Carrier mix</dt><dd>{l.carrierMix}</dd></>}
                {l.trend && <><dt>Three-year commission trend</dt><dd>{l.trend}</dd></>}
                {l.geo && <><dt>Geography</dt><dd>{l.geo}</dd></>}
                {l.transition && <><dt>Seller transition support</dt><dd>{l.transition}</dd></>}
                {l.partial && <><dt>Partial sale</dt><dd>{l.partial}</dd></>}
                {l.crossSell && <><dt>Seller's note</dt><dd>{l.crossSell}</dd></>}
              </dl>
            )}
          </div>

          {!isSold && est && (
            <div className="detail-section">
              <h2>How the price compares</h2>
              <p className="detail-lead">
                For {base.label} books, published estimates run from <strong>{base.low.toFixed(1)}× to {base.high.toFixed(1)}×</strong> annual renewal commissions. Adjusting for this book's retention{l.avgAge ? ', client age' : ''} and carrier count, our calculator gives:
              </p>
              <div className="estimate-box">
                <div>
                  <div className="eb-label">Calculator range</div>
                  <div className="eb-value">{fmtMoney(est.low)} to {fmtMoney(est.high)}</div>
                  <div className="eb-sub">{est.multLow.toFixed(1)}× to {est.multHigh.toFixed(1)}× annual renewals</div>
                </div>
                {l.price && (
                  <div className="eb-right">
                    <div className="eb-label muted">Asking</div>
                    <div className="eb-value" style={{ color: l.price <= est.high ? 'var(--green2)' : 'var(--gold2)' }}>{fmtMoney(l.price)}</div>
                    <div className="eb-sub">{l.price < est.low ? 'Below the range' : l.price <= est.high ? 'Within the range' : 'Above the range'}</div>
                  </div>
                )}
              </div>
              <p className="fine-print">An estimate, not an appraisal. <Link to="/guides/medicare-book-of-business-valuation">How books are valued and where these ranges come from</Link>.</p>
            </div>
          )}

          {!isSold && (
            <div className="detail-section" id="after-nda">
              <h2>What the seller shares after an NDA</h2>
              <p className="detail-lead">The seller's identity stays private until the seller approves a buyer. Once the two have signed a mutual NDA with each other, a prepared seller shares these, with client names and identifiers removed:</p>
              <ul className="doc-list">
                {(l.docs && l.docs.length > 0 ? l.docs : AFTER_NDA).map((d) => (
                  <li key={d}><Icon name="lock" size={15} /> {d}</li>
                ))}
              </ul>
            </div>
          )}

          {isSold && (
            <div className="detail-section detail-prose">
              <h2>This book has sold</h2>
              <p>This listing closed at <strong>{fmtMoney(l.soldPrice)}</strong>{mult ? <>, or <strong>{mult}</strong> annual renewal commissions</> : null}. Sold listings stay public, with the seller's permission, so other agents can see what books sell for.</p>
              <p><Link to="/valuation">Get a free estimate for your own book</Link></p>
            </div>
          )}
        </div>

        <aside className="detail-side">
          {l.sample ? (
            <div className="side-card accent" id="alerts">
              <h3>Looking for a book like this?</h3>
              <p className="sc-text">This one is an example. Tell us what you want and we'll email you when a real book that matches is listed.</p>
              <BuyerAlertForm compact source="example-listing" preset={{ states: l.stateCode, types: [l.type], listingCode: l.code }} />
            </div>
          ) : !isSold ? (
            <div className="side-card accent">
              <h3>Interested in this book?</h3>
              {requested ? (
                <>
                  <p className="sc-text"><strong>Request received.</strong> We'll check your license and email you within one business day. If the seller approves, we'll introduce you and point you both to our standard mutual NDA form.</p>
                  <span className="status-pill pending">Awaiting review</span>
                </>
              ) : (
                <>
                  <p className="sc-text">Ask for an introduction. We check your license, the seller decides, and you both sign an NDA before any documents are shared.</p>
                  <button className="btn btn-gold btn-block" onClick={() => setOpen(true)}>Request an introduction</button>
                </>
              )}
              <ul className="trust-list">
                <li><Icon name="shield" size={15} /> Seller's license checked</li>
                <li><Icon name="lock" size={15} /> Anonymous until the seller approves</li>
                <li><Icon name="tag" size={15} /> No commission on the sale</li>
              </ul>
            </div>
          ) : null}

          <div className="side-card">
            <h3>Listing facts</h3>
            <div className="sc-row"><span>Listing ID</span><strong>#{l.code}</strong></div>
            <div className="sc-row"><span>Product</span><strong>{l.typeLabel}</strong></div>
            <div className="sc-row"><span>State</span><strong>{l.state}</strong></div>
            {mult && <div className="sc-row"><span>Multiple</span><strong>{mult} renewals</strong></div>}
            <div className="sc-row"><span>Status</span><strong>{l.sample ? 'Example' : l.status === 'under_offer' ? 'Under offer' : isSold ? 'Sold' : 'Available'}</strong></div>
          </div>

          <div className="side-card">
            <h3>How buying works</h3>
            <ol className="side-steps">
              <li><span className="ss-n">1</span> Request an introduction with your license number</li>
              <li><span className="ss-n">2</span> We check your license; the seller approves or declines</li>
              <li><span className="ss-n">3</span> Both sign the NDA and the seller shares statements</li>
              <li><span className="ss-n">4</span> You agree terms and sign a purchase agreement</li>
            </ol>
            <Link to="/how-it-works" className="text-link">The full process</Link>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="section-sm cream-section" style={{ paddingBottom: 90 }}>
          <div className="container">
            <h2 className="section-h2" style={{ fontSize: 30 }}>{l.sample ? 'More examples' : 'Similar listings'}</h2>
            <div className="listings-grid" style={{ marginTop: 26 }}>
              {similar.map((s) => <ListingCard key={s.id} listing={s} />)}
            </div>
          </div>
        </section>
      )}

      <Modal open={open} onClose={() => setOpen(false)} label="Request an introduction">
        <h3>Request an introduction</h3>
        <p className="modal-sub">
          Listing <strong>#{l.code}</strong>, {l.title}. Your details go to BidMyBook and, once your license is checked, to this seller only.
        </p>
        <form onSubmit={submit} noValidate>
          <div className="form-group">
            <label htmlFor="n-name">Full name <span className="req-star">*</span></label>
            <input id="n-name" value={form.name} onChange={set('name')} autoComplete="name" />
          </div>
          <div className="form-group">
            <label htmlFor="n-email">Email <span className="req-star">*</span></label>
            <input id="n-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="n-lic">NPN or license number <span className="req-star">*</span> <NpnLookup /></label>
              <input id="n-lic" value={form.license} onChange={set('license')} placeholder="e.g. 12345678" aria-invalid={!!licenseProblem(form.license)} />
              {licenseProblem(form.license) && <span className="field-error" role="alert">{licenseProblem(form.license)}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="n-state">Resident license state</label>
              <input id="n-state" value={form.state} onChange={set('state')} placeholder="e.g. TX" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="n-msg">Note to the seller (optional)</label>
            <textarea id="n-msg" value={form.message} onChange={set('message')} placeholder="Your experience, carriers you're appointed with, funding and timeline" />
          </div>
          <Agree id="agree-intro" checked={agreed} onChange={setAgreed} />
          <button className="btn btn-gold btn-block" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send request'}</button>
        </form>
        <p className="form-fine">
          {FOUNDING.active ? `Requesting is free, and during the founding offer so is the introduction: no subscription until ${FOUNDING.listings} books are listed.` : `Requesting is free. Buyer Access ($${PRICES.buyer} a month, cancel any time) is required before a request is released to a seller; we email the link after your license check.`} By sending this you agree to our <Link to="/terms">terms</Link>.
        </p>
      </Modal>
    </>
  )
}

function pickSimilar(all, id) {
  const l = all.find((x) => x.id === id)
  if (!l) return []
  return all
    .filter((x) => x.id !== id && x.status !== 'sold' && Boolean(x.sample) === Boolean(l.sample) && (x.type === l.type || x.state === l.state))
    .slice(0, 3)
}
