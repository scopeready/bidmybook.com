import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Faq, PageHero, useListings, FoundingNote } from '../components/ui'
import { isReal, isOpen } from '../lib/listings'
import BuyerAlertForm from '../components/BuyerAlertForm'
import { faqLd, breadcrumbLd } from '../lib/head'
import { PRICES, FOUNDING } from '../lib/site'

const FAQS = [
  { q: 'What does it cost to register as a buyer?', a: `Nothing. Registering your criteria and receiving listing alerts is free. ${FOUNDING.active ? `During the founding offer, introductions are free too, until ${FOUNDING.listings} books are listed. After that, ` : ''}Buyer Access ($${PRICES.buyer} a month, cancel any time) applies only when you want an introduction to a seller.` },
  { q: 'Who can buy a book of business?', a: 'A licensed insurance agent or agency. To take over Medicare renewals you also need to be appointed with the carriers in the book and to hold the current year\'s certifications, because carriers pay renewals only to agents who are ready to sell.' },
  { q: 'What will I see before signing an NDA?', a: 'The state and region, product mix, number of clients, annual renewal commissions, retention rate, average client age, carrier count and asking price. Carrier statements, production reports and the seller\'s identity come after the NDA.' },
  { q: 'How is a book of business usually paid for?', a: 'Three structures are common: a lump sum at closing, installments over two to five years, and an earn-out where part of the price depends on how many clients stay. Lump sums are usually priced lower because the buyer carries all the retention risk. Some buyers finance with an SBA or specialty lender loan.' },
  { q: 'How do I know the numbers are real?', a: 'You verify them in diligence. Ask for carrier-issued commission statements for the last 24 to 36 months and production or book-of-business reports from each carrier portal, with client names and identifiers removed, and retention by year. Then make the price depend on what actually transfers. Our due diligence guide lists what to request.' },
]

export default function Buyers() {
  const { listings } = useListings()
  const hasReal = listings.some((l) => isReal(l) && isOpen(l))
  return (
    <>
      <Seo
        title="Buy a Medicare or Insurance Book of Business | BidMyBook"
        description="Register your acquisition criteria and get emailed when a matching Medicare, life or P&C book of business is listed. Free alerts, license-checked introductions, NDA before disclosure."
        jsonLd={[faqLd(FAQS), breadcrumbLd([['Home', '/'], ['For buyers', '/buyers']])]}
      />
      <PageHero art="buyers" tag="For buyers" title={<>Buy a book of <em>renewals.</em></>}>
        Tell us the states, product lines and size you're looking for. We'll email you when a matching book is listed.
      </PageHero>

      <section className="section cream-section" style={{ paddingTop: 70 }}>
        <div className="container">
          <div className="buyer-split">
            <div>
              <div className="section-tag">How buying works</div>
              <h2 className="section-h2" style={{ fontSize: 'clamp(28px,3.2vw,40px)' }}>Register once. Hear about every match.</h2>
              <ol className="num-list">
                <li><strong>Register your criteria.</strong> States, product lines and book size. It's free.</li>
                <li><strong>We check your license.</strong> Sellers only hear from licensed agents and agencies.</li>
                <li><strong>You get listings that match.</strong> Each one shows renewal income, retention, client count and the asking multiple.</li>
                <li><strong>Ask for an introduction.</strong> {FOUNDING.active ? `Free during the founding offer, until ${FOUNDING.listings} books are listed.` : `This is where Buyer Access starts: $${PRICES.buyer} a month, cancel any time.`} If the seller approves, you both sign an NDA and the seller shares statements directly with you.</li>
                <li><strong>Do your diligence and make an offer.</strong> Price and structure are between you and the seller. We take no cut.</li>
              </ol>
              {!hasReal && <p className="sr-callout" style={{ marginTop: 22, marginBottom: 0 }}>We're a new marketplace and books are listed one at a time. The listings on the site today are examples, so registering is the way to hear about the first real ones.</p>}
              <p style={{ marginTop: 22 }}>
                <Link to="/listings" className="text-link">{hasReal ? 'Browse current listings' : 'See what a listing shows'}</Link>
                {' · '}
                <Link to="/guides/how-to-buy-a-book-of-business" className="text-link">Buyer's due diligence guide</Link>
              </p>
            </div>
            <BuyerAlertForm source="buyers-page" />
          </div>
        </div>
      </section>

      <section className="section white-section">
        <div className="text-center">
          <div className="section-tag">Buyer questions</div>
          <h2 className="section-h2">Before you buy a book.</h2>
        </div>
        <Faq items={FAQS} />
      </section>
    </>
  )
}
