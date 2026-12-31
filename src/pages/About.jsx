import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Reveal, Icon, PageHero, useToast } from '../components/ui'
import { Photo, hasPhoto } from '../components/art'
import { submitContact } from '../lib/store'
import { breadcrumbLd, ORG_ID } from '../lib/head'
import { CONTACT_EMAIL, PRICES, NOW, FOUNDING, SITE_URL, MAIL_ADDRESS } from '../lib/site'

const FOUNDER_ID = SITE_URL + '/about#darin-weidauer'

export default function About() {
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', role: 'I want to sell a book', message: '' })
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const send = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { toast('Please fill in your name, email and message.', 'error'); return }
    setBusy(true)
    const res = await submitContact(form)
    setBusy(false)
    if (!res.ok) { toast(`We couldn't send that. Please try again, or email ${CONTACT_EMAIL}.`, 'error'); return }
    setSent(true)
  }

  return (
    <>
      <Seo
        title="About BidMyBook and How to Contact Us"
        description="BidMyBook is a marketplace for buying and selling Medicare, life and P&C books of business. What we do, how we make money, who runs it and how to reach us."
        jsonLd={[
          breadcrumbLd([['Home', '/'], ['About', '/about']]),
          { '@type': 'AboutPage', url: SITE_URL + '/about', about: { '@id': ORG_ID } },
          {
            '@type': 'Person', '@id': FOUNDER_ID, name: 'Darin Weidauer', jobTitle: 'Founder',
            worksFor: { '@id': ORG_ID }, image: SITE_URL + '/darin-weidauer.webp',
            description: 'Founder of BidMyBook and of ECOS Insurance Solutions. Licensed insurance agent, gerontologist and U.S. Air Force veteran.',
            alumniOf: ['University of Southern California', 'Pepperdine University'],
            sameAs: ['https://www.myecos360.com/about/darin-weidauer/', 'https://www.ecosinsurancesolutions.com/'],
          },
        ]}
      />

      <PageHero art="about" tag="About" title={<>A marketplace for <em>one kind of sale.</em></>}>
        BidMyBook lists books of business for sale: Medicare Advantage, Medicare Supplement, life, annuity and P&amp;C. Nothing else.
      </PageHero>

      {hasPhoto('about') && (
        <div className="photo-band"><Photo name="about" eager /></div>
      )}

      <section className="section white-section">
        <div className="story-grid">
          <Reveal className="story-text">
            <div className="section-tag">Why it exists</div>
            <h2>Most agents sell their book <em>once.</em></h2>
            <p>An independent agent can spend twenty years building a block of renewals and never learn what it would sell for. When it's time to retire, the usual options are an offer from the upline, a conversation with a colleague, or a post in a forum.</p>
            <p>Any of those can work. None of them tells you what another buyer would have paid, and all of them mean telling people you are leaving before you have a deal.</p>
            <p>BidMyBook gives sellers a way to describe a book by its numbers, stay anonymous, and hear from more than one licensed buyer. It gives buyers a way to see real figures up front and skip the books that don't fit.</p>
          </Reveal>
          <Reveal className="story-visual">
            <div className="sv-stat">
              <div className="sv-num">${NOW.basic}</div>
              <div className="sv-label">{FOUNDING.active
                ? `Listing fee for the first ${FOUNDING.sellers} sellers. $${NOW.pro} for Pro.`
                : `Flat fee to publish a listing. $${PRICES.pro} for Pro.`}</div>
            </div>
            <div className="sv-rule" />
            <div className="sv-stat">
              <div className="sv-num">0%</div>
              <div className="sv-label">Commission or success fee on any sale.</div>
            </div>
            <div className="sv-rule" />
            <div className="sv-stat">
              <div className="sv-num">NDA</div>
              <div className="sv-label">A standard mutual form for both sides to sign before confidential figures are shared.</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section founder-section" id="founder">
        <div className="story-grid founder-grid">
          <Reveal className="founder-photo">
            <img src="/darin-weidauer.webp" alt="Darin Weidauer, founder of BidMyBook" width="640" height="960" loading="lazy" decoding="async" />
            <div className="founder-caption">
              <strong>Darin Weidauer</strong>
              <span>Founder · Licensed insurance agent, NPN 18580338</span>
            </div>
          </Reveal>
          <Reveal className="story-text">
            <div className="section-tag">Who runs it</div>
            <h2>Run by a working <em>agency owner.</em></h2>
            <p>BidMyBook is owned and run by Darin Weidauer. He is the founder of <a href="https://www.ecosinsurancesolutions.com/" target="_blank" rel="noopener">ECOS Insurance Solutions</a>, an independent agency that serves Medicare, life and annuity clients in 17 states. BidMyBook is its own business, separate from the agency.</p>
            <p>Darin is a gerontologist with a master's in long-term care from the USC Leonard Davis School of Gerontology, an MBA from Pepperdine University, and a master's in dispute resolution from the Straus Institute at Pepperdine's law school. He served 22 years in the U.S. Air Force, taught at Loyola Marymount University, and is a Registered Social Security Analyst.</p>
            <p>He also built <a href="https://www.myecos360.com/about/darin-weidauer/" target="_blank" rel="noopener">MyECOS360</a>, the operating framework his agency runs on, and wrote <em>Retire With Confidence: The Medicare Guide</em>.</p>
            <p>He holds the same kind of license as the agents who use this site. When a seller describes a book by carrier mix, retention and commissions, the person reading it knows what those numbers mean.</p>
          </Reveal>
        </div>
      </section>

      <section className="section cream-section">
        <div className="text-center">
          <div className="section-tag">How we operate</div>
          <h2 className="section-h2">What you can expect from us.</h2>
        </div>
        <Reveal>
          <div className="mission-pillars">
            <div className="pillar">
              <div className="pillar-icon"><Icon name="lock" size={26} /></div>
              <h3>Sellers stay anonymous</h3>
              <p>Listings carry no names. We don't collect client lists and we don't want them. Confidential documents pass directly from seller to buyer, with client names removed, once the two have signed an NDA with each other.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon"><Icon name="tag" size={26} /></div>
              <h3>We earn fees, not commissions</h3>
              <p>Our income is listing fees and buyer subscriptions. We have no stake in the price or in which buyer wins, so we have no reason to push a deal.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon"><Icon name="shield" size={26} /></div>
              <h3>People check the listings</h3>
              <p>Every listing and every buyer request is reviewed by a person, and license numbers are checked in state and national licensing records before anyone is introduced.</p>
            </div>
          </div>
        </Reveal>
        <div className="note-box" style={{ maxWidth: 860, margin: '50px auto 0' }}>
          <strong>What we don't do.</strong> BidMyBook is not a broker, law firm, escrow agent or insurance agency. We don't negotiate for either side, hold funds, or give legal or tax advice. Our price estimates and pricing reviews are informal guidance based on published ranges, not appraisals. We are a new marketplace: the example listings on the site are labeled as examples, and no example is ever presented as a book for sale.
        </div>
      </section>

      <section className="section white-section" id="contact">
        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="section-tag">Contact</div>
            <h2>Talk to <em>a person.</em></h2>
            <p>Questions about listing, buying or how a sale works? Send a message and we'll reply by email, normally within one business day.</p>
            <div>
              <div className="contact-item">
                <div className="ci-icon"><Icon name="mail" size={22} /></div>
                <div><div className="ci-label">Email</div><div className="ci-value"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div><div className="ci-sub">Sellers, buyers and attorneys</div></div>
              </div>
              <div className="contact-item">
                <div className="ci-icon"><Icon name="pin" size={22} /></div>
                <div><div className="ci-label">Mail</div><div className="ci-value">{MAIL_ADDRESS}</div><div className="ci-sub">BidMyBook mailing address</div></div>
              </div>
              <div className="contact-item">
                <div className="ci-icon"><Icon name="doc" size={22} /></div>
                <div><div className="ci-label">Policies</div><div className="ci-value"><Link to="/terms">Terms of use</Link> · <Link to="/privacy">Privacy policy</Link></div><div className="ci-sub">Plain-language versions of both</div></div>
              </div>
              <div className="contact-item">
                <div className="ci-icon"><Icon name="users" size={22} /></div>
                <div><div className="ci-label">Referral partners</div><div className="ci-value"><Link to="/affiliates">Affiliate program</Link></div><div className="ci-sub">For people who work with agents nearing retirement</div></div>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-wrap">
            <h3>Send a message</h3>
            <p className="sub">We reply by email, normally within one business day.</p>
            {sent ? (
              <p className="form-success" role="status">Thanks, your message is in. We'll reply to {form.email}.</p>
            ) : (
              <form onSubmit={send} noValidate>
                <div className="form-group">
                  <label htmlFor="c-name">Your name</label>
                  <input id="c-name" value={form.name} onChange={set('name')} autoComplete="name" />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email address</label>
                  <input id="c-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                </div>
                <div className="form-group">
                  <label htmlFor="c-role">What is this about?</label>
                  <select id="c-role" value={form.role} onChange={set('role')}>
                    <option>I want to sell a book</option>
                    <option>I want to buy a book</option>
                    <option>I'm an attorney or advisor</option>
                    <option>Affiliate program</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="c-msg">Message</label>
                  <textarea id="c-msg" value={form.message} onChange={set('message')} />
                </div>
                <button className="btn btn-gold btn-block" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="final-cta" style={{ padding: '90px 5%' }}>
        <h2 style={{ fontSize: 'clamp(36px,4.5vw,58px)' }}>Start with the numbers.</h2>
        <p>Get a free estimate for your book, or see what's listed.</p>
        <div className="cta-group">
          <Link to="/valuation" className="btn btn-dark">Estimate my book's value</Link>
          <Link to="/listings" className="cta-secondary">Browse listings</Link>
        </div>
      </section>
    </>
  )
}
