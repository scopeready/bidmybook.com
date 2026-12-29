import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq, Icon, PageHero, Price } from '../components/ui'
import { faqLd, breadcrumbLd } from '../lib/head'
import { PRICES, NOW, FOUNDING } from '../lib/site'

const ROWS = [
  ['Listings included', '1', 'Up to 3', 'n/a'],
  ['Listing duration', '6 months', '12 months', 'n/a'],
  ['Anonymous until you approve a buyer', 'yes', 'yes', 'n/a'],
  ['Listing review and license check', 'yes', 'yes', 'yes'],
  ['Standard mutual NDA form for both parties', 'yes', 'yes', 'yes'],
  ['Shown first on the home and listings pages', 'no', 'yes', 'n/a'],
  ['Emailed to matching registered buyers', 'no', 'yes', 'n/a'],
  ['Pricing review call', 'no', 'yes', 'n/a'],
  ['Commission statement reader, 1 year', 'no', 'yes', 'n/a'],
  ['60-day promise', 'no', 'yes', 'n/a'],
  ['Introductions to sellers', 'n/a', 'n/a', 'Unlimited'],
  ['New listing alerts', 'n/a', 'n/a', 'Free'],
  ['Guides and checklists', 'Free', 'Free', 'Free'],
]

const FAQS = [
  ...(FOUNDING.active ? [{ q: 'What is the founding offer?', a: `While BidMyBook is new, the first ${FOUNDING.sellers} sellers whose listings are approved pay no listing fee on Basic, or $${FOUNDING.pro} instead of $${PRICES.pro} on Pro. Buyers pay nothing for introductions until ${FOUNDING.listings} books have been listed. The prices shown crossed out are what new users pay after the offer ends. Anyone who qualifies before then keeps what they were given.` }] : []),
  { q: 'Does BidMyBook take a commission on the sale?', a: `No. Sellers pay a one-time listing fee of $${PRICES.basic} or $${PRICES.pro} and buyers pay $${PRICES.buyer} a month while they are requesting introductions. There is no success fee, percentage or closing charge, so the seller keeps the full sale price.` },
  { q: 'When do I pay?', a: 'After your listing has been reviewed and approved. Submitting a listing costs nothing. We email a secure payment link once we have checked your license and confirmed the listing is ready to publish.' },
  { q: 'Can I upgrade from Basic to Pro later?', a: `Yes. Pay the $${PRICES.pro - PRICES.basic} difference at any time and the listing moves to the top of the listings page and is emailed to matching buyers.` },
  { q: 'What happens after I submit a listing?', a: 'A person reviews it and checks your license, normally within one business day, and emails you any questions along with a payment link. Once you pay, the listing is published. On Pro it is also emailed to matching buyers, and we send your access code for the commission statement reader so you can check your figures against your statements. When a buyer asks for an introduction, we check their license and send the request to you to approve or decline.' },
  { q: 'Are listing fees refundable?', a: 'You pay only after your listing is approved, and the fee is not refundable once the listing is published. Pro listings are covered by the 60-day promise: if no license-checked buyer asks for an introduction in 60 days, we review the pricing with you, send the listing to matching buyers again and add 60 days to its term.' },
  { q: 'Why do buyers pay a subscription?', a: `Browsing and listing alerts are free. The $${PRICES.buyer} monthly fee applies once a buyer wants introductions to sellers. It keeps requests to people who intend to buy, which protects sellers' time, and it can be cancelled at any time.` },
]

const cell = (v) => v === 'yes' ? <span className="c-yes"><Icon name="check" size={17} /><span className="sr-only">Included</span></span> : v === 'no' ? <span className="c-no">Not included</span> : v === 'n/a' ? <span className="c-no">–</span> : v

export default function Pricing() {
  return (
    <>
      <Seo
        title={`Pricing: $${PRICES.basic} to List a Book of Business, No Commission | BidMyBook`}
        description={`Sellers pay a one-time listing fee of $${PRICES.basic} or $${PRICES.pro}. Buyers browse free and pay $${PRICES.buyer} a month for introductions. No commission or success fee on any sale.`}
        jsonLd={[
          faqLd(FAQS),
          breadcrumbLd([['Home', '/'], ['Pricing', '/pricing']]),
          {
            '@type': 'OfferCatalog', name: 'BidMyBook plans',
            itemListElement: [
              { '@type': 'Offer', name: 'Seller Basic listing', price: String(NOW.basic), priceCurrency: 'USD', description: 'One anonymous listing for six months.' },
              { '@type': 'Offer', name: 'Seller Pro listing', price: String(NOW.pro), priceCurrency: 'USD', description: 'Up to three listings for twelve months, shown first and emailed to matching buyers.' },
              { '@type': 'Offer', name: 'Buyer Access', price: String(NOW.buyer), priceCurrency: 'USD', description: 'Monthly subscription for introductions to sellers.' },
            ],
          },
        ]}
      />

      <PageHero art="pricing" tag="Pricing" title={<>One fee to list. <em>Nothing when you sell.</em></>}>
        Sellers pay once to publish a listing. Buyers browse free and subscribe when they want introductions. BidMyBook never takes a percentage of a sale.
      </PageHero>

      <section className="section dark-section" style={{ paddingTop: 80 }}>
        {FOUNDING.active && (
          <div className="founding-box" id="founding">
            <div className="section-tag">Founding offer</div>
            <h2>The first {FOUNDING.sellers} sellers list free.</h2>
            <p>BidMyBook is new, and a marketplace is only worth paying for once there are books on it. So until {FOUNDING.listings} books are listed:</p>
            <ul>
              <li><strong>Sellers:</strong> Basic is free. Pro is ${FOUNDING.pro} instead of ${PRICES.pro}, with everything Pro includes.</li>
              <li><strong>Buyers:</strong> introductions are free. No subscription and no card.</li>
              <li><strong>Still true:</strong> no commission, no success fee, and you stay anonymous until you approve a buyer.</li>
            </ul>
            <p className="founding-fine">One founding listing plan per seller. The offer closes to new sellers once {FOUNDING.sellers} listings are approved, and we will say so here. See the <Link to="/terms">terms</Link>.</p>
          </div>
        )}
        <Reveal>
          <div className="p-cards-grid">
            <div className="p-card">
              <div className="p-name">Seller Basic</div>
              <div className="p-for">One book, standard placement</div>
              <div className="p-price"><Price plan="basic" sup /></div>
              <div className="p-period">{NOW.basic === 0 ? `for the first ${FOUNDING.sellers} sellers` : 'one-time listing fee'}</div>
              <div className="p-rule" />
              <ul className="p-features">
                <li><span className="pf-check"><Icon name="check" size={15} /></span> 1 listing, live for 6 months</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Anonymous until you approve a buyer</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Buyer licenses checked before you see a request</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Standard mutual NDA form for both parties</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Email notice of each buyer request</li>
              </ul>
              <Link to="/sell?plan=basic" className="p-btn p-btn-outline">List with Basic</Link>
            </div>

            <div className="p-card featured">
              <div className="p-badge">Recommended</div>
              <div className="p-name">Seller Pro</div>
              <div className="p-for">More exposure and a pricing review</div>
              <div className="p-price"><Price plan="pro" sup /></div>
              <div className="p-period">one-time listing fee</div>
              <div className="p-rule" />
              <ul className="p-features">
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Everything in Basic</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Up to 3 listings, live for 12 months</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Shown first on the home page and the listings page</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Emailed to every registered buyer whose criteria match</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> A pricing review call before you go live</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> <Link to="/statement-reader" className="sr-inlink">Commission statement reader</Link> for a year</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> The 60-day promise</li>
              </ul>
              <Link to="/sell?plan=pro" className="p-btn p-btn-gold">List with Pro</Link>
            </div>

            <div className="p-card">
              <div className="p-name">Buyer Access</div>
              <div className="p-for">For agents and agencies acquiring books</div>
              <div className="p-price"><Price plan="buyer" sup /></div>
              <div className="p-period">{NOW.buyer === 0 ? `until ${FOUNDING.listings} books are listed` : 'per month, cancel any time'}</div>
              <div className="p-rule" />
              <ul className="p-features">
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Browsing and listing alerts are free</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> {NOW.buyer === 0 ? 'Introductions free during the founding offer' : 'Subscribe when you want an introduction'}</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Unlimited introduction requests</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> Standard mutual NDA form for both parties</li>
                <li><span className="pf-check"><Icon name="check" size={15} /></span> No charge until your license is checked</li>
              </ul>
              <Link to="/buyers" className="p-btn p-btn-outline">Register as a buyer</Link>
            </div>
          </div>
        </Reveal>
        <p className="p-footnote">
          Payment is collected after review, never at submission. Prices are in US dollars.
        </p>

        <div className="text-center" style={{ marginTop: 90 }}>
          <div className="section-tag">Compare plans</div>
          <h2 className="section-h2 light">What each plan includes.</h2>
        </div>
        <Reveal>
          <div className="table-scroll">
            <div className="ctable" role="table">
              <div className="ctable-head" role="row">
                <div role="columnheader">Feature</div><div role="columnheader">Basic · {NOW.basic === 0 ? 'Free' : `$${NOW.basic}`}</div><div className="featured-col" role="columnheader">Pro · ${NOW.pro}</div><div role="columnheader">Buyer · {NOW.buyer === 0 ? 'Free' : `$${NOW.buyer}/mo`}</div>
              </div>
              {ROWS.map(([f, b, p, buy]) => (
                <div className="ctable-row" key={f} role="row">
                  <div role="cell">{f}</div>
                  <div role="cell">{cell(b)}</div>
                  <div className="featured-col" role="cell">{cell(p)}</div>
                  <div role="cell">{cell(buy)}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section white-section">
        <div className="container">
          <div className="text-center">
            <div className="section-tag">The alternative</div>
            <h2 className="section-h2">Flat fee compared with <em>a success fee.</em></h2>
            <p className="section-sub center-sub">Business brokers usually charge around 10% of the sale price at closing. Here is what that comes to against a Pro listing.</p>
          </div>
          <div className="table-scroll" style={{ maxWidth: 860, margin: '44px auto 0' }}>
            <table className="val-table">
              <thead>
                <tr><th>Sale price</th><th>10% success fee</th><th>BidMyBook Pro</th><th>Difference</th></tr>
              </thead>
              <tbody>
                <tr><td>$100,000</td><td>$10,000</td><td className="highlight">${PRICES.pro}</td><td>$9,701</td></tr>
                <tr><td>$250,000</td><td>$25,000</td><td className="highlight">${PRICES.pro}</td><td>$24,701</td></tr>
                <tr><td>$500,000</td><td>$50,000</td><td className="highlight">${PRICES.pro}</td><td>$49,701</td></tr>
              </tbody>
            </table>
          </div>
          <p className="table-note">Brokers earn their fee by packaging the book, finding buyers and negotiating for you. BidMyBook publishes your listing, checks each buyer's license number against state records and provides a standard mutual NDA form for you and the buyer to sign. You run the negotiation and closing with your own attorney. <Link to="/guides/ways-to-sell-your-book">See how the options compare</Link>.</p>
        </div>
      </section>

      <div className="guarantee">
        <Reveal className="g-inner">
          <div className="g-badge"><div className="g-num">60</div><div className="g-lbl">Day promise</div></div>
          <div className="g-text">
            <h3>The 60-day Pro promise.</h3>
            <p>If a Seller Pro listing gets no introduction request from a license-checked buyer in its first 60 days, we review the pricing with you, send the listing again to every registered buyer whose criteria match, and add 60 days to its term at no charge. It is a relaunch, not a cash refund.</p>
          </div>
        </Reveal>
      </div>

      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">Pricing questions</div>
          <h2 className="section-h2">Fees, refunds and timing.</h2>
        </div>
        <Faq items={FAQS} />
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(36px,5vw,60px)' }}>List from ${PRICES.basic}.<br />Keep the whole sale price.</h2>
        <p>Submit your listing now and pay only once it is approved.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List my book</Link>
          <Link to="/buyers" className="cta-secondary">I'm looking to buy</Link>
        </div>
      </section>
    </>
  )
}
