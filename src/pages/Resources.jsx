import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal } from '../components/ui'

const NAV = [
  ['#valuation', '📊 Valuation Guide'],
  ['#legal-basics', '⚖️ Legal Basics'],
  ['#hipaa', '🏥 HIPAA + CMS Rules'],
  ['#apa', '📄 Templates & Downloads'],
  ['#attorneys', '🤝 Attorney Directory'],
  ['#transfer', '🔄 Carrier Transfer Guide'],
]

const TEMPLATES = [
  ['📋', 'Asset Purchase Agreement', 'Standard APA template for Medicare/insurance book of business sales. Includes non-compete, representations, and payment structure.'],
  ['🔒', 'Mutual NDA Template', 'Mutual non-disclosure agreement appropriate for book of business due diligence. Covers client data and business financials.'],
  ['✅', 'Due Diligence Checklist', 'Comprehensive buyer checklist — financials, licensing, carrier relationships, compliance history, client data, and transition planning.'],
  ['📝', 'Client Communication Letter', 'Professional template introducing the new agent to your clients. Customizable — strikes the right tone to protect retention.'],
  ['🔄', 'Carrier Transfer Checklist', 'Step-by-step guide for coordinating appointment transfers with each major Medicare and insurance carrier.'],
  ['💰', 'Valuation Worksheet', 'Spreadsheet valuation model for Medicare and insurance books — inputs your commissions, retention, and demographics for a detailed estimate.'],
]

export default function Resources() {
  return (
    <>
      <Seo title="Legal Resource Center — BidMyBook" description="Everything you need to legally sell or buy a Medicare or insurance book of business. APA templates, HIPAA guidance, CMS FAQ, valuation guide, and attorney directory by state." />

      <div className="page-hero">
        <div className="hero-tag">Legal Resource Center</div>
        <h1>Everything You Need<br />to <em>Close Clean.</em></h1>
        <p>Templates, guides, compliance FAQ, and a vetted attorney directory — all in one place. We're not your lawyers, but we've done the homework so you don't start from scratch.</p>
      </div>

      <div className="res-layout">
        <aside className="res-sidebar">
          <div className="res-sidebar-head">Jump To</div>
          {NAV.map(([href, label]) => (
            <a key={href} href={href} className="res-sidebar-link">{label}</a>
          ))}
          <div style={{ marginTop: 32, padding: 20, background: 'var(--white)', borderRadius: 4, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>Quick Tip</div>
            <p style={{ fontSize: 13, color: 'var(--slate)', lineHeight: 1.6, margin: 0 }}>The single most common mistake in book sales: sharing client data before a signed NDA. BidMyBook's workflow prevents this automatically.</p>
          </div>
        </aside>

        <main className="res-content">
          {/* VALUATION */}
          <div className="res-section" id="valuation">
            <h2>📊 How to Value Your Book</h2>
            <p>Medicare and insurance book of business values are primarily driven by <strong>annualized renewal commissions</strong> — the recurring revenue your book generates each year. The sale price is expressed as a multiple of that annual revenue.</p>
            <div className="table-scroll">
              <table className="val-table">
                <tbody>
                  <tr><th>Product Type</th><th>Typical Multiple Range</th><th>Notes</th></tr>
                  <tr><td>Medicare Supplement (Plan G/N)</td><td className="highlight">1.8× – 2.5×</td><td>Highest multiples — sticky clients, consistent premiums</td></tr>
                  <tr><td>Medicare Advantage</td><td className="highlight">1.2× – 2.0×</td><td>Lower due to annual election risk, but high volume</td></tr>
                  <tr><td>Life Insurance</td><td className="highlight">1.0× – 1.8×</td><td>Depends heavily on policy type and lapse rate</td></tr>
                  <tr><td>Multi-Line (Medicare + Life)</td><td className="highlight">1.3× – 2.0×</td><td>Diversification adds value, complexity adds friction</td></tr>
                  <tr><td>P&C / Other</td><td className="highlight">1.0× – 1.5×</td><td>Highly variable — depends on loss ratio and renewals</td></tr>
                </tbody>
              </table>
            </div>
            <div className="info-cards">
              <div className="info-card"><h4>↑ Factors That Increase Your Multiple</h4><p>Retention rate above 90% · Average client age under 70 · Plan G/N concentration · Multiple carriers (not carrier-concentrated) · Long client tenure · Clean compliance history</p></div>
              <div className="info-card"><h4>↓ Factors That Reduce Your Multiple</h4><p>Retention below 85% · Average client age above 74 · Heavy Medicare Advantage concentration · Single-carrier concentration · Geographic concentration in one zip code · Pending compliance issues</p></div>
            </div>
            <p><strong>Example:</strong> A Medicare Supplement book with $120,000 in annual renewal commissions, 93% retention, average client age of 69, Plan G concentration across 3 carriers would reasonably command 2.2× – 2.4× = <strong>$264,000 – $288,000</strong>.</p>
            <Link to="/valuation" className="btn btn-gold btn-sm">Run Your Numbers — Free Calculator →</Link>
          </div>

          {/* LEGAL BASICS */}
          <div className="res-section" id="legal-basics">
            <h2>⚖️ Legal Basics Every Agent Must Know</h2>
            <div className="info-cards">
              <div className="info-card"><h4>Licenses Don't Transfer</h4><p>Insurance licenses are personal. The buyer must hold their own active license in each state where your clients reside before any clients are transferred. Verify this before signing anything.</p></div>
              <div className="info-card"><h4>Asset Purchase Agreement Required</h4><p>Every book sale needs a formal APA specifying what's being sold, the purchase price, payment terms, non-compete clause, representations, and warranties from both parties.</p></div>
              <div className="info-card"><h4>Non-Compete Clauses Are Standard</h4><p>Buyers typically require a 2–3 year non-compete restricting the seller from soliciting the same clients. Scope and duration are negotiable — have an attorney review before signing.</p></div>
              <div className="info-card"><h4>Payment Structures Vary</h4><p>Lump sum, installment payments, or earn-out structures (based on client retention post-sale) are all common. Each has different risk profiles for buyer and seller. A financial or legal advisor can help you choose.</p></div>
              <div className="info-card"><h4>Carrier Appointments Transfer Separately</h4><p>Carrier appointments cannot be assigned — they must be applied for by the buyer with each carrier. Most carriers have a transfer of appointment process. This takes 30–90 days per carrier.</p></div>
              <div className="info-card"><h4>State Law Governs the Transaction</h4><p>Business sale laws vary by state. A business transaction attorney in your state (not a general practice lawyer) is the right person to review your APA and ensure compliance with local requirements.</p></div>
            </div>
          </div>

          {/* HIPAA + CMS */}
          <div className="res-section" id="hipaa">
            <h2>🏥 HIPAA + CMS: What Actually Applies</h2>
            <p><strong>The most important thing to understand:</strong> CMS's Medicare Communications and Marketing Guidelines (MCMG) govern how agents market plans to beneficiaries. They do <strong>not</strong> govern how agents sell their own business to other licensed agents. A book of business sale is a B2B transaction.</p>
            <div className="info-cards">
              <div className="info-card"><h4>What DOES Apply: HIPAA</h4><p>Client health information — including names, dates of birth, health plan details, and contact info — is Protected Health Information (PHI) under HIPAA. You cannot share a client list until a signed NDA and, in many cases, a Business Associate Agreement (BAA) are in place. BidMyBook's NDA workflow handles this.</p></div>
              <div className="info-card"><h4>What Does NOT Apply: CMS Marketing Rules</h4><p>CMS rules (annual election periods, marketing restrictions, scope of appointment requirements) apply when selling plans to Medicare beneficiaries. They do not apply when you, as an agent, sell your business to another agent. This is a commonly misunderstood point.</p></div>
              <div className="info-card"><h4>What to Do Before Sharing Client Data</h4><p>1. Both parties sign NDA. 2. Consider having a BAA in place for full client records. 3. Share minimum necessary information for due diligence. 4. Full client list transfer occurs post-close, after APA is signed and payment is received or secured.</p></div>
              <div className="info-card"><h4>Client Notification</h4><p>Clients do not need to "consent" to a book sale — this is a business asset transfer, not a HIPAA disclosure that requires authorization. However, professional practice and client retention best practices strongly favor notifying clients of the transition before or at the time of transfer.</p></div>
            </div>
          </div>

          {/* TEMPLATES */}
          <div className="res-section" id="apa">
            <h2>📄 Templates & Downloads</h2>
            <p>Attorney-reviewed starting points for every document you'll need. These are templates — have a licensed attorney in your state review before using in any transaction. Included with every listing plan and buyer membership.</p>
            <div className="download-cards">
              {TEMPLATES.map(([icon, name, desc]) => (
                <div className="dl-card" key={name}>
                  <div className="dl-icon">{icon}</div>
                  <div className="dl-name">{name}</div>
                  <div className="dl-desc">{desc}</div>
                  <Link to="/sell" className="dl-btn">Get Access</Link>
                </div>
              ))}
            </div>
          </div>

          {/* ATTORNEYS */}
          <div className="res-section" id="attorneys">
            <h2>🤝 Insurance M&A Attorney Directory</h2>
            <div style={{ background: 'var(--gold3)', border: '1px solid rgba(201,150,42,.3)', borderRadius: 4, padding: '20px 24px', marginBottom: 28, fontSize: 14, color: 'var(--slate)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--ink)' }}>Important:</strong> BidMyBook does not endorse or recommend any specific attorney. This directory lists attorneys who have indicated experience with insurance agency and book of business transactions. Always conduct your own due diligence when selecting legal counsel. This list is for informational purposes only.
            </div>
            <p>These attorneys have experience with insurance book of business sales. Contact them directly — they are not affiliated with BidMyBook.</p>
            <Reveal>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))', gap: 16, marginTop: 28 }}>
                {[
                  ['Florida', 'Insurance M&A · Medicare Books'],
                  ['Texas', 'Insurance M&A · Business Sales'],
                  ['Ohio', 'Insurance Law · Book Sales'],
                  ['Arizona · NC · GA + 11 More States', 'All Major States Covered'],
                ].map(([state, tags]) => (
                  <div key={state} style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: 4, padding: 24 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>{state}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Available Upon Registration</div>
                    <div style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 12 }}>{tags}</div>
                    <Link to="/sell" style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 600, textDecoration: 'none' }}>Get Access →</Link>
                  </div>
                ))}
              </div>
            </Reveal>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 20 }}>
              Are you an attorney specializing in insurance agency transactions? <Link to="/about#contact" style={{ color: 'var(--gold)' }}>Contact us to be listed →</Link>
            </p>
          </div>

          {/* CARRIER TRANSFER */}
          <div className="res-section" id="transfer">
            <h2>🔄 Carrier Transfer Guide</h2>
            <p>Carrier appointments cannot be assigned or transferred — the buyer must apply for their own appointments with each carrier. Here's what to expect:</p>
            <div className="info-cards">
              <div className="info-card"><h4>Timeline: 30–90 Days Per Carrier</h4><p>Most major Medicare carriers (Humana, Aetna, UnitedHealthcare, BCBS plans, Mutual of Omaha) process transfer of appointment requests within 30–90 days. Plan your transition period accordingly.</p></div>
              <div className="info-card"><h4>What the Seller Must Do</h4><p>Cooperate with the buyer's carrier applications, provide client lists (post-close) in the carrier's required format, and assist during the transition period (typically 60–90 days post-close per your APA).</p></div>
              <div className="info-card"><h4>What the Buyer Must Do</h4><p>Apply for appointments with each relevant carrier in each relevant state. Some carriers require face-to-face or phone interview. Complete all required product certifications (especially Medicare Advantage AHIP).</p></div>
              <div className="info-card"><h4>Commission During Transition</h4><p>Commissions typically continue to the seller until appointment is transferred to the buyer. The APA should specify exactly how transition-period commissions are handled — this is negotiable and important to get in writing.</p></div>
            </div>
          </div>
        </main>
      </div>

      <section className="final-cta" style={{ padding: '80px 5%' }}>
        <h2 style={{ fontSize: 'clamp(32px,4vw,52px)' }}>Ready to List Your Book?</h2>
        <p>You now know more about this process than 90% of agents. The next step is getting your book in front of buyers.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List My Book — From $99 →</Link>
        </div>
      </section>
    </>
  )
}
