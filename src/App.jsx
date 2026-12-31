import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { ToastProvider, ScrollManager } from './components/ui'
import { getProfile } from './lib/store'
import { CONTACT_EMAIL, OPERATOR, MAIL_ADDRESS } from './lib/site'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import Sell from './pages/Sell'
import Valuation from './pages/Valuation'
import StatementReader from './pages/StatementReader'
import Pricing from './pages/Pricing'
import HowItWorks from './pages/HowItWorks'
import Resources from './pages/Resources'
import Buyers from './pages/Buyers'
import About from './pages/About'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import { GuidesIndex, GuidePage } from './pages/Guides'
import { Terms, Privacy, Affiliates, Accessibility, MutualNda, NotFound } from './pages/Legal'

const NAV = [
  ['/listings', 'Listings'],
  ['/buyers', 'Buyers'],
  ['/how-it-works', 'How it works'],
  ['/valuation', 'Valuation'],
  ['/pricing', 'Pricing'],
  ['/guides', 'Guides'],
]

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [signedIn, setSignedIn] = useState(false)
  const location = useLocation()

  useEffect(() => { setMenuOpen(false); setSignedIn(Boolean(getProfile())) }, [location.pathname])

  return (
    <header>
      <a href="#main" className="skip-link">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <Link to="/" className="nav-logo" aria-label="BidMyBook home">Bid<span>My</span>Book</Link>
        <ul className="nav-links">
          {NAV.map(([to, label]) => <li key={to}><NavLink to={to}>{label}</NavLink></li>)}
          {signedIn
            ? <li><NavLink to="/dashboard">Dashboard</NavLink></li>
            : <li><NavLink to="/account">Sign in</NavLink></li>}
          <li><NavLink to="/sell" className="nav-cta">List your book</NavLink></li>
        </ul>
        <button className="nav-hamburger" aria-label="Menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <NavLink to="/sell">List your book</NavLink>
          {NAV.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <NavLink to="/statement-reader">Statement reader</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          <NavLink to="/about">About</NavLink>
          {signedIn ? <NavLink to="/dashboard">Dashboard</NavLink> : <NavLink to="/account">Sign in</NavLink>}
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="footer-logo">Bid<span>My</span>Book</Link>
          <p className="footer-tagline">A marketplace where licensed insurance agents list, value and sell books of business. Anonymous listings, license-checked buyers, flat fees.</p>
          <p className="footer-contact"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
        <nav className="footer-col" aria-label="Marketplace">
          <h2>Marketplace</h2>
          <Link to="/listings">Browse listings</Link>
          <Link to="/sell">List your book</Link>
          <Link to="/buyers">Register as a buyer</Link>
          <Link to="/valuation">Valuation calculator</Link>
          <Link to="/statement-reader">Commission statement reader</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/how-it-works">How it works</Link>
        </nav>
        <nav className="footer-col" aria-label="Guides">
          <h2>Guides</h2>
          <Link to="/guides/medicare-book-of-business-valuation">What a Medicare book is worth</Link>
          <Link to="/guides/how-to-sell-a-medicare-book-of-business">How to sell a book</Link>
          <Link to="/guides/how-to-buy-a-book-of-business">How to buy a book</Link>
          <Link to="/guides/lump-sum-vs-earn-out">Lump sum vs earn-out</Link>
          <Link to="/guides/cms-hipaa-rules-book-of-business-sale">CMS and HIPAA rules</Link>
          <Link to="/guides">All guides</Link>
        </nav>
        <nav className="footer-col" aria-label="Company">
          <h2>Company</h2>
          <Link to="/about">About</Link>
          <Link to="/about#contact">Contact</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/affiliates">Affiliate program</Link>
          <Link to="/mutual-nda">Mutual NDA form</Link>
          <Link to="/terms">Terms of use</Link>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/accessibility">Accessibility</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} BidMyBook. All rights reserved.</div>
        <address className="footer-address">BidMyBook is operated by {OPERATOR}, {MAIL_ADDRESS}</address>
      </div>
      <p className="footer-legal">
        BidMyBook is a listing marketplace. It is not a broker, a party to any sale, a law firm or an insurance agency, and nothing on this site is legal, tax, financial or insurance advice. Listing figures are supplied by sellers and are not audited. Transfers of insurance business depend on state law, carrier policy and your contracts, and each party is responsible for meeting its own privacy and regulatory obligations. Have an attorney review any transaction.
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <ScrollManager />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/listings/:id" element={<ListingDetail />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/buyers" element={<Buyers />} />
          <Route path="/valuation" element={<Valuation />} />
          <Route path="/statement-reader" element={<StatementReader />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/guides" element={<GuidesIndex />} />
          <Route path="/guides/:slug" element={<GuidePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/mutual-nda" element={<MutualNda />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/affiliates" element={<Affiliates />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/account" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ToastProvider>
  )
}
