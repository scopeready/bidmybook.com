import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, PageHero } from '../components/ui'
import { breadcrumbLd } from '../lib/head'
import { CONTACT_EMAIL, PRICES } from '../lib/site'

const UPDATED = 'December 24, 2026'

function LegalPage({ title, tag, intro, children }) {
  return (
    <>
      <PageHero tag={tag} title={title}>{intro}</PageHero>
      <section className="section white-section" style={{ paddingTop: 60 }}>
        <article className="prose">
          <p className="prose-meta">Last updated {UPDATED}</p>
          {children}
        </article>
      </section>
    </>
  )
}

export function Terms() {
  return (
    <>
      <Seo
        title="Terms of Use | BidMyBook"
        description="The terms that apply when you list, browse or request an introduction on BidMyBook, including fees, refunds, confidentiality and limits on our liability."
        jsonLd={[breadcrumbLd([['Home', '/'], ['Terms of use', '/terms']])]}
      />
      <LegalPage tag="Legal" title="Terms of use" intro="The rules for using BidMyBook, written to be read.">
        <h2>1. A marketplace, not an adviser</h2>
        <p>BidMyBook.com ("BidMyBook," "we," "us") is a listing marketplace that connects sellers and buyers of insurance books of business. We do not provide legal, financial, tax or insurance advice, and we are not a broker, escrow agent or party to any sale. Have any transaction reviewed by your own licensed legal and financial professionals.</p>

        <h2>2. Your responsibilities</h2>
        <p>Sellers are responsible for the accuracy and completeness of what they submit. Buyers are responsible for their own due diligence before entering into any transaction. Both parties are responsible for complying with state and federal law, carrier contracts and CMS requirements that apply to license status, agent-of-record changes, commissions and client data.</p>

        <h2>3. Listings and example listings</h2>
        <p>We review listings before publishing them and may decline, edit for anonymity or remove any listing. Figures in a listing are supplied by the seller and are not audited or guaranteed by BidMyBook. Listings marked "Example" are illustrations of the listing format and are not books for sale.</p>

        <h2>4. Confidentiality and client data</h2>
        <p>Do not submit client names or protected health information to BidMyBook. Users agree not to share protected health information or personally identifiable client information with another user until a signed non-disclosure agreement is in place and the disclosure is permitted by law and by the relevant carrier contracts. The NDA we circulate is a convenience; legal compliance remains the responsibility of the parties.</p>

        <h2>5. Fees</h2>
        <p>Sellers pay a one-time listing fee (currently ${PRICES.basic} for Basic and ${PRICES.pro} for Pro). Buyers pay a monthly subscription (currently ${PRICES.buyer}) when they request introductions. BidMyBook does not charge, receive or negotiate any commission, referral fee or transaction fee on the sale or purchase of a book of business.</p>

        <h2>6. Refunds and the 60-day promise</h2>
        <p>Listing fees are collected after a listing is approved and are non-refundable once the listing is published. If a Seller Pro listing receives no introduction request from a license-checked buyer within 60 days of publication, we will review its pricing with the seller, send it again to matching registered buyers and add 60 days to its term at no charge. This is a relaunch, not a cash refund. Buyer subscriptions can be cancelled at any time and are not refunded for the current month.</p>

        <h2>7. Acceptable use</h2>
        <p>You may not submit false information, misrepresent your license status, use information from a listing to identify or solicit a seller's clients, scrape the site, or use BidMyBook for any unlawful purpose. We may suspend any account or listing that breaks these terms.</p>

        <h2>8. Limitation of liability</h2>
        <p>BidMyBook is not a party to any transaction between users and makes no representation about the accuracy of any listing or the qualifications of any buyer or seller. To the maximum extent permitted by law, our liability for any claim arising from your use of the site is limited to the fees you paid to BidMyBook in the twelve months before the claim.</p>

        <h2>9. Changes and contact</h2>
        <p>We may update these terms and will change the date above when we do. Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or the <Link to="/about#contact">contact form</Link>.</p>
      </LegalPage>
    </>
  )
}

export function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | BidMyBook"
        description="What information BidMyBook collects from sellers and buyers, how it is used, who it is shared with, and how to ask for it to be deleted."
        jsonLd={[breadcrumbLd([['Home', '/'], ['Privacy policy', '/privacy']])]}
      />
      <LegalPage tag="Legal" title="Privacy policy" intro="What we collect, why, and what we never collect.">
        <h2>What we collect</h2>
        <p>Information you give us: your name, email address, phone number, insurance license or National Producer Number, and the details of a listing, buyer registration, introduction request or message. If you pay us, our payment processor handles your card details; we do not store them.</p>
        <p>Information collected automatically: standard server logs such as IP address, browser type and pages requested. We count page visits with an analytics service that sets no cookies and does not identify individual visitors. Saved listings and your recent activity are stored in your own browser.</p>

        <h2>What we never collect</h2>
        <p>BidMyBook does not ask for, store or process the personal information of insurance clients or policyholders. Client data exchanged during due diligence passes directly between seller and buyer. We are not a custodian of it.</p>
        <p>The commission statement reader opens your files inside your own browser. The files, client names and policy numbers are not sent to us or saved by the site. If you choose to use the results in a listing, only totals are filled in: client count, renewal income, retention, states, carriers and product mix.</p>

        <h2>How we use your information</h2>
        <p>To review and publish listings, check licenses against state records, introduce buyers and sellers who have both agreed to be introduced, send the notices you asked for, collect fees and answer your questions. We do not sell personal information.</p>

        <h2>Who sees it</h2>
        <p>A seller's identity is shared with a buyer only after the seller approves that buyer. A buyer's name, license details and note are shared with the seller of the listing they ask about. We use service providers for hosting, database storage, email and payments, and they process data only on our instructions. We may disclose information if the law requires it.</p>

        <h2>Keeping and deleting it</h2>
        <p>We keep submissions for as long as they are needed for the purpose you gave them and for our records. To see, correct or delete your information, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

        <h2>Changes</h2>
        <p>We will update the date above when this policy changes.</p>
      </LegalPage>
    </>
  )
}

export function Affiliates() {
  return (
    <>
      <Seo
        title="Affiliate Program | BidMyBook"
        description="Earn 20% of listing fees and $25 a month per buyer subscriber when you refer agents and agencies to BidMyBook."
        jsonLd={[breadcrumbLd([['Home', '/'], ['Affiliate program', '/affiliates']])]}
      />
      <LegalPage tag="Partners" title="Affiliate program" intro="For people who work with agents nearing retirement or agencies that are acquiring.">
        <h2>How it works</h2>
        <p>You receive a referral link. When a seller buys a listing through it, you earn 20% of the listing fee. When a buyer subscribes through it, you earn $25 a month for as long as they stay subscribed. Payouts are monthly by PayPal or ACH.</p>

        <h2>Who it suits</h2>
        <p>Insurance consultants, FMO and agency staff, Medicare marketing organizations, industry podcasters and newsletter writers, state association members, and anyone with relationships among independent agents.</p>

        <h2>Disclosure</h2>
        <p>Tell the people you refer that you may be paid for the referral. It's required by FTC guidance, and agents will trust the recommendation more for it.</p>

        <h2>Apply</h2>
        <p>Use the <Link to="/about#contact">contact form</Link> (choose "Affiliate program") or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with your name, background and how you plan to tell people about BidMyBook. We reply within three business days.</p>
      </LegalPage>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | BidMyBook" description="That page doesn't exist." noindex />
      <div className="dash" style={{ textAlign: 'center', minHeight: '62vh' }}>
        <div className="section-tag">404</div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(34px,5vw,54px)', fontWeight: 900, letterSpacing: -1.5, margin: '10px 0 14px' }}>We can't find that page.</h1>
        <p style={{ color: 'var(--slate)', fontSize: 16, marginBottom: 28 }}>The link may be old, or the listing may have been sold or withdrawn.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/listings" className="btn btn-gold">Browse listings</Link>
          <Link to="/" className="btn btn-outline-dark">Go to the home page</Link>
        </div>
      </div>
    </>
  )
}
