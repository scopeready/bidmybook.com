import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq, PageHero } from '../components/ui'
import { faqLd, breadcrumbLd } from '../lib/head'
import { PRICES, NOW, FOUNDING } from '../lib/site'

const FAQS = [
  { q: 'Can a buyer contact my clients after seeing my listing?', a: 'No. A listing carries no name, agency, phone number, website or client detail. What you share after an introduction is up to you: totals and reports with client names and identifiers removed. An NDA does not make it lawful to hand over client details, so client names stay back until the purchase agreement is signed and the carrier approves the transfer.' },
  { q: 'How do I know a buyer is serious?', a: 'Every buyer gives us a license number, and we check it in state and national licensing records before the request reaches you. You see who the buyer is, where they are licensed and what they wrote about their plans, and you approve or decline each one. Asking a buyer for proof of funds or a lender pre-approval before sharing statements is normal. Our check is a lookup of the license number in a licensing database on that day. It shows that the license exists and is active. It is not an identity check, a background check or proof that the buyer can pay.' },
  { q: 'Can I sell part of my book?', a: 'Yes. You can list a single product line, state or carrier block. Whether a partial transfer is possible depends on each carrier, because some only move an agent\'s whole block. Confirm with your carriers before you set a price.' },
  { q: 'What happens to my clients during the transition?', a: 'The buyer becomes the agent of record through each carrier\'s transfer process. Most sellers stay involved for 60 to 90 days: they introduce the buyer by letter and phone, and stay available for questions. Retention after the sale is usually tied to the price through an earn-out or holdback, so a careful handoff is in both sides\' interest.' },
  { q: 'Do Medicare rules apply to selling a book of business?', a: 'Some do. The sale itself is a private business transaction, but Medicare Advantage renewals are only paid to an agent who is licensed, appointed and has completed the annual training and testing. CMS also restricts how beneficiary information is shared between marketing organizations, and HIPAA obligations in your carrier contracts still apply. Read our compliance guide and have counsel review your deal.' },
  { q: 'Do I need an attorney?', a: 'You should use one. An asset purchase agreement decides who is paid what if clients leave, if a carrier refuses a transfer or if commissions are charged back. Use an attorney who has handled insurance agency or book of business sales.' },
  { q: 'How long does a sale take?', a: 'It varies with the book and the buyer. Plan on several weeks for diligence and negotiation, then 30 to 90 days for carriers to process agent-of-record changes. Books with clean statements, documented retention and a seller willing to help with the transition move fastest.' },
  { q: 'What does BidMyBook not do?', a: 'We are a listing marketplace. We do not negotiate for you, hold funds in escrow, give legal or tax advice, or guarantee that a carrier will approve a transfer. Those jobs belong to you, your attorney, your accountant and the carriers.' },
]

const STEPS = [
  {
    n: '01', title: 'Submit your listing',
    body: [
      ['Sellers', 'fill in the listing form: product mix, states, client count, annual renewal commissions, retention, carrier count and an asking price (or "offers invited"). It takes about ten minutes and asks for no client names.'],
      ['We', 'review each listing by hand, check your license in state and national licensing records and email you with any questions. You pay the listing fee only after it is approved. Then it goes live.'],
    ],
  },
  {
    n: '02', title: 'Buyers browse and ask for an introduction',
    body: [
      ['Buyers', 'browse listings for free and filter by state, product line, book size and retention. Each listing shows enough to judge fit and nothing that identifies the seller.'],
      ['To go further,', `a buyer submits a request with a license number and a short note about their plans. ${FOUNDING.active ? `During the founding offer there is no charge: requests are free until ${FOUNDING.listings} books are listed.` : `Buyer Access ($${PRICES.buyer} a month) is required before a request is released to a seller. We send the subscription link after the license check.`}`],
    ],
  },
  {
    n: '03', title: 'Approve the buyer, sign the NDA',
    body: [
      ['Sellers', 'see each request and decide. If you approve, we introduce you and point you both to our standard mutual NDA form to sign with each other. If you decline, the buyer is told the book is not available to them and learns nothing about you.'],
      ['After the NDA,', 'you share commission statements, carrier production reports and retention history directly with the buyer. Keep client-level data out of early diligence; aggregate reports are enough to price a book.'],
    ],
  },
  {
    n: '04', title: 'Agree terms, close and transfer',
    body: [
      ['Both sides', 'negotiate price and structure: lump sum, installments, or an earn-out tied to retention. Your attorneys put it in an asset purchase agreement.'],
      ['After signing,', 'the buyer files agent-of-record or book transfer paperwork with each carrier, and the seller helps with client introductions for the agreed transition period. Carriers usually take 30 to 90 days.'],
    ],
  },
]

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How Selling or Buying a Book of Business Works | BidMyBook"
        description="The steps from anonymous listing to carrier transfer: listing review, buyer license lookups, NDA, due diligence and closing, with answers to common questions."
        jsonLd={[faqLd(FAQS), breadcrumbLd([['Home', '/'], ['How it works', '/how-it-works']])]}
      />

      <PageHero art="steps" tag="The process" title={<>From listing to <em>transfer.</em></>}>
        A book of business sale has four stages. Here is what happens in each one, who does what, and where BidMyBook's role starts and stops.
      </PageHero>

      <section className="section white-section">
        <div className="big-steps">
          {STEPS.map((s) => (
            <Reveal key={s.n} className="big-step">
              <div className="bs-num">{s.n}</div>
              <div className="bs-content">
                <h2>{s.title}</h2>
                {s.body.map(([who, text]) => <p key={who}><strong>{who}</strong> {text}</p>)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">Sellers and buyers</div>
          <h2 className="section-h2">What each side does.</h2>
        </div>
        <Reveal>
          <div className="path-grid">
            <div className="path-card path-seller">
              <div className="path-label">For sellers</div>
              <h3>Selling a book</h3>
              <ol className="path-list">
                <li>Get a free estimate with the valuation calculator</li>
                <li>Ask your carriers how they handle agent-of-record transfers</li>
                <li>Submit your listing (about ten minutes, no payment yet)</li>
                <li>We review it and check your license, then you pay and go live</li>
                <li>Approve or decline each buyer who asks for an introduction</li>
                <li>Sign the NDA and share statements with approved buyers</li>
                <li>Compare offers and agree price and structure</li>
                <li>Sign the purchase agreement with your attorney</li>
                <li>Support the handoff for the agreed transition period</li>
              </ol>
              <Link to="/sell" className="btn btn-gold">{NOW.basic === 0 ? 'List my book free' : `List my book, from $${NOW.basic}`}</Link>
            </div>
            <div className="path-card path-buyer">
              <div className="path-label">For buyers</div>
              <h3>Buying a book</h3>
              <ol className="path-list">
                <li>Register your criteria so new listings reach you first</li>
                <li>Browse listings and compare asking multiples</li>
                <li>Request an introduction with your license number</li>
                <li>{NOW.buyer === 0 ? 'We check your license. There is no charge during the founding offer' : 'We check your license and send the Buyer Access link'}</li>
                <li>The seller approves, and you both sign the NDA</li>
                <li>Review statements, retention and carrier reports</li>
                <li>Confirm each carrier will process the transfer to you</li>
                <li>Make an offer and agree a structure</li>
                <li>Sign the purchase agreement and file carrier paperwork</li>
              </ol>
              <Link to="/buyers" className="btn btn-dark">Register as a buyer</Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section white-section">
        <div className="text-center">
          <div className="section-tag">Common questions</div>
          <h2 className="section-h2">Questions sellers and buyers ask.</h2>
        </div>
        <Faq items={FAQS} />
        <p className="text-center" style={{ marginTop: 34 }}>
          <Link to="/guides/cms-hipaa-rules-book-of-business-sale" className="text-link">Read the compliance guide</Link>
          {' · '}
          <Link to="/guides/lump-sum-vs-earn-out" className="text-link">Compare deal structures</Link>
        </p>
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(38px,5vw,64px)' }}>List a book, or register to buy one.</h2>
        <p>Listing takes about ten minutes. You pay only after your listing is approved.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List my book</Link>
          <Link to="/buyers" className="cta-secondary">Register as a buyer</Link>
        </div>
      </section>
    </>
  )
}
