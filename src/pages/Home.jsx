import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq, Icon, useListings } from '../components/ui'
import ListingCard from '../components/ListingCard'
import BuyerAlertForm from '../components/BuyerAlertForm'
import { getSaved, toggleSaved } from '../lib/store'
import { isReal, isOpen } from '../lib/listings'
import { faqLd } from '../lib/head'
import { PRICES } from '../lib/site'

export const HOME_FAQS = [
  { q: 'What is BidMyBook?', a: 'BidMyBook is an online marketplace where licensed insurance agents sell their books of business to other licensed agents and agencies. It focuses on Medicare Advantage, Medicare Supplement, life, annuity and P&C books. Sellers post an anonymous listing for a flat fee, buyers request an introduction, and both sides sign an NDA before any confidential information is shared.' },
  { q: 'How much is a Medicare book of business worth?', a: 'Published estimates from FMOs and industry advisors generally put Medicare books between 1.5 and 2.5 times annual renewal commissions. A book producing $100,000 a year in renewals would typically be priced between $150,000 and $250,000. Retention, client age, carrier mix and deal structure move the number within that range.' },
  { q: 'How much does it cost to list a book?', a: `A listing costs $${PRICES.basic} (Basic) or $${PRICES.pro} (Pro), paid once. BidMyBook does not take a commission or success fee, so the seller keeps the full sale price. Payment is collected only after we have reviewed and approved the listing.` },
  { q: 'Will my clients or my carrier find out I am selling?', a: 'Not from the listing. A listing shows the state, product mix, client count, renewal income and retention, and nothing that identifies you or your clients. You decide which buyers learn who you are, and only after they have signed an NDA.' },
  { q: 'Who can buy a book on BidMyBook?', a: 'Licensed insurance agents and agencies. We check each buyer\'s license before passing a request to a seller, and the seller approves or declines every introduction.' },
  { q: 'Can I sell only part of my book?', a: 'Yes. Sellers can list one product line, one state or one carrier block and keep the rest. Whether a partial transfer is possible depends on each carrier\'s agent-of-record rules, so confirm with your carriers before you set a price.' },
]

export default function Home() {
  const { listings } = useListings()
  const [saved, setSaved] = useState([])
  useEffect(() => { setSaved(getSaved()) }, [])

  const real = listings.filter((l) => isReal(l) && isOpen(l)).slice(0, 3)
  const examples = listings.filter((l) => l.sample).slice(0, 3)
  const showing = real.length > 0 ? real : examples

  return (
    <>
      <Seo path="/" jsonLd={[faqLd(HOME_FAQS)]} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-glow" />
        <div className="hero-accent" />
        <div className="hero-eyebrow">The marketplace for Medicare &amp; insurance books of business</div>
        <h1>Your Book.<br />Their <span className="gold">Bids.</span><br />Your <span className="gold">Payday.</span></h1>
        <p className="hero-body">
          BidMyBook is where licensed agents sell their Medicare, life and P&amp;C books of business to other licensed agents. You list anonymously for a flat fee, choose which buyers see your numbers, and keep <strong>100% of the sale price</strong>.
        </p>
        <div className="hero-actions">
          <Link to="/sell" className="btn btn-gold">List your book</Link>
          <Link to="/valuation" className="hero-ghost">See what your book is worth</Link>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="stat-num">${PRICES.basic}</div><div className="stat-lbl">Flat listing fee</div></div>
          <div className="hero-stat"><div className="stat-num">0%</div><div className="stat-lbl">Commission on your sale</div></div>
          <div className="hero-stat"><div className="stat-num">NDA</div><div className="stat-lbl">Before documents are shared</div></div>
        </div>
      </section>

      {/* PROOF BAR */}
      <div className="proof-bar">
        <div className="proof-item"><Icon name="lock" size={17} /><span className="proof-text">Anonymous listings</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><Icon name="shield" size={17} /><span className="proof-text">Buyer licenses checked</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><Icon name="doc" size={17} /><span className="proof-text">NDA before disclosure</span></div>
        <div className="proof-divider" />
        <div className="proof-item"><Icon name="tag" size={17} /><span className="proof-text">Flat fee, no commission</span></div>
      </div>

      {/* LISTINGS */}
      <section className="section cream-section">
        <div className="container">
          <div className="split-head">
            <div>
              <div className="section-tag">{real.length > 0 ? 'On the market' : 'What a listing looks like'}</div>
              <h2 className="section-h2">{real.length > 0 ? <>Books for sale <em>now.</em></> : <>The numbers buyers see. <em>Nothing else.</em></>}</h2>
              {real.length === 0 && (
                <p className="section-sub">These are example listings. They show the detail every listing carries: renewal income, retention, client count, carrier mix and asking multiple, with nothing that identifies the seller.</p>
              )}
            </div>
            <Link to="/listings" className="btn btn-outline-dark btn-sm">Browse listings</Link>
          </div>
          <div className="listings-grid">
            {showing.map((l) => (
              <ListingCard key={l.id} listing={l} saved={saved.includes(l.id)} onToggleSave={(id) => setSaved(toggleSaved(id))} />
            ))}
          </div>
        </div>
      </section>

      {/* TWO SIDED */}
      <section className="two-sided">
        <div className="side side-sell">
          <div className="side-rule" />
          <div className="section-tag" style={{ color: 'rgba(255,255,255,.45)' }}>For sellers</div>
          <h2>Turn your renewals<br />into a <em>sale price.</em></h2>
          <p>You spent years building recurring income. Put it in front of licensed buyers who already understand Medicare renewals, without telling the whole industry you're leaving.</p>
          <ul className="side-features">
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Your name and agency stay hidden until you approve a buyer</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> More than one buyer can make an offer</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Sell the whole book, or one product line or state</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Free valuation estimate before you list</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> No payment until your listing is approved</li>
          </ul>
          <Link to="/sell" className="btn btn-gold">List my book</Link>
        </div>
        <div className="side side-buy">
          <div className="section-tag" style={{ color: 'var(--slate)' }}>For buyers</div>
          <h2>Buy renewals instead of<br />building them <em>one client at a time.</em></h2>
          <p>Every listing leads with the figures that drive value, so you can rule a book in or out in a minute. Tell us what you're looking for and we'll email you when it's listed.</p>
          <ul className="side-features">
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Renewal income, retention and carrier mix on every listing</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Asking price shown as a multiple of renewals</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Sellers' licenses are checked before a listing goes live</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Free alerts by state and product line</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> A due diligence checklist to work from</li>
          </ul>
          <Link to="/buyers" className="btn btn-dark">Register as a buyer</Link>
        </div>
      </section>

      {/* COST COMPARISON */}
      <section className="section white-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">What selling costs</div>
            <h2 className="section-h2">A flat fee instead of <em>a cut of your sale.</em></h2>
            <p className="section-sub center-sub">Business brokers usually charge a success fee of around 10% of the sale price. BidMyBook charges a listing fee once, and nothing when you close.</p>
          </div>
          <Reveal>
            <div className="table-scroll" style={{ maxWidth: 860, margin: '44px auto 0' }}>
              <table className="val-table">
                <thead>
                  <tr><th>Sale price</th><th>10% broker success fee</th><th>BidMyBook Pro listing</th><th>You keep the difference</th></tr>
                </thead>
                <tbody>
                  <tr><td>$100,000</td><td>$10,000</td><td className="highlight">${PRICES.pro}</td><td>$9,701</td></tr>
                  <tr><td>$250,000</td><td>$25,000</td><td className="highlight">${PRICES.pro}</td><td>$24,701</td></tr>
                  <tr><td>$500,000</td><td>$50,000</td><td className="highlight">${PRICES.pro}</td><td>$49,701</td></tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="table-note">A broker does more hands-on work than a marketplace: packaging, negotiating and managing the closing. If you want that service, a broker may be worth the fee. If you can run your own sale with an attorney, a flat listing keeps the money in your pocket. <Link to="/guides/ways-to-sell-your-book">Compare your options</Link>.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section dark-section">
        <div className="container">
          <div className="section-tag">The process</div>
          <h2 className="section-h2 light">How a sale works.</h2>
          <Reveal>
            <div className="steps">
              <div className="step">
                <div className="step-num">01</div>
                <h3>List anonymously</h3>
                <p>Enter your book's numbers in about ten minutes. No client names, no agency name. We review the listing and check your license before it goes live.</p>
              </div>
              <div className="step">
                <div className="step-num">02</div>
                <h3>Buyers ask for an introduction</h3>
                <p>A buyer who wants more submits a license number and a note. We check the license and pass the request to you.</p>
              </div>
              <div className="step">
                <div className="step-num">03</div>
                <h3>NDA, then the details</h3>
                <p>You approve or decline each buyer. Once you both sign the NDA, you share commission statements and carrier detail directly.</p>
              </div>
              <div className="step">
                <div className="step-num">04</div>
                <h3>Agree terms and transfer</h3>
                <p>You negotiate price and structure, sign an asset purchase agreement with your attorneys, and file agent-of-record changes with each carrier.</p>
              </div>
            </div>
          </Reveal>
          <div className="text-center" style={{ marginTop: 52 }}>
            <Link to="/how-it-works" className="btn btn-outline">See the full process</Link>
          </div>
        </div>
      </section>

      {/* BUYERS */}
      <section className="section cream-section" id="buyers">
        <div className="container">
          <div className="buyer-split">
            <div>
              <div className="section-tag">For buyers</div>
              <h2 className="section-h2">Tell us what you want to <em>acquire.</em></h2>
              <p className="section-sub">We're a new marketplace and listings arrive one at a time. Register your criteria and we'll email you when a matching book is listed, before it's promoted anywhere else.</p>
              <ul className="plain-list">
                <li>Free to register. You pay nothing until you want an introduction.</li>
                <li>Sellers see that real buyers are waiting, which brings more books to market.</li>
                <li>Licensed agents in six states have already asked us for books to buy.</li>
              </ul>
            </div>
            <BuyerAlertForm source="home" compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section white-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">Common questions</div>
            <h2 className="section-h2">Selling a book of business, <em>answered.</em></h2>
          </div>
          <Faq items={HOME_FAQS} />
          <p className="text-center" style={{ marginTop: 34 }}><Link to="/guides" className="text-link">Read the guides: valuation, deal structures, carrier transfers and compliance</Link></p>
        </div>
      </section>

      {/* GUARANTEE */}
      <div className="guarantee">
        <Reveal className="g-inner">
          <div className="g-badge"><div className="g-num">60</div><div className="g-lbl">Day promise</div></div>
          <div className="g-text">
            <h3>The 60-day Pro promise.</h3>
            <p>If a Seller Pro listing gets no qualified buyer inquiry in its first 60 days, we extend it at no charge, review the pricing with you, and send it again to every registered buyer whose criteria match.</p>
          </div>
        </Reveal>
      </div>

      {/* FINAL CTA */}
      <section className="final-cta">
        <h2>Find out what your book<br />is <em>worth.</em></h2>
        <p>The estimate is free and takes a minute. Listing takes about ten.</p>
        <div className="cta-group">
          <Link to="/valuation" className="btn btn-dark">Get a free estimate</Link>
          <Link to="/sell" className="cta-secondary">List my book, from ${PRICES.basic}</Link>
        </div>
      </section>
    </>
  )
}
