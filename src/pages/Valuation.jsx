import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq, PageHero, useToast } from '../components/ui'
import { estimateValue, fmtMoney, BASE_MULTIPLES } from '../lib/valuation'
import { submitValuationLead, rememberCalc } from '../lib/store'
import { faqLd, breadcrumbLd } from '../lib/head'
import { CONTACT_EMAIL, SITE_URL } from '../lib/site'

const FAQS = [
  { q: 'How is a book of business valued?', a: 'Most small and mid-sized books are priced as a multiple of annual renewal commissions. Published estimates for Medicare books generally run from 1.5 to 2.5 times annual renewals. The multiple moves with retention, the age of the clients, how concentrated the book is in one carrier, and how the price is paid.' },
  { q: 'What is my Medicare book worth if it earns $100,000 a year in renewals?', a: 'Using the commonly published range of 1.5 to 2.5 times annual renewals, between $150,000 and $250,000. A lump-sum cash offer will usually sit toward the low end, and an offer paid over several years with an earn-out toward the high end.' },
  { q: 'Does this calculator use real sale data?', a: 'It uses multiple ranges published by FMOs, advisors and trade publications, then adjusts within the range for retention, average client age and carrier count. Private sale prices are rarely disclosed, so no calculator can give you a market price. An offer from a buyer is the only real test.' },
  { q: 'Why do lump-sum offers come in lower?', a: 'Because the buyer carries all the risk that clients leave after the sale. When part of the price is paid over time or tied to retention, the seller shares that risk and buyers are willing to pay a higher total.' },
  { q: 'Do Medicare Supplement books sell for more than Medicare Advantage books?', a: 'Published sources do not show a consistent premium either way. Medicare Supplement clients switch less often, but many carriers cut the commission after year six to ten. Medicare Advantage renewals continue for as long as the member stays enrolled, but members can change plans every year. Buyers price each book on its own retention history.' },
]

export default function Valuation() {
  const toast = useToast()
  const [type, setType] = useState('ma')
  const [comms, setComms] = useState('')
  const [ret, setRet] = useState('')
  const [age, setAge] = useState('')
  const [carriers, setCarriers] = useState('')
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)

  const est = useMemo(() => estimateValue({
    type, commissions: parseFloat(comms) || 0, retention: parseFloat(ret) || 0,
    avgAge: parseFloat(age) || 0, carriers: parseInt(carriers) || 0,
  }), [type, comms, ret, age, carriers])

  useEffect(() => { if (est && parseFloat(comms) > 0) rememberCalc({ comms: parseFloat(comms) }) }, [est, comms])

  const TYPE_LABEL = { ma: 'Medicare Advantage', ms: 'Medicare Supplement', life: 'Life Insurance Only', multi: 'Life + Medicare', pnc: 'P&C / Multi-Line' }
  const prefill = { productType: TYPE_LABEL[type] || '', commissions: comms, retention: ret, avgAge: age, carriers }

  const save = async (e) => {
    e.preventDefault()
    if (!email) { toast('Enter your email address.', 'error'); return }
    setBusy(true)
    const res = await submitValuationLead({ email, type, comms, ret, age, carriers, est })
    setBusy(false)
    if (!res.ok) { toast(`We couldn't save that. Please try again, or email ${CONTACT_EMAIL}.`, 'error'); return }
    setSent(true)
  }

  return (
    <>
      <Seo
        title="Book of Business Valuation Calculator: Medicare, Life, P&C"
        description="Estimate what your Medicare, life or P&C book of business is worth. A free calculator based on published multiples of annual renewal commissions."
        jsonLd={[
          faqLd(FAQS),
          breadcrumbLd([['Home', '/'], ['Valuation calculator', '/valuation']]),
          { '@type': 'WebApplication', name: 'Book of Business Valuation Calculator', url: SITE_URL + '/valuation', applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
        ]}
      />
      <PageHero art="valuation" tag="Free valuation calculator" title={<>What is your book <em>worth?</em></>}>
        Enter your renewal income and a few facts about the book. You'll get an estimated price range straight away, with no sign-up.
      </PageHero>

      <section className="section cream-section" style={{ paddingTop: 70 }}>
        <div className="container">
          <div className="val-card">
            <div className="val-grid">
              <div className="form-group">
                <label htmlFor="v-type">Product type</label>
                <select id="v-type" value={type} onChange={(e) => setType(e.target.value)}>
                  {Object.entries(BASE_MULTIPLES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="v-comms">Annual renewal commissions ($)</label>
                <input id="v-comms" type="number" inputMode="numeric" value={comms} onChange={(e) => setComms(e.target.value)} placeholder="e.g. 120000" />
              </div>
              <div className="form-group">
                <label htmlFor="v-ret">Retention rate (%)</label>
                <input id="v-ret" type="number" inputMode="numeric" value={ret} onChange={(e) => setRet(e.target.value)} placeholder="e.g. 92" />
              </div>
              <div className="form-group">
                <label htmlFor="v-age">Average client age</label>
                <input id="v-age" type="number" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 70" />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="v-car">Number of carriers</label>
                <input id="v-car" type="number" inputMode="numeric" value={carriers} onChange={(e) => setCarriers(e.target.value)} placeholder="e.g. 3" />
                <span className="field-hint">Use renewals only, not first-year commissions or bonuses. Buyers pay for income that repeats.</span>
              </div>
              <div className="val-result" aria-live="polite">
                <div className="vr-label">Estimated price range</div>
                <div className="vr-range">{est ? `${fmtMoney(est.low)} to ${fmtMoney(est.high)}` : 'Enter your renewal commissions'}</div>
                <div className="vr-note">
                  {est
                    ? `${est.multLow.toFixed(1)}× to ${est.multHigh.toFixed(1)}× your ${fmtMoney(parseFloat(comms) || 0)} in annual renewals. The range starts from published multiples for ${BASE_MULTIPLES[type].label} books and is adjusted for the retention, client age and carrier count you entered.`
                    : 'An estimate based on published multiples of annual renewal commissions. Not an appraisal.'}
                </div>
                {est && <div className="vr-note vr-cash">This is a headline price. The top of the range usually means being paid over three to five years. An all-cash offer at closing is more often {fmtMoney(Math.round(parseFloat(comms) * Math.max(est.multLow - 0.5, 0.5) / 1000) * 1000)} to {fmtMoney(Math.round(parseFloat(comms) * (est.multLow + est.multHigh) / 2 / 1000) * 1000)}.</div>}
              </div>
            </div>

            <div className="text-center" style={{ marginTop: 30 }}>
              {est
                ? <Link to="/sell" state={{ prefill, from: 'calculator' }} className="btn btn-gold">List this book with these numbers</Link>
                : <Link to="/sell" className="btn btn-gold">List my book</Link>}
              <p className="form-fine" style={{ marginTop: 12 }}>This estimate uses the figures you typed. For figures taken from your commission statements, product by product, Seller Pro includes <Link to="/statement-reader">the statement reader</Link>.</p>
            </div>
            {est && !sent && (
              <form className="val-email" onSubmit={save} noValidate>
                <label htmlFor="v-email" className="sr-only">Email address</label>
                <input id="v-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@youragency.com" autoComplete="email" />
                <button className="btn btn-dark btn-sm" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Talk to us about listing'}</button>
              </form>
            )}
            {est && !sent && <p className="form-fine" style={{ textAlign: 'center' }}>Not ready to list? Leave your email and a person will follow up. No mailing list.</p>}
            {sent && <p className="form-success" style={{ textAlign: 'center', marginTop: 20 }} role="status">Saved. We'll follow up at {email}, normally within one business day.</p>}

          </div>

          <Reveal>
            <div className="val-factors" style={{ maxWidth: 900, margin: '40px auto 0' }}>
              <div className="val-factor">
                <h3>What raises the multiple</h3>
                <ul>
                  <li>Retention above 90%, shown year by year</li>
                  <li>Clients in their late 60s rather than late 70s</li>
                  <li>Three or more carriers, none above half the book</li>
                  <li>Flat or growing renewals over three years</li>
                  <li>A seller who stays 60 to 90 days to hand over</li>
                  <li>Price paid over time or tied to retention</li>
                </ul>
              </div>
              <div className="val-factor">
                <h3>What lowers it</h3>
                <ul>
                  <li>Retention below 85%, or no retention records</li>
                  <li>Dependence on one carrier or one plan</li>
                  <li>Carriers that won't process an agent-of-record change</li>
                  <li>Declining renewals</li>
                  <li>Open complaints or chargebacks</li>
                  <li>An all-cash price paid at closing</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section white-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">Published multiples</div>
            <h2 className="section-h2">What the calculator starts from.</h2>
            <p className="section-sub center-sub">Ranges are multiples of annual renewal commissions. Sources and method are in the <Link to="/guides/medicare-book-of-business-valuation">valuation guide</Link>.</p>
          </div>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns" style={{ maxWidth: 900, margin: '46px auto 0' }}>
            <table className="val-table">
              <thead><tr><th>Product line</th><th>Typical multiple</th><th>What moves it</th></tr></thead>
              <tbody>
                {Object.entries(BASE_MULTIPLES).map(([k, v]) => (
                  <tr key={k}><td>{v.label}</td><td className="highlight">{v.low.toFixed(1)}× to {v.high.toFixed(1)}×</td><td>{v.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">Valuation questions</div>
          <h2 className="section-h2">How books are priced.</h2>
        </div>
        <Faq items={FAQS} />
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(34px,4.5vw,56px)' }}>The real number comes<br />from <em>buyers.</em></h2>
        <p>List anonymously and see what licensed buyers offer. You pay a flat fee only after your listing is approved.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List my book</Link>
          <Link to="/guides/medicare-book-of-business-valuation" className="cta-secondary">Read the valuation guide</Link>
        </div>
      </section>
    </>
  )
}
