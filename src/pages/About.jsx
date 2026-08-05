import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, useToast } from '../components/ui'
import { submitContact } from '../lib/store'

export default function About() {
  const toast = useToast()
  const [tab, setTab] = useState('terms')
  const [form, setForm] = useState({ name: '', email: '', role: 'Medicare Agent Looking to Sell', message: '' })
  const [sent, setSent] = useState(false)

  const send = async () => {
    if (!form.name || !form.email || !form.message) { toast('Please fill in your name, email, and message.', 'error'); return }
    await submitContact(form)
    setSent(true)
    toast('✓ Message sent — we\'ll respond within 1 business day.')
  }

  return (
    <>
      <Seo title="About — BidMyBook" description="BidMyBook is the only marketplace built exclusively for Medicare and insurance book of business transactions. Learn our story, mission, and how to contact us." />

      <div className="page-hero">
        <div className="hero-tag">About BidMyBook</div>
        <h1>Built by People Who<br /><em>Know This Business.</em></h1>
        <p>BidMyBook exists because retiring Medicare agents deserve better than a Craigslist post and a handshake. Your book is worth real money. We built the marketplace to prove it.</p>
      </div>

      {/* STORY */}
      <section className="section white-section">
        <div className="story-grid">
          <Reveal className="story-text">
            <div className="section-tag">Our Story</div>
            <h2>The Problem Was<br />Hiding in <em>Plain Sight.</em></h2>
            <p>Medicare agents spend 10, 15, 20 years building a book of business. Hundreds of clients. Recurring renewal commissions. Real relationships with real seniors who depend on them.</p>
            <p>And when it comes time to retire, they hand it off informally. They take whatever their FMO offers. They post in a Facebook group with no NDA, no structure, and no idea what their book is actually worth.</p>
            <p>The existing platforms treat Medicare agents like a footnote. Mixed in with Allstate franchises and manufacturing companies. No Medicare-specific valuation tools. No NDA workflow. No attorney network. No professional process.</p>
            <p><strong>BidMyBook was built to fix that.</strong> One marketplace. One niche. Done right.</p>
          </Reveal>
          <Reveal className="story-visual">
            <div className="sv-stat">
              <div className="sv-num">73%</div>
              <div className="sv-label">of Medicare agents have no exit plan for their book when they retire</div>
            </div>
            <div className="sv-rule" />
            <div className="sv-stat">
              <div className="sv-num">2.5×</div>
              <div className="sv-label">Top multiple paid for a high-retention Medicare Supplement book — most agents don't know this is achievable</div>
            </div>
            <div className="sv-rule" />
            <div className="sv-stat">
              <div className="sv-num">11</div>
              <div className="sv-label">Days average to first offer on a BidMyBook Pro listing with email blast</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION */}
      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">What We Stand For</div>
          <h2 className="section-h2">Three Things.<br />We Never Compromise On.</h2>
        </div>
        <Reveal>
          <div className="mission-pillars">
            <div className="pillar">
              <div className="pillar-icon">🔒</div>
              <h3>Privacy First, Always</h3>
              <p>Your clients trusted you. We protect that trust with a mandatory NDA workflow before any contact information or client data changes hands. Period. No exceptions.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">⚖️</div>
              <h3>Fair to Both Sides</h3>
              <p>Flat listing fees for sellers — not a commission. Modest monthly subscriptions for buyers — not per-inquiry charges. Neither side gets gouged. The deal is between you — we just facilitate it.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">🎯</div>
              <h3>Medicare & Insurance Only</h3>
              <p>We don't list restaurants. We don't list car washes. We don't list anything except Medicare and insurance books of business. Every buyer, every seller, every template, every resource — built for this niche and nothing else.</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section className="section white-section" id="contact">
        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="section-tag">Get In Touch</div>
            <h2>We're Real People.<br /><em>Talk to Us.</em></h2>
            <p>Questions about listing, buying, or how the platform works? We respond to every message — usually within a few hours during business days.</p>
            <div>
              <div className="contact-item">
                <div className="ci-icon">📧</div>
                <div><div className="ci-label">Email</div><div className="ci-value">hello@bidmybook.com</div><div className="ci-sub">General questions & support</div></div>
              </div>
              <div className="contact-item">
                <div className="ci-icon">💼</div>
                <div><div className="ci-label">Seller Support</div><div className="ci-value">sellers@bidmybook.com</div><div className="ci-sub">Listing help, valuation questions, Pro upgrades</div></div>
              </div>
              <div className="contact-item">
                <div className="ci-icon">🔍</div>
                <div><div className="ci-label">Buyer Support</div><div className="ci-value">buyers@bidmybook.com</div><div className="ci-sub">Membership, NDA workflow, due diligence questions</div></div>
              </div>
              <div className="contact-item">
                <div className="ci-icon">⚖️</div>
                <div><div className="ci-label">Attorney Directory</div><div className="ci-value">legal@bidmybook.com</div><div className="ci-sub">Attorneys: request to be listed in our directory</div></div>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-wrap">
            <h3>Send Us a Message</h3>
            <p className="sub">We'll respond within 1 business day.</p>
            {sent ? (
              <p style={{ color: 'var(--green)', fontWeight: 700, fontSize: 15, lineHeight: 1.7 }}>
                ✓ Thanks for reaching out! Your message is in — we'll get back to you at {form.email} within 1 business day.
              </p>
            ) : (
              <>
                <div className="form-group">
                  <label>Your Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Smith" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@youragency.com" />
                </div>
                <div className="form-group">
                  <label>I Am A...</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option>Medicare Agent Looking to Sell</option>
                    <option>Agency Looking to Buy</option>
                    <option>Attorney Requesting Directory Listing</option>
                    <option>Media / Press Inquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what you're looking for or what questions you have..." />
                </div>
                <button className="btn btn-gold btn-block" onClick={send}>Send Message →</button>
              </>
            )}
          </Reveal>
        </div>
      </section>

      {/* TERMS / PRIVACY / AFFILIATE */}
      <section className="section cream-section" id="terms" style={{ paddingTop: 80 }}>
        <div className="container">
          <div className="section-tag">Legal Documents</div>
          <h2 className="section-h2">Terms & Privacy</h2>
          <div className="doc-tabs">
            <button className={`doc-tab ${tab === 'terms' ? 'active' : ''}`} onClick={() => setTab('terms')}>Terms of Use</button>
            <button className={`doc-tab ${tab === 'privacy' ? 'active' : ''}`} onClick={() => setTab('privacy')}>Privacy Policy</button>
            <button className={`doc-tab ${tab === 'affiliate' ? 'active' : ''}`} onClick={() => setTab('affiliate')}>Affiliate Program</button>
          </div>

          {tab === 'terms' && (
            <div className="doc-content">
              <h3>1. Marketplace Only — Not Legal or Financial Advice</h3>
              <p>BidMyBook.com ("BidMyBook," "we," "us") is a listing marketplace platform that connects sellers and buyers of insurance books of business. BidMyBook does not provide legal, financial, tax, or insurance advice. All transactions facilitated through or discovered via BidMyBook should be independently reviewed by licensed legal and financial professionals.</p>
              <h3>2. User Responsibilities</h3>
              <p>Sellers are responsible for ensuring that all information provided in their listings is accurate and complete. Buyers are responsible for conducting their own due diligence on any listing before entering into any transaction. Both parties are responsible for compliance with all applicable state and federal laws governing insurance license transfers, book of business sales, and client data protection.</p>
              <h3>3. HIPAA and Client Data</h3>
              <p>All users agree not to share Protected Health Information (PHI) or personally identifiable client information with any other party until a signed Non-Disclosure Agreement (NDA) is in place and appropriate contractual protections are established. BidMyBook's NDA workflow is a convenience tool — legal compliance remains the responsibility of both parties.</p>
              <h3>4. No Commission — Flat Fee Only</h3>
              <p>BidMyBook charges flat listing fees to sellers and monthly subscription fees to buyers. BidMyBook does not charge, receive, or negotiate any commission, referral fee, or transaction fee on the sale or purchase of any book of business listed on the platform.</p>
              <h3>5. Listing Fees Are Non-Refundable</h3>
              <p>Listing fees are non-refundable once a listing has been reviewed and approved. The 60-day guarantee applicable to Seller Pro listings provides for a relisting and valuation review — not a cash refund — in the event of zero qualified buyer inquiries within 60 days.</p>
              <h3>6. Limitation of Liability</h3>
              <p>BidMyBook is not a party to any transaction between buyers and sellers on this platform. BidMyBook makes no representations about the accuracy of any listing or the qualification of any buyer or seller. To the maximum extent permitted by law, BidMyBook's liability for any claim arising from use of this platform is limited to the fees paid to BidMyBook in the 12 months preceding the claim.</p>
            </div>
          )}
          {tab === 'privacy' && (
            <div className="doc-content">
              <h3>Information We Collect</h3>
              <p>BidMyBook collects information you provide directly: name, email address, phone number, state insurance license number, and listing details for sellers; name, email, license number, and payment information for buyers. We also collect standard website usage data (IP address, browser type, pages visited) through cookies and analytics.</p>
              <h3>How We Use Your Information</h3>
              <p>We use your information to operate the marketplace, verify your identity and licensing, facilitate connections between buyers and sellers, process payments, and send you notifications relevant to your listings or searches. We do not sell your personal information to third parties.</p>
              <h3>Client Data</h3>
              <p>BidMyBook does not store or process the personal information of insurance clients (policyholders). Client data shared between buyers and sellers during due diligence is exchanged directly between those parties — BidMyBook facilitates this connection but is not a party to or custodian of those data exchanges.</p>
              <h3>Contact</h3>
              <p>Privacy questions: privacy@bidmybook.com</p>
            </div>
          )}
          {tab === 'affiliate' && (
            <div className="doc-content" id="affiliate">
              <h3>BidMyBook Affiliate Program</h3>
              <p>Know Medicare agents who should be listing their books? Or agencies who are actively acquiring? BidMyBook's affiliate program pays you for qualified referrals.</p>
              <h3>How It Works</h3>
              <p>Receive a unique referral link. When a seller purchases a listing plan through your link, you earn 20% of the listing fee. When a buyer signs up for monthly access through your link, you earn $25/month for as long as they remain a subscriber. Payouts are made monthly via PayPal or ACH.</p>
              <h3>Who Should Apply</h3>
              <p>Insurance industry consultants, FMO staff, Medicare marketing organizations, insurance industry podcasters, state association members, and anyone with relationships in the Medicare agent community.</p>
              <h3>Apply</h3>
              <p>Email affiliate@bidmybook.com with your name, background, and how you plan to promote BidMyBook. We'll review and respond within 3 business days.</p>
            </div>
          )}
        </div>
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(36px,4.5vw,60px)' }}>Ready to Get Started?</h2>
        <p>List your book or browse what's available. Both take less than 10 minutes.</p>
        <div className="cta-group">
          <Link to="/sell" className="btn btn-dark">List My Book — From $99</Link>
          <Link to="/listings" className="cta-secondary">Browse Books for Sale →</Link>
        </div>
      </section>
    </>
  )
}
