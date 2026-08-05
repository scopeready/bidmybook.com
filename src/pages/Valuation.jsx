import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, useToast } from '../components/ui'
import { estimateValue, fmtMoney, BASE_MULTIPLES } from '../lib/valuation'
import { submitValuationLead } from '../lib/store'

export default function Valuation() {
  const toast = useToast()
  const [type, setType] = useState('ma')
  const [comms, setComms] = useState('')
  const [ret, setRet] = useState('')
  const [age, setAge] = useState('')
  const [carriers, setCarriers] = useState('')
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const est = useMemo(() => estimateValue({
    type, commissions: parseFloat(comms) || 0, retention: parseFloat(ret) || 0,
    avgAge: parseFloat(age) || 0, carriers: parseInt(carriers) || 0,
  }), [type, comms, ret, age, carriers])

  const saveReport = async () => {
    if (!email) { toast('Enter your email to receive the report.', 'error'); return }
    await submitValuationLead({ email, type, comms, ret, age, carriers, est })
    setSent(true)
    toast('✓ Report request received — check your inbox shortly.')
  }

  return (
    <>
      <Seo
        title="Free Book of Business Valuation Calculator — BidMyBook"
        description="What is your Medicare or insurance book of business worth? Get an instant estimated value range based on real sale multiples — free, no signup required."
      />
      <div className="page-hero">
        <div className="hero-tag">Free Valuation Tool</div>
        <h1>What Is Your Book<br /><em>Actually Worth?</em></h1>
        <p>Most agents guess low — then accept a lowball FMO offer. Enter your numbers and get an instant estimate based on real Medicare and insurance book sale multiples. Free, instant, no signup.</p>
      </div>

      <section className="section cream-section" style={{ paddingTop: 70 }}>
        <div className="container">
          <div className="val-card">
            <div className="val-grid">
              <div className="form-group">
                <label>Product Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  {Object.entries(BASE_MULTIPLES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Annual Renewal Commissions ($)</label>
                <input type="number" value={comms} onChange={(e) => setComms(e.target.value)} placeholder="e.g. 120000" />
              </div>
              <div className="form-group">
                <label>Retention Rate (%)</label>
                <input type="number" value={ret} onChange={(e) => setRet(e.target.value)} placeholder="e.g. 92" />
              </div>
              <div className="form-group">
                <label>Average Client Age</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 70" />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Number of Carriers</label>
                <input type="number" value={carriers} onChange={(e) => setCarriers(e.target.value)} placeholder="e.g. 3" />
                <span className="field-hint">Carrier diversity raises your multiple — single-carrier books are discounted.</span>
              </div>
              <div className="val-result">
                <div className="vr-label">Estimated Sale Value Range</div>
                <div className="vr-range">{est ? `${fmtMoney(est.low)} – ${fmtMoney(est.high)}` : 'Enter your commissions above'}</div>
                <div className="vr-note">
                  {est
                    ? `Based on ${est.multLow.toFixed(1)}× – ${est.multHigh.toFixed(1)}× your $${(parseFloat(comms) || 0).toLocaleString()} in annual renewal commissions, adjusted for retention, client age, and carrier mix. Actual value depends on buyer competition — which is exactly what this marketplace creates.`
                    : 'Based on real Medicare and insurance book of business sale data. Adjusted for retention, client demographics, and carrier diversity.'}
                </div>
              </div>
            </div>

            {est && !sent && (
              <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@youragency.com"
                  style={{ flex: '1 1 240px', maxWidth: 340, padding: '13px 16px', border: '1px solid var(--border)', borderRadius: 3, fontFamily: 'DM Sans, sans-serif', fontSize: 15 }}
                />
                <button className="btn btn-dark btn-sm" style={{ padding: '14px 26px' }} onClick={saveReport}>Email Me This Estimate</button>
              </div>
            )}
            {sent && <p style={{ textAlign: 'center', marginTop: 20, color: 'var(--green)', fontWeight: 700, fontSize: 14 }}>✓ Done — your estimate is on its way.</p>}

            <div className="text-center" style={{ marginTop: 30 }}>
              <Link to="/sell" className="btn btn-gold">Find Your Real Value — List Now →</Link>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 12 }}>The model estimates. The market decides. Listing puts real buyers in competition.</p>
            </div>
          </div>

          <Reveal>
            <div className="val-factors" style={{ maxWidth: 900, margin: '40px auto 0' }}>
              <div className="val-factor">
                <h4>↑ What Raises Your Multiple</h4>
                <p>Retention above 90% · Average client age under 70 · Plan G/N concentration · 3+ carriers with none over 50% · Long client tenure · Growing commission trend · Clean compliance history</p>
              </div>
              <div className="val-factor">
                <h4>↓ What Lowers Your Multiple</h4>
                <p>Retention below 85% · Average client age above 74 · Heavy MA concentration · Single-carrier dependence · One-zip-code geography · Declining commissions · Pending compliance issues</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section white-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">Market Multiples</div>
            <h2 className="section-h2">What Books Trade For.</h2>
            <p className="section-sub center-sub" style={{ margin: '0 auto' }}>Typical multiple ranges by product type, from real transaction data. Full methodology in our <Link to="/resources#valuation" style={{ color: 'var(--gold)' }}>Valuation Guide</Link>.</p>
          </div>
          <div className="table-scroll" style={{ maxWidth: 900, margin: '46px auto 0' }}>
            <table className="val-table">
              <tbody>
                <tr><th>Product Type</th><th>Typical Multiple</th><th>Notes</th></tr>
                <tr><td>Medicare Supplement (Plan G/N)</td><td className="highlight">1.8× – 2.5×</td><td>Highest multiples — sticky clients, consistent premiums</td></tr>
                <tr><td>Medicare Advantage</td><td className="highlight">1.2× – 2.0×</td><td>Lower due to annual election risk, but high volume</td></tr>
                <tr><td>Life Insurance</td><td className="highlight">1.0× – 1.8×</td><td>Depends heavily on policy type and lapse rate</td></tr>
                <tr><td>Multi-Line (Medicare + Life)</td><td className="highlight">1.3× – 2.0×</td><td>Diversification adds value, complexity adds friction</td></tr>
                <tr><td>P&C / Other</td><td className="highlight">1.0× – 1.5×</td><td>Highly variable — depends on loss ratio and renewals</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(34px,4.5vw,58px)' }}>The Market Pays More<br />Than the Model <em>Says.</em></h2>
        <p>Competition is the multiplier no calculator can capture. Put your book in front of verified buyers and let them bid.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List My Book — From $99</Link>
          <Link to="/resources#valuation" className="cta-secondary">Read the full valuation guide →</Link>
        </div>
      </section>
    </>
  )
}
