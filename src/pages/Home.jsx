import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq, Icon, useListings, Price, FoundingNote } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { HeroScene, Photo, hasPhoto } from '../components/art'
import { getSaved, toggleSaved } from '../lib/store'
import { isReal, isOpen } from '../lib/listings'
import { faqLd } from '../lib/head'
import { PRICES, NOW, FOUNDING, money } from '../lib/site'

export const HOME_FAQS = [
  { q: 'What is BidMyBook?', a: 'BidMyBook is an online marketplace where licensed insurance agents sell their books of business to other licensed agents and agencies. It focuses on Medicare Advantage, Medicare Supplement, life, annuity and P&C books. Sellers post an anonymous listing for a flat fee, buyers request an introduction, and both sides sign an NDA before any confidential information is shared.' },
  { q: 'How much is a Medicare book of business worth?', a: 'Published estimates from FMOs and industry advisors generally put Medicare books between 1.5 and 2.5 times annual renewal commissions. A book producing $100,000 a year in renewals would typically be priced between $150,000 and $250,000. Retention, client age, carrier mix and deal structure move the number within that range.' },
  { q: 'How much does it cost to list a book?', a: `${FOUNDING.active ? `During the founding offer, the first ${FOUNDING.sellers} sellers list free on Basic or pay $${FOUNDING.pro} for Pro. After that, a` : 'A'} listing costs $${PRICES.basic} (Basic) or $${PRICES.pro} (Pro), paid once. BidMyBook does not take a commission or success fee, so the seller keeps the full sale price. Payment is collected only after we have reviewed and approved the listing.` },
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
      <section className={`hero${hasPhoto('hero') ? ' has-photo' : ''}`}>
        <Photo name="hero" className="hero-photo" eager />
        <div className="hero-grid-bg" />
        <div className="hero-glow" />
        <div className="hero-accent" />
        <div className="hero-inner">
        <div className="hero-copy">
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
          <div className="hero-stat"><div className="stat-num">{NOW.basic === 0 ? '$0' : `$${NOW.basic}`}</div><div className="stat-lbl">{FOUNDING.active ? `Listing fee, first ${FOUNDING.sellers} sellers` : 'Flat listing fee'}</div></div>
          <div className="hero-stat"><div className="stat-num">0%</div><div className="stat-lbl">Commission on your sale</div></div>
          <div className="hero-stat"><div className="stat-num">NDA</div><div className="stat-lbl">Before documents are shared</div></div>
        </div>
        </div>
        <HeroScene />
        </div>
      </section>

      {/* LISTINGS */}
      <section className="section cream-section">
        <div className="container">
          <div className="split-head">
            <div>
              <div className="section-tag">{real.length > 0 ? 'On the market' : 'What a listing looks like'}</div>
              <h2 className="section-h2">{real.length > 0 ? <>Books for sale <em>now.</em></> : <>The numbers buyers see. <em>Nothing else.</em></>}</h2>
              {real.length === 0 && (
                <p className="section-sub">These are example listings. They show the detail every listing carries: renewal income, retention, client count, carrier mix and asking multiple, without the seller's name, agency or clients.</p>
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
          <Photo name="seller" className="side-photo" />
          <div className="section-tag" style={{ color: 'rgba(255,255,255,.45)' }}>For sellers</div>
          <h2>Turn your renewals<br />into a <em>sale price.</em></h2>
          <p>Put your renewals in front of licensed buyers who already understand Medicare, without telling the whole industry you're leaving.</p>
          <ul className="side-features">
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Your name and agency stay hidden until you approve a buyer</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Buyers in six states have asked us for books so far</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Sell the whole book, or one product line or state</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> Free valuation estimate before you list</li>
            <li><span className="feat-check"><Icon name="check" size={16} /></span> No payment until your listing is approved</li>
          </ul>
          <Link to="/sell" className="btn btn-gold">List my book</Link>
        </div>
        <div className="side side-buy">
          <Photo name="buyer" className="side-photo" />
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

      {/* PLANS */}
      <section className="section cream-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">Pricing</div>
            <h2 className="section-h2">What it costs.</h2>
            <p className="section-sub center-sub">Sellers pay once, after the listing is approved. Buyers browse free. Nobody pays a percentage of a sale.</p>
          </div>
          <FoundingNote who="seller" className="center" />
          <div className="plan-strip">
            <div className="plan-tile">
              <div className="pt-name">Seller Basic</div>
              <div className="pt-price"><Price plan="basic" /> <small>{NOW.basic === 0 ? 'founding offer' : 'once'}</small></div>
              <p>One anonymous listing for six months. Every buyer's license is checked before a request reaches you.</p>
              <Link to="/sell?plan=basic" className="btn btn-outline-dark btn-sm">List with Basic</Link>
            </div>
            <div className="plan-tile featured">
              <div className="pt-name">Seller Pro</div>
              <div className="pt-price"><Price plan="pro" /> <small>once</small></div>
              <p>Up to three listings for twelve months, shown first and emailed to every matching buyer. Includes a pricing review call and the <Link to="/statement-reader">commission statement reader</Link>.</p>
              <Link to="/sell?plan=pro" className="btn btn-gold btn-sm">List with Pro</Link>
            </div>
            <div className="plan-tile">
              <div className="pt-name">Buyer Access</div>
              <div className="pt-price"><Price plan="buyer" /> <small>{NOW.buyer === 0 ? 'founding offer' : 'a month'}</small></div>
              <p>Browsing and listing alerts are free. Subscribe when you want introductions to sellers, and cancel any time.</p>
              <Link to="/buyers" className="btn btn-outline-dark btn-sm">Register as a buyer</Link>
            </div>
          </div>
          <p className="text-center" style={{ marginTop: 30 }}><Link to="/pricing" className="text-link">Compare the plans line by line</Link></p>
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
                <p>A buyer who wants more sends a license number and a note. We check the license, the buyer subscribes to Buyer Access, and the request comes to you.</p>
              </div>
              <div className="step">
                <div className="step-num">03</div>
                <h3>NDA, then the details</h3>
                <p>You approve or decline each buyer. Once you both sign the NDA, you share commission statements and carrier detail directly.</p>
              </div>
              <div className="step">
                <div className="step-num">04</div>
                <h3>Agree terms and transfer</h3>
                <p>You negotiate price and structure, sign an asset purchase agreement with your attorneys, and the buyer files agent-of-record changes with each carrier.</p>
              </div>
            </div>
          </Reveal>
          <div className="text-center" style={{ marginTop: 52 }}>
            <Link to="/how-it-works" className="btn btn-outline">See the full process</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section white-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">Common questions</div>
            <h2 className="section-h2">What sellers ask <em>first.</em></h2>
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
            <p>If a Seller Pro listing gets no introduction request from a license-checked buyer in its first 60 days, we review the pricing with you, send the listing again to every registered buyer whose criteria match, and add 60 days to its term at no charge. It is a relaunch, not a cash refund.</p>
          </div>
        </Reveal>
      </div>

      {/* FINAL CTA */}
      <section className="final-cta">
        <h2>Find out what your book<br />is <em>worth.</em></h2>
        <p>The estimate is free and takes a minute. Listing takes about ten.</p>
        <div className="cta-group">
          <Link to="/valuation" className="btn btn-dark">Get a free estimate</Link>
          <Link to="/sell" className="cta-secondary">{NOW.basic === 0 ? 'List my book free' : `List my book, from $${NOW.basic}`}</Link>
        </div>
      </section>
    </>
  )
}
