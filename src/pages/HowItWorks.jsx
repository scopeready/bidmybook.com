import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Faq } from '../components/ui'

const FAQS = [
  { q: '"What if someone contacts my clients directly after seeing my listing?"', a: 'They can\'t. Your listing contains zero identifying information — no name, no agency, no phone number, no website. State, product type, client count, and metrics only. Nobody can find you from your listing. Client data is only shared after you personally approve a specific buyer\'s NDA request.' },
  { q: '"How do I know if a buyer is serious and can actually close?"', a: 'Every buyer on BidMyBook pays a $79/month subscription and has submitted their active insurance license for verification. That payment and that friction filter out everyone who isn\'t serious. You also see their full buyer profile — license number, state, years in business, and acquisition history — before you approve their NDA.' },
  { q: '"Can I sell just part of my book?"', a: 'Yes — partial book sales are fully supported. You can sell your Medicare Advantage block and keep your life book. You can sell by state, by product, or by client segment. We\'re one of the few platforms that handles this cleanly with a structured listing format.' },
  { q: '"What happens to my clients during the transition?"', a: 'The best transitions are invisible to clients. We provide a Client Communication Template that introduces the new agent professionally. Buyers on BidMyBook understand that client retention is the asset — most approach transitions carefully and deliberately. A 60–90 day transition period is standard.' },
  { q: '"Does CMS regulate the sale of a Medicare book of business?"', a: 'No. CMS marketing rules govern how agents sell plans to beneficiaries. A book-of-business sale is a business-to-business transaction between two licensed agents — it is not subject to CMS marketing guidelines. State insurance laws govern the transfer of carrier appointments, which is a separate process handled by each carrier.' },
  { q: '"Do I need an attorney to sell my book?"', a: 'You should have an attorney review your Asset Purchase Agreement before signing. We provide attorney-reviewed APA templates and a state-by-state referral directory. Legal review of a standard book sale typically runs $500–$1,500 — a small fraction of your deal value. Our Resources page has everything you need.' },
  { q: '"How long does it take to sell?"', a: 'Our average time from listing to first offer is 11 days for Pro listings (with email blast) and 21 days for Basic listings. Average time from listing to close is 47 days. Some books sell in as little as two weeks. The fastest sales are typically Medicare Supplement books with high retention in high-demand states like Florida, Texas, and Ohio.' },
  { q: '"What if I get zero offers?"', a: 'Pro listings come with our 60-day guarantee: zero qualified buyer inquiries in 60 days means a free listing extension, a personal valuation review, and a relaunched email campaign at no charge. In practice, the main reason books don\'t get offers is pricing — our valuation tool helps you price competitively from the start.' },
]

const STEPS = [
  {
    n: '01', title: 'Create Your Verified Profile',
    body: [
      ['Sellers', 'create a profile and begin your listing. No public information at this stage — we just need to know who you are so we can verify your identity before your listing goes live.'],
      ['Buyers', 'register and submit their active state insurance license number. Our team verifies your licensing before you can access any full listing details or request an NDA. This is the single most important thing we do for sellers — it means every person contacting them is real, licensed, and serious.'],
    ],
    note: '💡 Verification typically takes less than 24 hours. This step protects both parties and keeps tire-kickers out of the marketplace entirely.',
  },
  {
    n: '02', title: 'List or Search',
    body: [
      ['Sellers', 'complete a structured listing form — annual commissions, retention rate, number of clients, average client age, carrier count, state(s), product type, and asking price (or "offers invited"). All client-identifying information stays private. What\'s published is metrics only.'],
      ['Buyers', 'search and filter across all active listings by state, product type, commission range, retention rate, and sale multiple. You see high-level data on every listing. Enough to know if it\'s worth pursuing — not enough to identify the seller or their clients.'],
    ],
    note: '💡 Sellers: Pro listings get email blast exposure to our entire buyer subscriber base on the day they go live. That\'s why featured books get offers faster.',
  },
  {
    n: '03', title: 'NDA, Due Diligence & Offers',
    body: [
      ['Buyers', 'click "Request NDA" on any listing. The NDA is generated automatically with both parties\' information and sent for e-signature. Once the seller signs, full listing details unlock for that buyer — carrier names, client demographics breakdown, renewal schedule, and seller contact information.'],
      ['Both parties', 'then use our due diligence checklist and Asset Purchase Agreement template (included with every listing) to structure an offer. Sellers can receive multiple offers and compare them side by side on their listing dashboard.'],
    ],
    note: '💡 Most sellers on BidMyBook receive their first offer within 11 days. Pro listings with email blast exposure average 2.8 offers per listing.',
  },
  {
    n: '04', title: 'Close, Transfer & Move On',
    body: [
      ['Closing', 'Once you\'ve accepted an offer, both parties execute the Asset Purchase Agreement. Our state-by-state attorney directory connects you with insurance M&A attorneys who handle the legal review — typically $500–$1,500 for a standard book sale. For added protection, closings can be run through a licensed escrow service.'],
      ['Transfer', 'The buyer then coordinates carrier transfer of appointments — this is a direct process between the buyer and each carrier, with the seller\'s cooperation during a transition period (typically 60–90 days). Our Client Communication Template makes the handoff smooth and professional — most clients never miss a beat.'],
    ],
    note: '💡 Average time from listing to close: 47 days. Partial book sales (just Medicare, just Med Supp, just one state) are fully supported.',
  },
]

export default function HowItWorks() {
  return (
    <>
      <Seo title="How It Works — BidMyBook" description="Four simple steps from listing to closing. See how BidMyBook connects Medicare and insurance book sellers with verified buyers through an NDA-protected process." />

      <div className="page-hero">
        <div className="hero-tag">The Process</div>
        <h1>Four Steps.<br /><em>Zero Guesswork.</em></h1>
        <p>From listing to closing, we guide both sides through a professional, HIPAA-compliant transaction. Here's exactly how it works.</p>
      </div>

      <section className="section white-section">
        <div className="text-center">
          <div className="section-tag">Step by Step</div>
          <h2 className="section-h2">The Full Process</h2>
        </div>
        <div className="big-steps">
          {STEPS.map((s) => (
            <Reveal key={s.n} className="big-step">
              <div className="bs-num">{s.n}</div>
              <div className="bs-content">
                <h3>{s.title}</h3>
                {s.body.map(([who, text]) => <p key={who}><strong>{who}</strong> {text}</p>)}
                <div className="bs-note">{s.note}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">Two Sides, One Marketplace</div>
          <h2 className="section-h2">Whether You're Selling<br />or <em>Buying</em> — We've Got You.</h2>
        </div>
        <Reveal>
          <div className="path-grid">
            <div className="path-card path-seller">
              <div className="path-label">For Sellers</div>
              <h3>Your Complete Seller Journey</h3>
              <ul className="path-list">
                <li><span className="pi">→</span> Create anonymous listing — 10 minutes</li>
                <li><span className="pi">→</span> BidMyBook reviews and approves within 24 hours</li>
                <li><span className="pi">→</span> Listing goes live — Pro listings get email blast same day</li>
                <li><span className="pi">→</span> Receive NDA requests — approve or decline each buyer</li>
                <li><span className="pi">→</span> Review full buyer profiles before approving NDA</li>
                <li><span className="pi">→</span> Receive and compare offers on your dashboard</li>
                <li><span className="pi">→</span> Accept best offer — execute APA with attorney</li>
                <li><span className="pi">→</span> 60–90 day transition period with buyer</li>
                <li><span className="pi">→</span> Collect your payment. Retire with confidence.</li>
              </ul>
              <Link to="/sell" className="btn btn-gold">List My Book — From $99 →</Link>
            </div>
            <div className="path-card path-buyer">
              <div className="path-label">For Buyers</div>
              <h3>Your Complete Buyer Journey</h3>
              <ul className="path-list">
                <li><span className="pi">→</span> Register and submit license for verification</li>
                <li><span className="pi">→</span> Subscribe for buyer access ($79/month)</li>
                <li><span className="pi">→</span> Browse all active listings with full metrics</li>
                <li><span className="pi">→</span> Set alerts for new listings by state + type</li>
                <li><span className="pi">→</span> Request NDA on any listing you want to pursue</li>
                <li><span className="pi">→</span> Full financials unlock after NDA is signed</li>
                <li><span className="pi">→</span> Use due diligence checklist to evaluate</li>
                <li><span className="pi">→</span> Submit offer — negotiate directly with seller</li>
                <li><span className="pi">→</span> Execute APA, coordinate carrier transfers, close.</li>
              </ul>
              <Link to="/listings" className="btn btn-dark">Browse Active Listings →</Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section white-section">
        <div className="text-center">
          <div className="section-tag">Common Questions</div>
          <h2 className="section-h2">Every Question<br />You're Thinking Right Now.</h2>
        </div>
        <Faq items={FAQS} />
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(38px,5vw,68px)' }}>Ready to Get Started?</h2>
        <p>List your book today or browse what's available. Both take less than 10 minutes.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List My Book — From $99</Link>
          <Link to="/listings" className="cta-secondary">Browse Books for Sale →</Link>
        </div>
      </section>
    </>
  )
}
