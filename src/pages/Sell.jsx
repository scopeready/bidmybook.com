import React, { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { Seo, Icon, PageHero, useToast, Price, FoundingNote, NpnLookup, DemandStrip, Agree } from '../components/ui'
import { submitListing, recallCalc } from '../lib/store'
import { licenseProblem, phoneProblem, mixProblem, percentProblem, rangeProblem, commissionsProblem, perClientNote, priceNote } from '../lib/validate'
import { estimateValue, fmtMoney } from '../lib/valuation'
import { breadcrumbLd } from '../lib/head'
import { CONTACT_EMAIL, PRICES, NOW, FOUNDING, TERMS_VERSION } from '../lib/site'

const REQUIRED = ['productType', 'states', 'clients', 'commissions', 'retention', 'yearsInForce', 'carriers']
const OPTIONAL = ['reason', 'carrierMix', 'avgAge', 'planMix', 'trend', 'geo', 'transition', 'partial', 'crossSell', 'notes']
const TYPE_MAP = { 'Medicare Advantage': 'ma', 'Medicare Supplement': 'ms', 'Medicare Advantage + Supplement': 'ma', 'Part D / PDP': 'ms', 'Life + Medicare': 'multi', 'Life Insurance Only': 'life', 'Annuities': 'life', 'P&C / Multi-Line': 'pnc' }

export default function Sell() {
  const toast = useToast()
  const [params] = useSearchParams()
  const { state: nav } = useLocation()
  const [step, setStep] = useState(0)
  const [plan, setPlan] = useState('pro')
  useEffect(() => { if (params.get('plan') === 'basic') setPlan('basic') }, [params])
  const [busy, setBusy] = useState(false)
  const [f, setF] = useState({
    productType: '', states: '', clients: '', commissions: '', retention: '', yearsInForce: '',
    carriers: '', reason: '', price: '', openOffers: false,
    carrierMix: '', avgAge: '', planMix: '', trend: '', geo: '', transition: '', partial: '', crossSell: '', notes: '',
    firstName: '', lastName: '', email: '', phone: '', license: '',
    ...(nav?.prefill || {}),
  })
  const [done, setDone] = useState(false)
  const [agreed, setAgreed] = useState(false)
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

  // Problems are shown under the field as soon as there is something to check.
  const err = {
    clients: rangeProblem(f.clients, 1, 100000, 'a number of clients'),
    commissions: commissionsProblem(f.commissions),
    retention: percentProblem(f.retention),
    yearsInForce: rangeProblem(f.yearsInForce, 0.5, 60, 'a number of years'),
    carriers: rangeProblem(f.carriers, 1, 100, 'a number of carriers'),
    avgAge: rangeProblem(f.avgAge, 18, 110, 'an age'),
    carrierMix: mixProblem(f.carrierMix),
    planMix: mixProblem(f.planMix),
    license: licenseProblem(f.license),
    phone: phoneProblem(f.phone),
  }
  // The calculator figure saved on this device, when it differs by more than 10%.
  const [calc, setCalc] = useState(null)
  useEffect(() => { setCalc(recallCalc()) }, [])
  const listed = parseFloat(f.commissions) || 0
  const calcGap = calc && calc.comms > 0 && listed > 0 && Math.abs(listed - calc.comms) / calc.comms > 0.1 ? calc.comms : 0

  const step1Errors = ['clients', 'commissions', 'retention', 'yearsInForce', 'carriers', 'avgAge', 'carrierMix', 'planMix'].some((k) => err[k])
  const note = { perClient: perClientNote(f.commissions, f.clients), price: f.openOffers ? '' : priceNote(f.price, f.commissions) }
  const step1Valid = REQUIRED.every((k) => String(f[k]).trim() !== '') && (f.openOffers || String(f.price).trim() !== '') && !step1Errors
  const step2Valid = f.firstName && f.lastName && f.email && f.phone && f.license && !err.license && !err.phone

  const submit = async () => {
    if (!step1Valid || !step2Valid) { toast('Please complete your contact information.', 'error'); return }
    if (!agreed) { toast('Please tick the box to agree to the terms.', 'error'); return }
    setBusy(true)
    const res = await submitListing({ plan, ...f, strength, agreedTerms: TERMS_VERSION })
    setBusy(false)
    if (!res.ok) { toast(`We couldn't save your listing. Please try again, or email ${CONTACT_EMAIL}.`, 'error'); return }
    setDone(true)
    window.scrollTo(0, 0)
  }

  if (done) {
    return (
      <div className="wizard-wrap" style={{ textAlign: 'center', paddingTop: 160 }}>
        <Seo title="Listing Submitted | BidMyBook" noindex />
        <div className="done-mark"><Icon name="check" size={34} /></div>
        <h1 className="done-title">Your listing is in review.</h1>
        <p className="done-text">
          We review every listing by hand and check your license before it goes live. We'll email <strong>{f.email}</strong> within one business day with any questions{NOW[plan] === 0 ? '. As a founding seller you pay no listing fee.' : <> and a secure payment link ({plan === 'pro' ? `Seller Pro, $${NOW.pro}` : `Seller Basic, $${NOW.basic}`}).</>} Nothing is published or charged until then.
        </p>
        <p className="done-sub">While you wait: ask each carrier how it handles agent-of-record transfers, and pull your last 24 months of commission statements. Buyers will ask for both.{plan === 'pro' ? ' Your access code for the statement reader arrives with your payment receipt, so you can check your figures against those statements before the listing goes live.' : ''}</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/guides/how-to-sell-a-medicare-book-of-business" className="btn btn-gold">Read the seller's guide</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Seo
        title="Sell Your Book of Business for a Flat Fee | BidMyBook"
        description="List your Medicare, life or P&C book of business in about ten minutes. The listing is anonymous, you approve every buyer, and you pay a flat fee, no commission."
        jsonLd={[breadcrumbLd([['Home', '/'], ['List your book', '/sell']])]}
      />

      <PageHero art="sell" photo="sell" tag="Sell your book" title={<>List your book <em>anonymously.</em></>}>
        About ten minutes, and your best estimates are fine to start. No client names, no agency name. You pay a flat fee after we approve the listing, and nothing when you sell.
      </PageHero>

      <div className="wizard-wrap" style={{ paddingTop: 50 }}>
        {step === 0 && <DemandStrip />}
        {/* PROGRESS */}
        <div className="wizard-progress">
          {['Book details', 'Your details', 'Choose plan'].map((label, i) => (
            <div key={label} className={`wp-step ${i === step ? 'current' : ''} ${i < step ? 'done' : ''}`}>
              <div className="wp-dot">{i < step ? '✓' : i + 1}</div>
              <div className="wp-label">{label}</div>
            </div>
          ))}
        </div>

        {/* STEP 3: PLAN */}
        {step === 2 && (
          <div className="form-card">
            <span className="step-label">Step 3 of 3</span>
            <h2>Choose your listing plan</h2>
            <p className="fc-sub">A flat fee, paid once. On a $300,000 sale a 10% broker fee would be $30,000. BidMyBook takes nothing from the sale.</p>
            <FoundingNote who="seller" />
            <div className="plan-selector">
              <div className={`plan-option ${plan === 'basic' ? 'selected' : ''}`} onClick={() => setPlan('basic')}>
                <div className="po-name">Basic</div>
                <div className="po-price"><Price plan="basic" /></div>
                <div className="po-desc">1 listing · 6 months · Standard placement · Email notice of buyer requests</div>
              </div>
              <div className={`plan-option ${plan === 'pro' ? 'selected' : ''}`} onClick={() => setPlan('pro')}>
                <div className="po-badge">Recommended</div>
                <div className="po-name">Pro</div>
                <div className="po-price"><Price plan="pro" /></div>
                <div className="po-desc">Up to 3 listings · 12 months · Shown first · Emailed to matching buyers · Pricing review call · Statement reader · 60-day promise</div>
              </div>
            </div>
            <div className="next-steps">
              <strong>What happens after you submit</strong>
              <ol>
                <li>A person reviews the listing and checks your license, normally within one business day.</li>
                <li>We email you any questions and a payment link. Nothing is charged or published before that.</li>
                <li>Once you pay, the listing goes live{plan === 'pro' ? ', it is emailed to matching buyers, and we send your statement reader access code' : ''}.</li>
                <li>Each buyer request comes to you to approve or decline.</li>
              </ol>
              <Link to="/pricing">Compare plans</Link>
            </div>
            <Agree id="agree-sell" checked={agreed} onChange={setAgreed} />
            <div className="wizard-nav">
              <button className="btn btn-outline-dark" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-gold" disabled={!step2Valid || !agreed || busy} onClick={submit}>{busy ? 'Submitting…' : 'Submit my listing'}</button>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 16, lineHeight: 1.65 }}>
              Payment is collected after approval, not before. Listing fees are not refundable once a listing is published.
            </p>
          </div>
        )}

        {/* STEP 1: BOOK DETAILS */}
        {step === 0 && (
          <div className="form-card">
            <span className="step-label">Step 1 of 3</span>
            <h2>Your book details</h2>
            <p className="fc-sub">This is what appears in your <strong>public, anonymous</strong> listing: the numbers buyers need, with no client names, agency name or contact details.</p>

            <div className="meter-wrap">
              <div className="meter-top">
                <span className="meter-label">Listing completeness</span>
                <span className="meter-pct">{strength}%</span>
              </div>
              <div className="meter-track"><div className="meter-fill" style={{ width: `${strength}%` }} /></div>
              <p className="meter-note">
                {strength < 70 ? 'Fill in the required fields to continue. ' : 'All required fields are in. '}
                The optional fields answer the first questions every buyer asks, so a complete listing saves you both time.
              </p>
            </div>

            {nav?.prefill
              ? <p className="sr-callout">{nav.from === 'calculator' ? 'We carried over the numbers you entered in the calculator. Fill in the rest.' : 'We filled in the totals from your statements. Check each one before you continue.'}</p>
              : <p className="sr-callout">Not sure of a figure? Enter your best estimate. Seller Pro includes <Link to="/statement-reader">the statement reader</Link>, which works the numbers out from your commission statements so you can correct the listing before it goes live.</p>}

            <div className="field-group-head"><span className="fgh-dot req" /> Required</div>
            <div className="form-group">
              <label htmlFor="sf-1">Primary product type <span className="req-star">*</span></label>
              <select id="sf-1" value={f.productType} onChange={set('productType')}>
                <option value="">Select product type...</option>
                {Object.keys(TYPE_MAP).map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-2">State(s) <span className="req-star">*</span></label>
                <input id="sf-2" value={f.states} onChange={set('states')} placeholder="e.g. FL, GA, NC" />
              </div>
              <div className="form-group">
                <label htmlFor="sf-3">Active clients or policies <span className="req-star">*</span></label>
                <input id="sf-3" type="number" min="1" value={f.clients} onChange={set('clients')} placeholder="e.g. 250" aria-invalid={!!err.clients} />
                {err.clients && <span className="field-error" role="alert">{err.clients}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-4">Annual renewal commissions ($) <span className="req-star">*</span></label>
                <input id="sf-4" type="number" min="1000" value={f.commissions} onChange={set('commissions')} placeholder="e.g. 128000" aria-invalid={!!err.commissions} />
                <span className="field-hint">Renewals only, all carriers added together, for the last 12 months. Leave out first-year commissions and bonuses.</span>
                {err.commissions && <span className="field-error" role="alert">{err.commissions}</span>}
                {note.perClient && <span className="field-warn">{note.perClient}</span>}
                {calcGap > 0 && <span className="field-warn">You entered {fmtMoney(calcGap)} in the calculator. Check which figure is right; buyers compare it with your statements.</span>}
              </div>
              <div className="form-group">
                <label htmlFor="sf-5">Client retention rate (%) <span className="req-star">*</span></label>
                <input id="sf-5" type="number" min="1" max="100" value={f.retention} onChange={set('retention')} placeholder="e.g. 92" aria-invalid={!!err.retention} />
                <span className="field-hint">Of every 100 clients a year ago, how many are still with you.</span>
                {err.retention && <span className="field-error" role="alert">{err.retention}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-6">Average years in force <span className="req-star">*</span></label>
                <input id="sf-6" type="number" min="0" value={f.yearsInForce} onChange={set('yearsInForce')} placeholder="e.g. 6" aria-invalid={!!err.yearsInForce} />
                {err.yearsInForce && <span className="field-error" role="alert">{err.yearsInForce}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="sf-7">Number of carriers <span className="req-star">*</span></label>
                <input id="sf-7" type="number" min="1" value={f.carriers} onChange={set('carriers')} placeholder="e.g. 3" aria-invalid={!!err.carriers} />
                {err.carriers && <span className="field-error" role="alert">{err.carriers}</span>}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="sf-8">Reason for selling</label>
              <select id="sf-8" value={f.reason} onChange={set('reason')}>
                <option value="">Select a reason...</option>
                <option>Retiring</option>
                <option>Exiting the insurance industry</option>
                <option>Focusing on other products</option>
                <option>Relocating</option>
                <option>Health reasons</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="sf-9">Asking price ($) {!f.openOffers && <span className="req-star">*</span>}</label>
              <input id="sf-9" type="number" value={f.price} onChange={set('price')} disabled={f.openOffers} placeholder="Enter amount, or check 'open to offers' below" />
              {note.price && <span className="field-warn">{note.price}</span>}
              <label className="checkbox-inline"><input type="checkbox" checked={f.openOffers} onChange={set('openOffers')} /> I'm open to offers (no fixed asking price)</label>
              {est && (
                <div style={{ marginTop: 12, background: 'var(--gold3)', border: '1px solid rgba(201,150,42,.3)', borderRadius: 4, padding: '12px 16px', fontSize: 13.5, color: 'var(--slate)', lineHeight: 1.6 }}>
                  Based on your numbers, the calculator estimates <strong style={{ color: 'var(--ink)' }}>{fmtMoney(est.low)} to {fmtMoney(est.high)}</strong> ({est.multLow.toFixed(1)}× to {est.multHigh.toFixed(1)}× annual renewals). It's a guide, not an appraisal.
                </div>
              )}
            </div>

            <div className="field-group-head"><span className="fgh-dot opt" /> Optional, and worth filling in</div>
            <div className="form-group">
              <label htmlFor="sf-10">Carrier mix (by %)</label>
              <input id="sf-10" value={f.carrierMix} onChange={set('carrierMix')} placeholder="e.g. 60% UnitedHealthcare, 30% Humana, 10% Aetna" aria-invalid={!!err.carrierMix} />
              {err.carrierMix && <span className="field-error" role="alert">{err.carrierMix}</span>}
              <span className="field-hint">Carrier names are fine here; they aren't client data. Buyers pay more for books that don't depend on one carrier.</span>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-11">Average client age</label>
                <input id="sf-11" type="number" value={f.avgAge} onChange={set('avgAge')} placeholder="e.g. 71" aria-invalid={!!err.avgAge} />
                {err.avgAge && <span className="field-error" role="alert">{err.avgAge}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="sf-12">Plan mix</label>
                <input id="sf-12" value={f.planMix} onChange={set('planMix')} placeholder="e.g. 80% MAPD, 15% Med Supp, 5% PDP" aria-invalid={!!err.planMix} />
                <span className="field-hint">By share of clients. The parts should add up to 100%.</span>
                {err.planMix && <span className="field-error" role="alert">{err.planMix}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-13">Three-year commission trend</label>
                <select id="sf-13" value={f.trend} onChange={set('trend')}>
                  <option value="">Select...</option>
                  <option>Growing</option><option>Flat / Stable</option><option>Declining</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="sf-14">Geography</label>
                <select id="sf-14" value={f.geo} onChange={set('geo')}>
                  <option value="">Select...</option>
                  <option>Single metro area</option><option>Multiple metros, one state</option>
                  <option>Spread across multiple states</option><option>Mostly rural</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-15">Will you help with the transition?</label>
                <select id="sf-15" value={f.transition} onChange={set('transition')}>
                  <option value="">Select...</option>
                  <option>Yes, 90+ days</option><option>Yes, 60 days</option><option>Yes, 30 days</option>
                  <option>By arrangement</option><option>No</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="sf-16">Would you consider a partial sale?</label>
                <select id="sf-16" value={f.partial} onChange={set('partial')}>
                  <option value="">Select...</option>
                  <option>Yes, by product line</option><option>Yes, by state</option><option>No, full book only</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="sf-17">Cross-sell potential</label>
              <input id="sf-17" value={f.crossSell} onChange={set('crossSell')} placeholder="e.g. Most Med Supp clients have no life policy" />
            </div>
            <div className="form-group">
              <label htmlFor="sf-18">Anything else buyers should know</label>
              <textarea id="sf-18" value={f.notes} onChange={set('notes')} placeholder="e.g. Loyal client base, low service burden, CRM included, staff member willing to stay on..." />
            </div>

            <div className="confidential-note">
              <div className="cn-icon"><Icon name="lock" size={22} /></div>
              <div>
                <strong>What stays private:</strong> your name, agency, exact location, writing numbers, commission statements and anything about individual clients. None of that is collected in this form. You share it yourself, with a buyer you have approved, after an NDA.
              </div>
            </div>

            <div className="wizard-nav" style={{ marginTop: 26 }}>
              <span />
              <button className="btn btn-gold" disabled={!step1Valid} onClick={() => { setStep(1); window.scrollTo(0, 0) }}>
                {step1Valid ? 'Continue' : step1Errors ? 'Fix the fields marked above' : 'Complete the required fields'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CONTACT */}
        {step === 1 && (
          <div className="form-card">
            <span className="step-label">Step 2 of 3</span>
            <h2>Your contact details</h2>
            <p className="fc-sub">These are <strong>never shown publicly</strong>. We use them to check your license and to tell you when a buyer asks for an introduction.</p>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-19">First name <span className="req-star">*</span></label>
                <input id="sf-19" value={f.firstName} onChange={set('firstName')} autoComplete="given-name" />
              </div>
              <div className="form-group">
                <label htmlFor="sf-20">Last name <span className="req-star">*</span></label>
                <input id="sf-20" value={f.lastName} onChange={set('lastName')} autoComplete="family-name" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sf-21">Email address <span className="req-star">*</span></label>
                <input id="sf-21" type="email" value={f.email} onChange={set('email')} autoComplete="email" />
              </div>
              <div className="form-group">
                <label htmlFor="sf-22">Phone number <span className="req-star">*</span></label>
                <input id="sf-22" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="e.g. 555 123 4567" aria-invalid={!!err.phone} />
                <span className="field-hint">Used only if we have a question about your listing.</span>
                {err.phone && <span className="field-error" role="alert">{err.phone}</span>}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="sf-23">NPN or state license number <span className="req-star">*</span> <NpnLookup /></label>
              <input id="sf-23" value={f.license} onChange={set('license')} placeholder="e.g. 12345678" inputMode="numeric" aria-invalid={!!err.license} />
              <span className="field-hint">The number, not the state. We check every seller's license in state and national licensing records before a listing goes live. Your number is never shown.</span>
              {err.license && <span className="field-error" role="alert">{err.license}</span>}
            </div>
            <div className="wizard-nav" style={{ marginTop: 26 }}>
              <button className="btn btn-outline-dark" onClick={() => { setStep(0); window.scrollTo(0, 0) }}>Back</button>
              <button className="btn btn-gold" disabled={!step2Valid} onClick={() => { setStep(2); window.scrollTo(0, 0) }}>
                {step2Valid ? 'Continue' : (err.license || err.phone) ? 'Fix the fields marked above' : 'Complete the required fields'}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
