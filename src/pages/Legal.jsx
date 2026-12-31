import React from 'react'
import { Link } from 'react-router-dom'
import { Seo, PageHero } from '../components/ui'
import { breadcrumbLd } from '../lib/head'
import { CONTACT_EMAIL, PRICES, FOUNDING, OPERATOR, MAIL_ADDRESS } from '../lib/site'
import { NDA_VERSION, NDA_DATE, NDA_NOTICE, NDA_INTRO, NDA_SECTIONS, NDA_SIGNATURE_FIELDS } from '../content/nda'

const UPDATED = 'December 31, 2026'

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
        <p>BidMyBook.com ("BidMyBook," "we," "us") is owned and operated by {OPERATOR}, {MAIL_ADDRESS}. It is a listing marketplace that connects sellers and buyers of insurance books of business. We do not provide legal, financial, tax or insurance advice, and we are not a broker, escrow agent or party to any sale. Have any transaction reviewed by your own licensed legal and financial professionals.</p>

        <h2>2. Your responsibilities</h2>
        <p>Sellers are responsible for the accuracy and completeness of what they submit. Buyers are responsible for their own due diligence before entering into any transaction. Both parties are responsible for complying with state and federal law, carrier contracts and CMS requirements that apply to license status, agent-of-record changes, commissions and client data.</p>

        <h2>3. Listings and example listings</h2>
        <p>We review listings before publishing them and may decline, edit for anonymity or remove any listing. Figures in a listing are supplied by the seller and are not audited or guaranteed by BidMyBook. Listings marked "Example" are illustrations of the listing format and are not books for sale.</p>

        <h2>4. Confidentiality and client data</h2>
        <p>Do not submit client names or protected health information to BidMyBook. A signed non-disclosure agreement does not make it lawful to share client information. Users agree not to share protected health information or client-identifying information with another user unless the disclosure is permitted by law and by the relevant carrier contracts. For Medicare and other health-plan business, that normally means waiting for a carrier-approved transfer or the client's written consent. Until then, share totals and reports with client names and identifiers removed.</p>

        <h2>5. The mutual NDA form</h2>
        <p>We publish a <Link to="/mutual-nda">standard mutual NDA form</Link> that a seller and a buyer may choose to sign with each other. It is one fixed form, offered as a convenience. BidMyBook is not a law firm, the form is not legal advice, and it is not a substitute for the advice of an attorney. We do not tailor it, explain how it applies to your sale, or advise you whether to sign it. Have your own attorney review it before you sign.</p>
        <p>BidMyBook is not a party to any NDA between users. We make no representation that the form is enforceable, sufficient or suitable for you, your state or your transaction. We do not enforce it, monitor compliance with it or resolve disputes under it, and we are not responsible if another user breaks it. If you sign it, your agreement is with the other party and you look only to them.</p>

        <h2>6. Fees</h2>
        <p>Sellers pay a one-time listing fee (currently ${PRICES.basic} for Basic and ${PRICES.pro} for Pro). Buyers pay a monthly subscription (currently ${PRICES.buyer}) when they request introductions. BidMyBook does not charge, receive or negotiate any commission, referral fee or transaction fee on the sale or purchase of a book of business.</p>
        {FOUNDING.active && (
          <p><strong>Founding offer.</strong> The first {FOUNDING.sellers} sellers whose listings we approve and publish pay no listing fee for Seller Basic, or ${FOUNDING.pro} instead of ${PRICES.pro} for Seller Pro, limited to one listing plan per seller. Buyers pay no subscription for introduction requests until {FOUNDING.listings} seller listings have been published. Buyers who requested an introduction before {FOUNDING.buyerCutoff} keep Buyer Access free for {FOUNDING.buyerMonths} months from that date. We may close the offer to new users at any time and will update this page when we do. Anyone who qualified before then keeps what they were given. All other terms apply unchanged.</p>
        )}

        <h2>7. Refunds and the 60-day promise</h2>
        <p>Listing fees are collected after a listing is approved and are non-refundable once the listing is published. If a Seller Pro listing receives no introduction request from a license-checked buyer within 60 days of publication, we will review its pricing with the seller, send it again to matching registered buyers and add 60 days to its term at no charge. This is a relaunch, not a cash refund. Buyer subscriptions can be cancelled at any time and are not refunded for the current month.</p>

        <h2>8. Acceptable use</h2>
        <p>You may not submit false information, misrepresent your license status, use information from a listing to identify or solicit a seller's clients, scrape the site, or use BidMyBook for any unlawful purpose. We may suspend any account or listing that breaks these terms.</p>

        <h2>9. What we check and what we do not</h2>
        <p>BidMyBook brings sellers and buyers together. It is not a party to any discussion, NDA or transaction between users. We do not verify, audit or guarantee what users tell us or tell each other, including listing figures, a user's identity, authority to sell, ownership of a book, carrier appointments, financial ability, or whether a user will do what they say.</p>
        <p>When we say a license was checked, we mean only that we looked up the license number a user gave us in a state or national licensing database on the day of the check. It does not confirm who the user is, that the license is still active later, or anything else about them. Do your own due diligence on the other party.</p>

        <h2>10. Disputes between users</h2>
        <p>If you have a dispute with another user, including over a listing, information that was shared, an NDA or a sale, it is between you and that user. To the fullest extent the law permits, you release BidMyBook and its owners, affiliates and personnel from all claims, demands and damages, known and unknown, arising out of that dispute. If you are a California resident, you waive California Civil Code section 1542, which says: "A general release does not extend to claims that the creditor or releasing party does not know or suspect to exist in his or her favor at the time of executing the release and that, if known by him or her, would have materially affected his or her settlement with the debtor or released party."</p>
        <p>You agree to indemnify BidMyBook against claims brought by another user or a third party that arise from information you submitted or shared, your breach of these terms or of an agreement with another user, or your violation of law.</p>

        <h2>11. Limitation of liability</h2>
        <p>The site, the listings and the forms we publish are provided as is, without warranties of any kind. To the fullest extent the law permits, BidMyBook is not liable for indirect, incidental or consequential losses, lost profits, or losses caused by another user, and our total liability for any claim arising from your use of the site is limited to the fees you paid to BidMyBook in the twelve months before the claim.</p>
        <p>Nothing in these terms excludes or limits liability for our own fraud, willful misconduct or gross negligence, or any liability that cannot lawfully be excluded or limited.</p>

        <h2>12. Governing law</h2>
        <p>These terms are governed by the laws of the State of Nevada. Any dispute with BidMyBook about these terms or the site will be brought in the state or federal courts located in Clark County, Nevada. This does not decide which law or court applies to an agreement between two users, who choose that for themselves.</p>

        <h2>13. How you agree, changes and contact</h2>
        <p>You agree to these terms when you tick the agreement box on a listing, buyer registration, introduction request or account form. We keep the date of the terms you agreed to with your submission. BidMyBook is for licensed insurance professionals acting in the course of business, not for personal or household use.</p>
        <p>We may update these terms and will change the date above when we do. If a change is material, we will also post a notice on the site and email registered users before it takes effect. Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or the <Link to="/about#contact">contact form</Link>. By mail: {OPERATOR}, {MAIL_ADDRESS}.</p>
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

        <h2>Health information and HIPAA</h2>
        <p>BidMyBook is not a HIPAA covered entity and is not a business associate of any carrier, agent or user. We do not receive protected health information and do not sign business associate agreements. Do not send us client names, Medicare numbers, policy numbers or health details.</p>

        <h2>How we use your information</h2>
        <p>To review and publish listings, look up license numbers in licensing records, introduce buyers and sellers who have both agreed to be introduced, send the notices you asked for, collect fees and answer your questions.</p>
        <p>We do not sell personal information, and we do not share it for advertising. To make any request about your information, including a do-not-sell request, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

        <h2>Who sees it</h2>
        <p>A seller's identity is shared with a buyer only after the seller approves that buyer. A buyer's name, license details and note are shared with the seller of the listing they ask about. We may disclose information if the law requires it.</p>
        <p>We use these service providers, which process data only to provide their service to us:</p>
        <ul>
          <li>Vercel: website hosting and visit counts that use no cookies</li>
          <li>Supabase: the database that stores submissions and accounts</li>
          <li>GoHighLevel: our contact records for sellers and buyers</li>
          <li>Zapier: an alert to us when a form is submitted</li>
          <li>Microsoft 365: email</li>
          <li>Stripe: card payments, once fees are charged</li>
        </ul>

        <h2>Tracking</h2>
        <p>The site sets no advertising or tracking cookies, and no third party collects information through it about what you do on other websites over time. Because we do not track you across sites, the site behaves the same whether or not your browser sends a Do Not Track signal.</p>

        <h2>Security</h2>
        <p>Submissions are sent over an encrypted connection and can be read only by the people who run BidMyBook. No system is perfectly secure, so share only what a listing or request needs.</p>

        <h2>Who the site is for</h2>
        <p>BidMyBook is for licensed insurance professionals. It is not directed to children, and we do not knowingly collect information from anyone under 18.</p>

        <h2>Who we are</h2>
        <p>BidMyBook is owned and operated by {OPERATOR}. Mail reaches us at {MAIL_ADDRESS}, and email at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

        <h2>Keeping and deleting it</h2>
        <p>We keep submissions for as long as they are needed for the purpose you gave them and for our records. To see, correct or delete your information, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

        <h2>Changes</h2>
        <p>This policy is effective {UPDATED}. We will update that date when the policy changes. If a change is material, we will also post a notice on the site and email registered users before it takes effect.</p>
      </LegalPage>
    </>
  )
}

export function MutualNda() {
  return (
    <>
      <Seo
        title="Mutual NDA Form for Selling an Insurance Book | BidMyBook"
        description="The standard mutual non-disclosure agreement for sellers and buyers of insurance books of business. Read it, have your attorney review it, then sign."
        jsonLd={[breadcrumbLd([['Home', '/'], ['Mutual NDA', '/mutual-nda']])]}
      />
      <PageHero tag="Standard form" title="Mutual non-disclosure agreement">
        The form a seller and a buyer can sign with each other before sharing confidential figures. Read it, have your own attorney review it, then sign it together.
      </PageHero>
      <section className="section white-section" style={{ paddingTop: 60 }}>
        <article className="prose nda-doc">
          <p className="prose-meta">Version {NDA_VERSION}, {NDA_DATE}</p>

          <aside className="nda-notice" aria-label="Read this before you sign">
            <h2>Read this before you sign</h2>
            {NDA_NOTICE.map((p) => <p key={p}>{p}</p>)}
          </aside>

          <div className="nda-actions">
            <button type="button" className="btn btn-dark" onClick={() => window.print()}>Print or save as PDF</button>
            <a className="btn btn-ghost-dark" href="/bidmybook-mutual-nda.docx" download>Download Word copy</a>
          </div>

          <h2 className="nda-how">How to use it</h2>
          <ol>
            <li>Each party reads the whole form and has their own attorney review it.</li>
            <li>Fill in the signature block only. If you change the wording, that is between the two of you and your attorneys.</li>
            <li>Both parties sign and each keeps a copy. BidMyBook does not need one and does not keep one.</li>
            <li>After signing, share totals and reports with client names and identifiers removed. Section 5 says what must wait.</li>
          </ol>

          <hr className="nda-rule" />

          <h2 className="nda-title">Mutual Non-Disclosure Agreement</h2>
          <p>{NDA_INTRO}</p>
          {NDA_SECTIONS.map((s, i) => (
            <React.Fragment key={s.title}>
              <h3>{i + 1}. {s.title}</h3>
              {s.paras.map((p) => <p key={p.slice(0, 48)}>{p}</p>)}
            </React.Fragment>
          ))}

          <h3>Signatures</h3>
          <p>BidMyBook listing reference: <span className="nda-line" /></p>
          <div className="nda-sign">
            {['Owner', 'Interested Party'].map((who) => (
              <div className="nda-sign-col" key={who}>
                <strong>{who}</strong>
                {NDA_SIGNATURE_FIELDS.map((f) => (
                  <div className="nda-field" key={f}><span className="nda-line" /><small>{f}</small></div>
                ))}
              </div>
            ))}
          </div>

          <p className="nda-foot">Questions about using the site: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We cannot tell you what this form means for your sale or whether you should sign it. That is a question for your attorney. See also our <Link to="/terms">terms of use</Link>.</p>
        </article>
      </section>
    </>
  )
}

export function Accessibility() {
  return (
    <>
      <Seo
        title="Accessibility | BidMyBook"
        description="How BidMyBook is built and tested for accessibility, what we know still needs work, and how to tell us about a problem."
        jsonLd={[breadcrumbLd([['Home', '/'], ['Accessibility', '/accessibility']])]}
      />
      <LegalPage tag="Accessibility" title="Accessibility" intro="We want every agent to be able to use this site.">
        <h2>What we aim for</h2>
        <p>We build BidMyBook to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. That means text you can read against its background, forms that work with a keyboard and a screen reader, pages that reflow on a phone and at 200% zoom, and animation that stops when your device asks for reduced motion.</p>

        <h2>How we test</h2>
        <p>Each release is checked with automated accessibility tools (Lighthouse and axe) on the main pages, at desktop and phone widths. Automated tools do not catch everything, so some problems may remain.</p>

        <h2>Known limits</h2>
        <ul>
          <li>The mutual NDA is offered as a Word file. If you need it in another format, ask and we will send one.</li>
          <li>The commission statement reader reads Excel and CSV files, not PDFs.</li>
        </ul>

        <h2>Tell us about a problem</h2>
        <p>If something on the site is hard to use, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and say which page and what happened. We reply within three business days, and we can take a listing, a buyer registration or a request by email or phone if the form does not work for you.</p>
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
        {FOUNDING.active && <p><strong>During the founding offer:</strong> Basic listings and buyer introductions are free, so there is no fee to share on those yet. A Pro listing pays 20% of its ${FOUNDING.pro} fee. The full rates above apply once the offer ends.</p>}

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
