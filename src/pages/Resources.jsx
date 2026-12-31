import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Icon, PageHero } from '../components/ui'
import { GUIDES } from '../content/guides'
import { breadcrumbLd } from '../lib/head'

const BASICS = [
  ['Licenses don\'t transfer', 'An insurance license belongs to a person or agency. The buyer needs their own license, resident or non-resident, in every state where the clients live.'],
  ['Carriers control the transfer', 'A book moves through each carrier\'s agent-of-record or block transfer process. Policies differ and some carriers won\'t transfer at all, so get each one\'s rules in writing before agreeing a price.'],
  ['Use an asset purchase agreement', 'The agreement lists which policies are sold, the price, the payment schedule, what happens if clients leave, who bears chargebacks and what the seller does during the handover.'],
  ['Structure changes the price', 'A lump sum, installments and an earn-out can put three different numbers on the same book. Compare what you will actually receive, and when.'],
  ['Check your upline contract', 'It may say whether your renewals are vested, whether you need a release, and whether the upline has a right of first refusal.'],
  ['Keep client data out of diligence', 'A buyer can price a book from carrier statements and aggregate figures. Client-level records move after the agreement is signed, in the way your carriers and counsel approve.'],
]

export default function Resources() {
  return (
    <>
      <Seo
        title="Checklists and Guides for Book of Business Sales | BidMyBook"
        description="Guides, checklists and a valuation calculator for agents selling or buying a book of business, plus how to choose an attorney for the purchase agreement."
        jsonLd={[breadcrumbLd([['Home', '/'], ['Resources', '/resources']])]}
      />
      <PageHero art="guides" photo="guides" tag="Resources" title={<>Guides and checklists for <em>both sides.</em></>}>
        Free guides and checklists for both sides of a book sale. We're not your lawyers, and nothing here is legal advice, but it will save you starting from nothing.
      </PageHero>

      <div className="res-layout">
        <aside className="res-sidebar">
          <div className="res-sidebar-head">On this page</div>
          <a href="#guides" className="res-sidebar-link">Guides</a>
          <a href="#valuation" className="res-sidebar-link">Valuation</a>
          <a href="#legal-basics" className="res-sidebar-link">The basics</a>
          <a href="#documents" className="res-sidebar-link">Documents and checklists</a>
          <a href="#attorneys" className="res-sidebar-link">Choosing an attorney</a>
          <div className="res-tip">
            <div className="rt-label">Most common mistake</div>
            <p>Agreeing a price before asking the carriers whether the block can be transferred.</p>
          </div>
        </aside>

        <div className="res-content">
          <div className="res-section" id="guides">
            <h2>Guides</h2>
            <p>Each guide starts with a direct answer, cites its sources and shows when it was last reviewed.</p>
            <div className="guide-grid small">
              {GUIDES.map((g) => (
                <Link key={g.slug} to={`/guides/${g.slug}`} className="guide-card">
                  <div className="gc-tag">{g.short}</div>
                  <h3>{g.title}</h3>
                </Link>
              ))}
            </div>
          </div>

          <div className="res-section" id="valuation">
            <h2>Valuation</h2>
            <p>Most Medicare books are priced at <strong>1.5 to 2.5 times annual renewal commissions</strong>. A book earning $120,000 a year in renewals would typically be priced between $180,000 and $300,000, depending on retention, client age, carrier mix and how the price is paid.</p>
            <p>
              <Link to="/valuation" className="btn btn-gold btn-sm">Open the calculator</Link>{' '}
              <Link to="/guides/medicare-book-of-business-valuation" className="text-link" style={{ marginLeft: 14 }}>Read the valuation guide and sources</Link>
            </p>
          </div>

          <div className="res-section" id="legal-basics">
            <h2>The basics every seller and buyer should know</h2>
            <div className="info-cards">
              {BASICS.map(([h, p]) => (
                <div className="info-card" key={h}><h3>{h}</h3><p>{p}</p></div>
              ))}
            </div>
            <p style={{ marginTop: 22 }}><Link to="/guides/cms-hipaa-rules-book-of-business-sale" className="text-link">CMS and HIPAA rules in a book sale</Link></p>
          </div>

          <div className="res-section" id="documents">
            <h2>Documents and checklists</h2>
            <div className="download-cards">
              <Link to="/guides/how-to-buy-a-book-of-business" className="dl-card">
                <div className="dl-icon"><Icon name="check" size={24} /></div>
                <div className="dl-name">Due diligence checklist</div>
                <div className="dl-desc">What a buyer should verify: income, clients, transferability and compliance. Free.</div>
                <span className="dl-btn">Open</span>
              </Link>
              <Link to="/guides/carrier-transfer-checklist" className="dl-card">
                <div className="dl-icon"><Icon name="swap" size={24} /></div>
                <div className="dl-name">Carrier transfer checklist</div>
                <div className="dl-desc">Eight questions for every carrier, plus seller and buyer task lists. Free.</div>
                <span className="dl-btn">Open</span>
              </Link>
              <Link to="/guides/carrier-transfer-checklist#client-introduction-letter" className="dl-card">
                <div className="dl-icon"><Icon name="mail" size={24} /></div>
                <div className="dl-name">Client introduction letter</div>
                <div className="dl-desc">A letter introducing the new agent that you can adapt. Free.</div>
                <span className="dl-btn">Open</span>
              </Link>
              <Link className="dl-card" to="/mutual-nda">
                <div className="dl-icon"><Icon name="lock" size={24} /></div>
                <div className="dl-name">Mutual NDA form</div>
                <div className="dl-desc">Our standard form for a seller and buyer to sign with each other. Have your attorney review it first. Free.</div>
                <span className="dl-btn">Open</span>
              </Link>
              <div className="dl-card static">
                <div className="dl-icon"><Icon name="doc" size={24} /></div>
                <div className="dl-name">Asset purchase agreement</div>
                <div className="dl-desc">We don't supply one. The terms decide who gets paid if clients leave, so have your attorney draft it. The seller's guide lists what it should cover.</div>
              </div>
              <Link to="/guides/glossary" className="dl-card">
                <div className="dl-icon"><Icon name="chart" size={24} /></div>
                <div className="dl-name">Glossary</div>
                <div className="dl-desc">Agent of record, vesting, earn-out, chargeback and the other terms you'll meet.</div>
                <span className="dl-btn">Open</span>
              </Link>
            </div>
          </div>

          <div className="res-section" id="money">
            <h2>Paying safely: escrow and financing</h2>
            <p>BidMyBook never holds money and takes no part in the payment. That leaves two things for the buyer and seller to arrange.</p>
            <ul className="plain-list">
              <li><strong>Where the money sits at closing.</strong> For a lump sum or a down payment, an attorney's trust account or a licensed escrow service holds the funds until the carrier transfers are confirmed. Put the release conditions in the purchase agreement.</li>
              <li><strong>How installments are secured.</strong> Most Medicare sales are paid over time. A promissory note, a security interest in the commissions and a clear default clause matter more than escrow does.</li>
              <li><strong>How the buyer pays.</strong> Some buyers use an SBA 7(a) loan or a lender with an insurance-agency program. <a href="https://www.liveoak.bank/business-loans/insurance-agency/" target="_blank" rel="noopener noreferrer">Live Oak Bank</a> and Oak Street Funding both lend for agency and book purchases. Ask any lender whether it will lend against Medicare renewals, because not all do.</li>
              <li><strong>Proof before statements.</strong> A seller can reasonably ask for a lender pre-approval or proof of funds before sharing commission statements.</li>
            </ul>
            <p className="fine-print">We name lenders as examples only. BidMyBook has no relationship with them and receives nothing from them.</p>
          </div>

          <div className="res-section" id="attorneys">
            <h2>Choosing an attorney</h2>
            <p>Use a transactional attorney who has handled insurance agency or book of business sales. A general practice lawyer can draft a contract, but may not know how carrier transfers, vesting and chargebacks work.</p>
            <ul className="plain-list">
              <li>Ask how many agency or book sales they have handled, and on which side.</li>
              <li>Ask whether they have dealt with carrier agent-of-record transfers and commission assignments.</li>
              <li>Agree a fixed fee for a standard purchase agreement where you can.</li>
              <li>Your state bar's referral service and your state agents' association are good places to start.</li>
              <li>Bring in your accountant too. How the price is allocated affects the tax on it.</li>
            </ul>
            <p className="fine-print">BidMyBook does not recommend or endorse attorneys and receives no referral fees. Attorneys who handle these transactions and would like to hear from our users can <Link to="/about#contact">get in touch</Link>.</p>
          </div>
        </div>
      </div>

      <section className="final-cta" style={{ padding: '80px 5%' }}>
        <h2 style={{ fontSize: 'clamp(32px,4vw,50px)' }}>Ready to list?</h2>
        <p>About ten minutes, anonymous, and no payment until your listing is approved.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List my book</Link>
          <Link to="/buyers" className="cta-secondary">I'm looking to buy</Link>
        </div>
      </section>
    </>
  )
}
