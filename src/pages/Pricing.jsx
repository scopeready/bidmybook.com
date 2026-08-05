import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq } from '../components/ui'

const STACK = [
  { icon: '📋', name: '3 Featured Listings (12 months each)', sub: 'Homepage rotation + priority search placement', val: '$600' },
  { icon: '📬', name: 'Email Blast to Buyer Network', sub: 'Full buyer subscriber list on launch day', val: '$350' },
  { icon: '📊', name: 'Medicare Valuation Consultation', sub: '1-hour call with an insurance M&A specialist', val: '$400' },
  { icon: '📄', name: 'APA Template + Due Diligence Kit', sub: 'Attorney-reviewed, state-appropriate templates', val: '$800' },
  { icon: '⚖️', name: 'State M&A Attorney Referral', sub: 'Vetted, insurance-specific — no cold calling', val: '$300' },
  { icon: '🔒', name: 'NDA + HIPAA Workflow', sub: 'Automated, legally compliant, e-signature included', val: '$200' },
  { icon: '📝', name: 'Client Communication Template', sub: 'Professional handoff letter for your clients', val: '$150' },
  { icon: '🤝', name: '60-Day Satisfaction Guarantee', sub: 'Relisting + valuation review if no qualified offers', val: 'Priceless' },
]

const ROWS = [
  ['Active Listings', '1', '3', '—'],
  ['Listing Duration', '6 months', '12 months', '—'],
  ['Anonymous Until Approved', '✓', '✓', '—'],
  ['NDA Workflow', '✓', '✓', '✓'],
  ['Featured Placement', '—', '✓', '—'],
  ['Email Blast to Buyers', '—', '✓', '—'],
  ['Valuation Consultation', '—', '✓', '—'],
  ['APA Template Access', '✓', '✓', '✓'],
  ['Due Diligence Checklist', '✓', '✓', '✓'],
  ['Attorney Referral', '—', '✓', '—'],
  ['60-Day Guarantee', '—', '✓', '—'],
  ['Unlock Full Listing Financials', '—', '—', '✓'],
  ['New Listing Alerts', '—', '—', '✓'],
]

const FAQS = [
  { q: 'Do you take a commission on the sale?', a: 'Never. BidMyBook charges a flat listing fee for sellers and a monthly subscription for buyers. You keep 100% of your sale price. No percentage, no transaction fee, no closing cost — just the flat fee you paid to list. A traditional broker takes 8–12% — on a $300,000 book, that\'s $24,000–$36,000 out of your pocket.' },
  { q: 'Can I upgrade from Basic to Pro after listing?', a: 'Yes. You can upgrade at any time by paying the difference. Your listing will immediately be upgraded to featured placement and we\'ll send your email blast to our buyer network within 24 hours of upgrading.' },
  { q: 'What if my book sells in 2 weeks — do I get a refund?', a: 'The listing fee is non-refundable, but that\'s the point — you paid a one-time flat fee and sold your book for potentially hundreds of thousands of dollars. The fee is the cost of access to the marketplace, not a subscription you need to cancel.' },
  { q: 'Why do buyers pay monthly instead of per-listing?', a: 'A monthly subscription keeps buyers actively engaged and serious. A buyer paying $79/month is motivated to close a deal — they don\'t want to keep paying if they\'re not moving. That creates urgency that benefits sellers. It also lets serious buyers pursue multiple listings simultaneously without paying per-inquiry fees.' },
]

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing — BidMyBook" description="Flat listing fees for sellers, a modest monthly subscription for buyers. No commission — ever. Compare BidMyBook to a 10% broker fee." />

      <div className="page-hero">
        <div className="hero-tag">Transparent Pricing</div>
        <h1>No Commissions.<br /><em>No Surprises.</em></h1>
        <p>Sellers pay a flat listing fee. Buyers pay a modest monthly subscription. Nobody pays 10% of their deal to a middleman.</p>
      </div>

      {/* BROKER ANCHOR */}
      <div style={{ background: 'var(--gold)', padding: '26px 5%', textAlign: 'center' }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.6, maxWidth: 780, margin: '0 auto' }}>
          A traditional broker charges 8–12% of your sale. On a $300,000 book that's <span style={{ textDecoration: 'line-through' }}>$30,000</span>.
          On BidMyBook, it's <span style={{ background: 'var(--ink)', color: 'var(--gold)', padding: '3px 12px', borderRadius: 2 }}>$299. Flat. Done.</span>
        </p>
      </div>

      <section className="section dark-section" style={{ paddingTop: 80 }}>
        <Reveal>
          <div className="p-cards-grid">
            <div className="p-card">
              <div className="p-name">Seller Basic</div>
              <div className="p-for">For agents ready to list</div>
              <div className="p-price"><sup>$</sup>99</div>
              <div className="p-period">one-time listing fee</div>
              <div className="p-rule" />
              <ul className="p-features">
                <li><span className="pf-check">✓</span> 1 active listing — visible for 6 months</li>
                <li><span className="pf-check">✓</span> 100% anonymous until you approve NDA</li>
                <li><span className="pf-check">✓</span> Buyer interest email notifications</li>
                <li><span className="pf-check">✓</span> NDA workflow included</li>
                <li><span className="pf-check">✓</span> APA template access</li>
                <li><span className="pf-check">✓</span> Due diligence checklist</li>
              </ul>
              <Link to="/sell" className="p-btn p-btn-outline">List My Book</Link>
            </div>

            <div className="p-card featured">
              <div className="p-badge">Most Popular</div>
              <div className="p-name">Seller Pro</div>
              <div className="p-for">For agents who want top dollar</div>
              <div className="p-price"><sup>$</sup>299</div>
              <div className="p-period">one-time listing fee</div>
              <div className="p-rule" />
              <ul className="p-features">
                <li><span className="pf-check">✓</span> 3 active listings — 12 months each</li>
                <li><span className="pf-check">✓</span> Featured homepage placement</li>
                <li><span className="pf-check">✓</span> Email blast to full buyer network on launch day</li>
                <li><span className="pf-check">✓</span> Valuation consultation included</li>
                <li><span className="pf-check">✓</span> Priority buyer matching</li>
                <li><span className="pf-check">✓</span> Deal progress dashboard</li>
                <li><span className="pf-check">✓</span> State M&A attorney referral</li>
                <li><span className="pf-check">✓</span> Client communication template</li>
                <li><span className="pf-check">✓</span> 60-day satisfaction guarantee</li>
              </ul>
              <Link to="/sell" className="p-btn p-btn-gold">Get Maximum Exposure</Link>
            </div>

            <div className="p-card">
              <div className="p-name">Buyer Access</div>
              <div className="p-for">For agents & agencies acquiring books</div>
              <div className="p-price"><sup>$</sup>79</div>
              <div className="p-period">per month — cancel anytime</div>
              <div className="p-rule" />
              <ul className="p-features">
                <li><span className="pf-check">✓</span> Unlock all full listing financials</li>
                <li><span className="pf-check">✓</span> Unlimited NDA requests</li>
                <li><span className="pf-check">✓</span> New listing alerts — state + type</li>
                <li><span className="pf-check">✓</span> Save and compare listings</li>
                <li><span className="pf-check">✓</span> Direct seller messaging (post-NDA)</li>
                <li><span className="pf-check">✓</span> Due diligence checklist toolkit</li>
                <li><span className="pf-check">✓</span> APA template access</li>
              </ul>
              <Link to="/listings" className="p-btn p-btn-outline">Start Searching</Link>
            </div>
          </div>
        </Reveal>
        <p style={{ textAlign: 'center', marginTop: 30, fontSize: 14, color: 'rgba(255,255,255,.35)', maxWidth: 700, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>
          💡 <strong style={{ color: 'rgba(255,255,255,.65)' }}>Why do buyers pay?</strong> Because it's the single most valuable thing we do for sellers. A buyer who pays $79/month is serious. That one filter eliminates every tire-kicker and keeps sellers' time protected.
        </p>

        {/* VALUE STACK */}
        <div className="text-center" style={{ marginTop: 100 }}>
          <div className="section-tag">The Full Value</div>
          <h2 className="section-h2 light">What $299 Actually Buys You.</h2>
          <p className="section-sub center-sub" style={{ color: 'rgba(255,255,255,.4)', margin: '0 auto' }}>Every component of Seller Pro — and what it would cost to assemble it yourself.</p>
        </div>
        <Reveal>
          <div className="stack-wrap">
            <div className="stack-head">
              <h3>Seller Pro — Full Package</h3>
              <span>Real-world cost to assemble separately</span>
            </div>
            {STACK.map((s) => (
              <div className="stack-row" key={s.name}>
                <div className="stack-left">
                  <span className="stack-icon">{s.icon}</span>
                  <div>
                    <div className="stack-name">{s.name}</div>
                    <div className="stack-sub">{s.sub}</div>
                  </div>
                </div>
                <div className="stack-val">{s.val}</div>
              </div>
            ))}
            <div className="stack-total">
              <div className="label">Total Real-World Value</div>
              <div><span className="total-old">$2,800</span><span className="total-new">$299</span></div>
            </div>
          </div>
        </Reveal>

        {/* COMPARE TABLE */}
        <div className="text-center" style={{ marginTop: 100 }}>
          <div className="section-tag">Full Comparison</div>
          <h2 className="section-h2 light">Everything Side by Side.</h2>
        </div>
        <Reveal>
          <div className="table-scroll">
            <div className="ctable">
              <div className="ctable-head">
                <div>Feature</div><div>Basic — $99</div><div className="featured-col">Pro — $299</div><div>Buyer — $79/mo</div>
              </div>
              {ROWS.map(([f, b, p, buy]) => (
                <div className="ctable-row" key={f}>
                  <div>{f}</div>
                  <div className={b === '✓' ? 'c-yes' : b === '—' ? 'c-no' : ''}>{b}</div>
                  <div className={`featured-col ${p === '✓' ? 'c-yes' : p === '—' ? 'c-no' : ''}`}>{p}</div>
                  <div className={buy === '✓' ? 'c-yes' : buy === '—' ? 'c-no' : ''}>{buy}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* GUARANTEE */}
      <div className="guarantee">
        <Reveal className="g-inner">
          <div className="g-badge"><div className="g-num">60</div><div className="g-lbl">Day Promise</div></div>
          <div className="g-text">
            <h3>Zero Risk for Sellers.</h3>
            <p>List with Seller Pro and get zero qualified buyer inquiries in 60 days? We extend your listing at no charge, conduct a personal valuation review, and relaunch your email campaign to our entire buyer network. No fine print. We only succeed when you close.</p>
          </div>
        </Reveal>
      </div>

      {/* FAQ */}
      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">Pricing Questions</div>
          <h2 className="section-h2">Common Pricing Questions.</h2>
        </div>
        <Faq items={FAQS} />
      </section>

      {/* CTA */}
      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(36px,5vw,64px)' }}>Start Today.<br />From $99.</h2>
        <p>No commission. No percentage. No middleman taking a cut of your life's work.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List My Book →</Link>
          <Link to="/listings" className="cta-secondary">I want to buy a book first →</Link>
        </div>
      </section>
    </>
  )
}
