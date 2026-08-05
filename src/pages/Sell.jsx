import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Seo, useToast } from '../components/ui'
import { submitListing } from '../lib/store'
import { estimateValue, fmtMoney } from '../lib/valuation'

const REQUIRED = ['productType', 'states', 'clients', 'commissions', 'retention', 'yearsInForce', 'carriers', 'reason']
const OPTIONAL = ['carrierMix', 'avgAge', 'planMix', 'trend', 'geo', 'transition', 'partial', 'crossSell', 'notes']
const TYPE_MAP = { 'Medicare Advantage': 'ma', 'Medicare Supplement': 'ms', 'Medicare Advantage + Supplement': 'ma', 'Part D / PDP': 'ms', 'Life + Medicare': 'multi', 'Life Insurance Only': 'life', 'Annuities': 'life', 'P&C / Multi-Line': 'pnc' }

export default function Sell() {
  const toast = useToast()
  const nav = useNavigate()
  const [step, setStep] = useState(0)
  const [plan, setPlan] = useState('pro')
  const [f, setF] = useState({
    productType: '', states: '', clients: '', commissions: '', retention: '', yearsInForce: '',
    carriers: '', reason: '', price: '', openOffers: false,
    carrierMix: '', avgAge: '', planMix: '', trend: '', geo: '', transition: '', partial: '', crossSell: '', notes: '',
    firstName: '', lastName: '', email: '', phone: '', license: '',
  })
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const strength = useMemo(() => {
    const reqDone = REQUIRED.filter((k) => String(f[k]).trim() !== '').length
    const priceDone = f.openOffers || String(f.price).trim() !== '' ? 1 : 0
    const optDone = OPTIONAL.filter((k) => String(f[k]).trim() !== '').length
    return Math.round(((reqDone + priceDone) / (REQUIRED.length + 1)) * 70 + (optDone / OPTIONAL.length) * 30)
  }, [f])

  const est = useMemo(() => estimateValue({
    type: TYPE_MAP[f.productType] || 'multi',
    commissions: parseFloat(f.commissions) || 0,
    retention: parseFloat(f.retention) || 0,
    avgAge: parseFloat(f.avgAge) || 0,
    carriers: parseInt(f.carriers) || 0,
  }), [f.productType, f.commissions, f.retention, f.avgAge, f.carriers])

  const step1Valid = REQUIRED.every((k) => String(f[k]).trim() !== '') && (f.openOffers || String(f.price).trim() !== '')
  const step2Valid = f.firstName && f.lastName && f.email && f.license

  const submit = async () => {
    if (!step2Valid) { toast('Please complete your contact information.', 'error'); return }
    await submitListing({ plan, ...f, strength })
    setDone(true)
    window.scrollTo(0, 0)
  }

  if (done) {
    return (
      <div className="wizard-wrap" style={{ textAlign: 'center', paddingTop: 160 }}>
        <Seo title="Listing Submitted — BidMyBook" />
        <div style={{ fontSize: 54, marginBottom: 18 }}>🎉</div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 40, fontWeight: 900, letterSpacing: -1.5, marginBottom: 14 }}>Your Listing Is In Review.</h1>
        <p style={{ color: 'var(--slate)', fontSize: 16, lineHeight: 1.8, maxWidth: 520, margin: '0 auto 14px' }}>
          Our team reviews every listing before it goes live — usually within <strong>24 hours</strong>. We'll email you at <strong>{f.email}</strong> to verify your identity and collect payment ({plan === 'pro' ? 'Seller Pro — $299' : 'Seller Basic — $99'}) once your listing is approved.
        </p>
        <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 34 }}>Listing strength at submission: <strong style={{ color: 'var(--gold)' }}>{strength}%</strong>{plan === 'pro' ? ' · Email blast to the buyer network fires the day you go live.' : ''}</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-gold" onClick={() => nav('/dashboard')}>Go to My Dashboard →</button>
          <Link to="/listings" className="btn btn-outline-dark">Browse the Marketplace</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Seo title="List Your Book — BidMyBook" description="List your Medicare or insurance book of business in 10 minutes. Anonymous until you approve each NDA. Flat fee from $99 — never a commission." />

      <div className="page-hero" style={{ paddingBottom: 50 }}>
        <div className="hero-tag">Sell Your Book</div>
        <h1>Get What You<br />Actually <em>Earned.</em></h1>
        <p>10 minutes to list. Anonymous until you approve each buyer. Flat fee — you keep 100% of your sale price.</p>
      </div>

      <div className="wizard-wrap" style={{ paddingTop: 50 }}>
        {/* PROGRESS */}
        <div className="wizard-progress">
          {['Choose Plan', 'Book Details', 'Your Info'].map((label, i) => (
            <div key={label} className={`wp-step ${i === step ? 'current' : ''} ${i < step ? 'done' : ''}`}>
              <div className="wp-dot">{i < step ? '✓' : i + 1}</div>
              <div className="wp-label">{label}</div>
            </div>
          ))}
        </div>

        {/* STEP 1: PLAN */}
        {step === 0 && (
          <div className="form-card">
            <span className="step-label">Step 1 of 3</span>
            <h2>Choose Your Listing Plan</h2>
            <p className="fc-sub">Flat fee — not a commission. On a $300,000 sale, a traditional broker takes ~$30,000. We take $0.</p>
            <div className="plan-selector">
              <div className={`plan-option ${plan === 'basic' ? 'selected' : ''}`} onClick={() => setPlan('basic')}>
                <div className="po-name">Basic</div>
                <div className="po-price">$99</div>
                <div className="po-desc">1 listing · 6 months · Standard placement · Buyer notifications</div>
              </div>
              <div className={`plan-option ${plan === 'pro' ? 'selected' : ''}`} onClick={() => setPlan('pro')}>
                <div className="po-badge">Most Popular</div>
                <div className="po-name">Pro</div>
                <div className="po-price">$299</div>
                <div className="po-desc">3 listings · 12 months · Featured placement · Email blast to buyer network · Valuation consultation · 60-day guarantee</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 22 }}>
              Payment is collected <strong>after</strong> your listing is reviewed and approved. <Link to="/pricing" style={{ color: 'var(--gold)' }}>Compare plans →</Link>
            </p>
            <div className="wizard-nav">
              <span />
              <button className="btn btn-gold" onClick={() => setStep(1)}>Continue →</button>
            </div>
          </div>
        )}

        {/* STEP 2: BOOK DETAILS */}
        {step === 1 && (
          <div className="form-card">
            <span className="step-label">Step 2 of 3</span>
            <h2>Your Book Details</h2>
            <p className="fc-sub">This appears in your <strong>public, anonymized</strong> listing. No client names, no agency name, no contact info — just the metrics buyers need.</p>

            <div className="meter-wrap">
              <div className="meter-top">
                <span className="meter-label">Listing Strength</span>
                <span className="meter-pct">{strength}%</span>
              </div>
              <div className="meter-track"><div className="meter-fill" style={{ width: `${strength}%` }} /></div>
              <p className="meter-note">
                {strength < 70 ? 'Fill in the required fields to publish. ' : 'Strong listing! '}
                Complete listings average more (and better) offers — buyers skip listings with missing numbers.
              </p>
            </div>

            <div className="field-group-head"><span className="fgh-dot req" /> Required to Publish</div>
            <div className="form-group">
              <label>Primary Product Type <span className="req-star">*</span></label>
              <select value={f.productType} onChange={set('productType')}>
                <option value="">Select product type...</option>
                {Object.keys(TYPE_MAP).map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>State(s) of Operation <span className="req-star">*</span></label>
                <input value={f.states} onChange={set('states')} placeholder="e.g. FL, GA, NC" />
              </div>
              <div className="form-group">
                <label>Active Clients / Policies <span className="req-star">*</span></label>
                <input type="number" value={f.clients} onChange={set('clients')} placeholder="e.g. 250" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Annual Renewal Commissions ($) <span className="req-star">*</span></label>
                <input type="number" value={f.commissions} onChange={set('commissions')} placeholder="e.g. 128000" />
              </div>
              <div className="form-group">
                <label>Client Retention Rate (%) <span className="req-star">*</span></label>
                <input type="number" value={f.retention} onChange={set('retention')} placeholder="e.g. 92" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Avg. Years In Force <span className="req-star">*</span></label>
                <input type="number" value={f.yearsInForce} onChange={set('yearsInForce')} placeholder="e.g. 6" />
              </div>
              <div className="form-group">
                <label>Number of Carriers <span className="req-star">*</span></label>
                <input type="number" value={f.carriers} onChange={set('carriers')} placeholder="e.g. 3" />
              </div>
            </div>
            <div className="form-group">
              <label>Reason for Selling <span className="req-star">*</span></label>
              <select value={f.reason} onChange={set('reason')}>
                <option value="">Select a reason...</option>
                <option>Retiring</option>
                <option>Exiting the insurance industry</option>
                <option>Consolidating / focusing on other products</option>
                <option>Relocating</option>
                <option>Health reasons</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Asking Price ($) {!f.openOffers && <span className="req-star">*</span>}</label>
              <input type="number" value={f.price} onChange={set('price')} disabled={f.openOffers} placeholder="Enter amount, or check 'open to offers' below" />
              <label className="checkbox-inline"><input type="checkbox" checked={f.openOffers} onChange={set('openOffers')} /> I'm open to offers (no fixed asking price)</label>
              {est && (
                <div style={{ marginTop: 12, background: 'var(--gold3)', border: '1px solid rgba(201,150,42,.3)', borderRadius: 4, padding: '12px 16px', fontSize: 13.5, color: 'var(--slate)', lineHeight: 1.6 }}>
                  💡 Based on your numbers, our model estimates <strong style={{ color: 'var(--ink)' }}>{fmtMoney(est.low)} – {fmtMoney(est.high)}</strong> ({est.multLow.toFixed(1)}×–{est.multHigh.toFixed(1)}× commissions). Pricing inside this range attracts more bids.
                </div>
              )}
            </div>

            <div className="field-group-head"><span className="fgh-dot opt" /> Optional — Boost Your Listing Strength</div>
            <div className="form-group">
              <label>Carrier Mix (by %)</label>
              <input value={f.carrierMix} onChange={set('carrierMix')} placeholder="e.g. 60% UnitedHealthcare, 30% Humana, 10% Aetna" />
              <span className="field-hint">Carrier names are fine — this is not client data. Books with no carrier over 50% command premium multiples.</span>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Average Client Age</label>
                <input type="number" value={f.avgAge} onChange={set('avgAge')} placeholder="e.g. 71" />
              </div>
              <div className="form-group">
                <label>Plan Concentration</label>
                <input value={f.planMix} onChange={set('planMix')} placeholder="e.g. 80% Plan G, 20% Plan N" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>3-Year Commission Trend</label>
                <select value={f.trend} onChange={set('trend')}>
                  <option value="">Select...</option>
                  <option>Growing</option><option>Flat / Stable</option><option>Declining</option>
                </select>
              </div>
              <div className="form-group">
                <label>Geographic Concentration</label>
                <select value={f.geo} onChange={set('geo')}>
                  <option value="">Select...</option>
                  <option>Single metro area</option><option>Multiple metros, one state</option>
                  <option>Spread across multiple states</option><option>Mostly rural</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Will You Assist in Transition?</label>
                <select value={f.transition} onChange={set('transition')}>
                  <option value="">Select...</option>
                  <option>Yes — 90+ days</option><option>Yes — 60 days</option><option>Yes — 30 days</option>
                  <option>Limited / by arrangement</option><option>No</option>
                </select>
              </div>
              <div className="form-group">
                <label>Partial Sale Considered?</label>
                <select value={f.partial} onChange={set('partial')}>
                  <option value="">Select...</option>
                  <option>Yes — by product line</option><option>Yes — by state</option><option>No — full book only</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Cross-Sell Potential</label>
              <input value={f.crossSell} onChange={set('crossSell')} placeholder="e.g. Most Med Supp clients have no life policy" />
            </div>
            <div className="form-group">
              <label>Anything Else Buyers Should Know</label>
              <textarea value={f.notes} onChange={set('notes')} placeholder="e.g. Loyal client base, low service burden, CRM included, staff member willing to stay on..." />
            </div>

            <div className="confidential-note">
              <div className="cn-icon">🔒</div>
              <div>
                <strong>What stays private until you approve an NDA:</strong> your name, agency, exact location, carrier writing numbers, commission statements, and any client-level detail. None of that is collected here — it's only shared, by you, with a specific buyer after they sign an NDA.
              </div>
            </div>

            <div className="wizard-nav" style={{ marginTop: 26 }}>
              <button className="btn btn-outline-dark" onClick={() => setStep(0)}>← Back</button>
              <button className="btn btn-gold" disabled={!step1Valid} onClick={() => { setStep(2); window.scrollTo(0, 0) }}>
                {step1Valid ? 'Continue →' : 'Complete Required Fields'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT */}
        {step === 2 && (
          <div className="form-card">
            <span className="step-label">Step 3 of 3</span>
            <h2>Your Contact Info</h2>
            <p className="fc-sub">This is <strong>never shared publicly</strong>. We use it to verify your listing and notify you of buyer interest.</p>
            <div className="form-row">
              <div className="form-group">
                <label>First Name <span className="req-star">*</span></label>
                <input value={f.firstName} onChange={set('firstName')} placeholder="John" />
              </div>
              <div className="form-group">
                <label>Last Name <span className="req-star">*</span></label>
                <input value={f.lastName} onChange={set('lastName')} placeholder="Smith" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email Address <span className="req-star">*</span></label>
                <input type="email" value={f.email} onChange={set('email')} placeholder="john@youragency.com" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" value={f.phone} onChange={set('phone')} placeholder="(555) 000-0000" />
              </div>
            </div>
            <div className="form-group">
              <label>State Insurance License Number <span className="req-star">*</span></label>
              <input value={f.license} onChange={set('license')} placeholder="e.g. A-1234567" />
              <span className="field-hint">We verify every seller's license before a listing goes live — it's why buyers trust listings here.</span>
            </div>
            <div className="wizard-nav" style={{ marginTop: 26 }}>
              <button className="btn btn-outline-dark" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-gold" disabled={!step2Valid} onClick={submit}>Submit My Listing →</button>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 16, lineHeight: 1.65 }}>
              By submitting you agree to our <Link to="/about#terms" style={{ color: 'var(--gold)' }}>Terms of Use</Link>. Your listing will be reviewed and go live within 24 hours. Payment is collected after review approval — not before.
            </p>
          </div>
        )}
      </div>
    </>
  )
}
