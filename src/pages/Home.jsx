import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { getListings } from '../lib/store'
import { TESTIMONIALS, STATS, BUYER_MANDATES } from '../lib/data'
import { getSaved, toggleSaved } from '../lib/store'

const TICKER = [
  'FL Gulf Coast MA Book · 312 Clients · SOLD $289K',
  'Ohio Med Supp · 198 Clients · ACTIVE',
  'TX Multi-Line · $312K Annual Comms · 3 BIDS',
  'AZ Medicare Advantage · 440 Clients · UNDER OFFER',
  'NC Med Supp · 96% Retention · NEW LISTING',
  'GA Life + Medicare · 280 Clients · BIDDING NOW',
]

export default function Home() {
  const [listings, setListings] = useState([])
  const [saved, setSaved] = useState(getSaved())
  useEffect(() => { getListings().then(setListings) }, [])

  const featured = listings.filter((l) => l.status !== 'sold').slice(0, 3)
  const sold = listings.filter((l) => l.status === 'sold').slice(0, 3)
  const hero = TESTIMONIALS.find((t) => t.hero)
  const rest = TESTIMONIALS.filter((t) => !t.hero)

  return (
    <>
      <Seo
        title="BidMyBook — Buy & Sell Medicare & Insurance Books of Business"
        description="The #1 marketplace to buy and sell Medicare and insurance books of business. Verified buyers. NDA-protected listings. Flat fees, no commission."
      />

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-glow" />
        <div className="hero-accent" />
        <div className="hero-eyebrow">The Medicare & Insurance Marketplace — BidMyBook.com</div>
        <h1>Your Book.<br />Their <span className="gold">Bids.</span><br />Your <span className="gold">Payday.</span></h1>
        <p className="hero-sub">"The money you leave on the table at retirement<br />is the money you earned and forgot to collect."</p>
        <p className="hero-body">
          BidMyBook is the only marketplace built <strong>exclusively for Medicare and insurance agents</strong> who are ready to monetize their book of business. Verified buyers compete for your clients. You choose the winner.
        </p>
        <div className="hero-actions">
          <Link to="/listings" className="btn btn-gold">Browse Books for Sale →</Link>
          <Link to="/valuation" className="hero-ghost">→ What's My Book Worth? Free Valuation</Link>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="stat-num">2.5×</div><div className="stat-lbl">Top Multiple Paid</div></div>
          <div className="hero-stat"><div className="stat-num">$48M+</div><div className="stat-lbl">In Commissions Listed</div></div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span className="ticker-item" key={i}><span className="ticker-dot" />{t}</span>
          ))}
        </div>
      </div>

      {/* PROOF BAR */}
      <div className="proof-bar">
        <div className="proof-item"><span className="proof-icon">🔒</span><span className="proof-text">NDA-Protected Listings</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">✓</span><span className="proof-text">License-Verified Buyers</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">⚡</span><span className="proof-text">Medicare · Med Supp · Life · P&C</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">🤝</span><span className="proof-text">Attorney Network by State</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">📋</span><span className="proof-text">APA Templates Included</span></div>
      </div>

      {/* FEATURED LISTINGS */}
      <section className="section cream-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 40 }}>
            <div>
              <div className="section-tag">Live on the Marketplace</div>
              <h2 className="section-h2">Books for Sale <em>Right Now.</em></h2>
            </div>
            <Link to="/listings" className="btn btn-outline-dark btn-sm">View All Listings →</Link>
          </div>
          <Reveal>
            <div className="listings-grid">
              {featured.map((l) => (
                <ListingCard key={l.id} listing={l} saved={saved.includes(l.id)} onToggleSave={(id) => setSaved(toggleSaved(id))} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TWO SIDED VALUE PROP */}
      <section className="two-sided">
        <div className="side side-sell">
          <div className="side-rule" />
          <div className="section-tag" style={{ color: 'rgba(255,255,255,.3)' }}>For Sellers</div>
          <h2>Turn Your Renewals<br />Into a <em>Lump Sum.</em></h2>
          <p>You built recurring revenue. BidMyBook puts it in front of licensed, serious buyers who understand what it's worth — without exposing your clients prematurely.</p>
          <ul className="side-features">
            <li><span className="feat-check">✦</span> Fully anonymous until you approve NDA</li>
            <li><span className="feat-check">✦</span> Multiple buyers means competitive bids</li>
            <li><span className="feat-check">✦</span> Medicare, Med Supp, Life, Annuity & P&C</li>
            <li><span className="feat-check">✦</span> Partial book sales fully supported</li>
            <li><span className="feat-check">✦</span> Valuation tool built in — know your number</li>
          </ul>
          <Link to="/sell" className="btn btn-gold">List My Book →</Link>
        </div>
        <div className="side side-buy">
          <div className="section-tag" style={{ color: 'var(--slate)' }}>For Buyers</div>
          <h2>Acquire Revenue<br />With <em>Confidence.</em></h2>
          <p>Skip years of cold calls. Search verified books by state, product type, client count, and commission size. Connect with motivated, retiring sellers.</p>
          <ul className="side-features">
            <li><span className="feat-check">✦</span> Filter by state, type, size & multiple range</li>
            <li><span className="feat-check">✦</span> Retention rates and carrier mix disclosed upfront</li>
            <li><span className="feat-check">✦</span> One-click NDA to unlock full financials</li>
            <li><span className="feat-check">✦</span> Due diligence checklist included</li>
            <li><span className="feat-check">✦</span> Attorney referrals by state available</li>
          </ul>
          <Link to="/listings" className="btn btn-dark">Browse Listings →</Link>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-section">
        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat-block" key={s.label}>
              <div className="stat-big">{s.value}</div>
              <div className="stat-desc">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RECENTLY SOLD — social proof + comps */}
      {sold.length > 0 && (
        <section className="section white-section">
          <div className="container">
            <div className="text-center">
              <div className="section-tag">Recently Sold</div>
              <h2 className="section-h2">Real Deals. <em>Real Closings.</em></h2>
              <p className="section-sub center-sub" style={{ margin: '0 auto' }}>Sold listings stay public so you can see actual multiples paid — the market data nobody else in this industry will show you.</p>
            </div>
            <Reveal>
              <div className="listings-grid" style={{ marginTop: 50 }}>
                {sold.map((l) => <ListingCard key={l.id} listing={l} />)}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* WHY BIDMYBOOK */}
      <section className="section cream-section">
        <div className="container">
          <div className="section-tag">Why BidMyBook Wins</div>
          <h2 className="section-h2">The Competition Is a<br />Bulletin Board. <em>We're a Marketplace.</em></h2>
          <p className="section-sub">Generic business-for-sale sites treat Medicare agents like a footnote. Neither the tools nor the buyers are built for you.</p>
          <Reveal>
            <div className="compare-wrap">
              <div className="compare-col compare-bad">
                <div className="compare-head">❌ The Old Way</div>
                <ul className="compare-list">
                  <li><span className="ci-bad">✗</span> Generic broker sites — not insurance specific</li>
                  <li><span className="ci-bad">✗</span> No NDA — your client list goes to tire-kickers</li>
                  <li><span className="ci-bad">✗</span> Zero buyer vetting — anyone can contact you</li>
                  <li><span className="ci-bad">✗</span> Listings mixed with restaurants and laundromats</li>
                  <li><span className="ci-bad">✗</span> No Medicare valuation tools or guidance</li>
                  <li><span className="ci-bad">✗</span> No APA templates, no due diligence support</li>
                  <li><span className="ci-bad">✗</span> No attorney network — you're on your own</li>
                  <li><span className="ci-bad">✗</span> Facebook groups with zero legal protection</li>
                </ul>
              </div>
              <div className="compare-col compare-good">
                <div className="compare-head">✦ BidMyBook</div>
                <ul className="compare-list">
                  <li><span className="ci-good">✦</span> Built exclusively for Medicare & insurance agents</li>
                  <li><span className="ci-good">✦</span> NDA required before any client data is shared</li>
                  <li><span className="ci-good">✦</span> Buyers verify active license before searching</li>
                  <li><span className="ci-good">✦</span> Medicare, Med Supp, Life, Annuity & P&C only</li>
                  <li><span className="ci-good">✦</span> MA vs. Med Supp valuation tool built in</li>
                  <li><span className="ci-good">✦</span> APA templates + due diligence kits included</li>
                  <li><span className="ci-good">✦</span> Vetted M&A attorney directory by state</li>
                  <li><span className="ci-good">✦</span> HIPAA-compliant workflow from day one</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BUYERS SEEKING */}
      <section className="section dark-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">Demand Side</div>
            <h2 className="section-h2 light">Buyers Are Already <em>Searching.</em></h2>
            <p className="section-sub center-sub" style={{ color: 'rgba(255,255,255,.45)', margin: '0 auto' }}>
              Active buyer mandates on the platform right now. If your book matches one of these, your listing gets pushed to that buyer on day one.
            </p>
          </div>
          <Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 18, marginTop: 56, maxWidth: 1100, marginLeft: 'auto', marginRight: 'auto' }}>
              {BUYER_MANDATES.map((m) => (
                <div key={m.id} style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 6, padding: '24px 26px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: 'rgba(255,255,255,.85)' }}>{m.title}</div>
                    {m.verified && <span className="badge badge-verified">✓ Verified</span>}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,.45)', lineHeight: 1.6, marginBottom: 12 }}>{m.criteria}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gold)' }}>{m.budget}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="text-center" style={{ marginTop: 48 }}>
            <Link to="/sell" className="btn btn-gold">Match My Book to Buyers →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section cream-section">
        <div className="container">
          <div className="section-tag">Real Deals. Real People.</div>
          <h2 className="section-h2">Agents Who Got<br />What They <em>Deserved.</em></h2>
          <Reveal>
            <div className="testi-grid">
              {hero && (
                <div className="testi testi-hero">
                  <div>
                    <div className="testi-stars">★★★★★</div>
                    <p className="testi-text">"{hero.text}"</p>
                    <div className="testi-author">
                      <div className="testi-avatar">{hero.avatar}</div>
                      <div><div className="testi-name">{hero.name}</div><div className="testi-role">{hero.role}</div></div>
                    </div>
                  </div>
                  <div className="sale-badge">
                    <div className="sb-label">✦ Sold For</div>
                    <div className="sb-amount">{hero.soldFor}</div>
                    <div className="sb-sub">{hero.soldSub}</div>
                  </div>
                </div>
              )}
              {rest.map((t) => (
                <div className="testi" key={t.name}>
                  <div className="testi-stars">★★★★★</div>
                  <p className="testi-text">"{t.text}"</p>
                  <div className="testi-author">
                    <div className="testi-avatar">{t.avatar}</div>
                    <div><div className="testi-name">{t.name}</div><div className="testi-role">{t.role}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS PREVIEW */}
      <section className="section dark-section">
        <div className="container">
          <div className="section-tag">The Process</div>
          <h2 className="section-h2 light">Four Steps.<br />Zero Guesswork.</h2>
          <Reveal>
            <div className="steps">
              <div className="step">
                <div className="step-num">01</div>
                <h3>Create Your Profile</h3>
                <p>Sellers list anonymously. Buyers verify their active license. Both sides are real before anyone sees anything sensitive.</p>
              </div>
              <div className="step">
                <div className="step-num">02</div>
                <h3>List or Search</h3>
                <p>Sellers enter structured metrics. Buyers filter by state, type, size, and multiple. High-level data only — no client names.</p>
              </div>
              <div className="step">
                <div className="step-num">03</div>
                <h3>NDA & Due Diligence</h3>
                <p>Buyer requests NDA with one click. Once signed, full financials unlock. Our templates guide you both to a clean offer.</p>
              </div>
              <div className="step">
                <div className="step-num">04</div>
                <h3>Close & Transfer</h3>
                <p>Finalize your Asset Purchase Agreement. Coordinate carrier transfers. Our attorney network is available by state.</p>
              </div>
            </div>
          </Reveal>
          <div className="text-center" style={{ marginTop: 52 }}>
            <Link to="/how-it-works" className="btn btn-outline">See Full Process →</Link>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <div className="guarantee">
        <Reveal className="g-inner">
          <div className="g-badge"><div className="g-num">60</div><div className="g-lbl">Day Promise</div></div>
          <div className="g-text">
            <h3>We Stand Behind<br />Every Listing.</h3>
            <p>List with Seller Pro and receive zero qualified buyer inquiries in 60 days? We'll extend your listing, conduct a personal valuation review, and relaunch your campaign at no charge. We only win when you close.</p>
          </div>
        </Reveal>
      </div>

      {/* FINAL CTA */}
      <section className="final-cta">
        <h2>Your Book Is Worth<br />More Than You <em>Think.</em></h2>
        <p>Stop waiting for the "right time." The right time was last year. The second best time is right now.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List My Book — From $99</Link>
          <Link to="/listings" className="cta-secondary">I want to buy a book first →</Link>
        </div>
        <div className="final-reassure">
          <div className="r-item">🔒 NDA-Protected</div>
          <div className="r-item">✓ Verified Buyers</div>
          <div className="r-item">⚡ List in 10 Min</div>
          <div className="r-item">🤝 60-Day Guarantee</div>
          <div className="r-item">⚖️ HIPAA Compliant</div>
        </div>
      </section>
    </>
  )
}
