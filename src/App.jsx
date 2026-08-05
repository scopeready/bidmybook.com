import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { ToastProvider, ScrollManager } from './components/ui'
import { getProfile } from './lib/store'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import Sell from './pages/Sell'
import Valuation from './pages/Valuation'
import Pricing from './pages/Pricing'
import HowItWorks from './pages/HowItWorks'
import Resources from './pages/Resources'
import About from './pages/About'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const profile = getProfile()

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const links = (
    <>
      <li><NavLink to="/listings">Browse Books</NavLink></li>
      <li><NavLink to="/how-it-works">How It Works</NavLink></li>
      <li><NavLink to="/valuation">Valuation</NavLink></li>
      <li><NavLink to="/pricing">Pricing</NavLink></li>
      <li><NavLink to="/resources">Resources</NavLink></li>
      <li><NavLink to="/about">About</NavLink></li>
    </>
  )

  return (
    <>
      <nav className="nav">
        <Link to="/" className="nav-logo">Bid<span>My</span>Book</Link>
        <ul className="nav-links">
          {links}
          {profile ? (
            <li><NavLink to="/dashboard" className="nav-cta">My Dashboard</NavLink></li>
          ) : (
            <>
              <li><NavLink to="/account">Sign In</NavLink></li>
              <li><NavLink to="/sell" className="nav-cta">List Your Book</NavLink></li>
            </>
          )}
        </ul>
        <button className="nav-hamburger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          <NavLink to="/listings">Browse Books</NavLink>
          <NavLink to="/sell">List Your Book</NavLink>
          <NavLink to="/how-it-works">How It Works</NavLink>
          <NavLink to="/valuation">Valuation</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          <NavLink to="/about">About</NavLink>
          {profile ? <NavLink to="/dashboard">My Dashboard</NavLink> : <NavLink to="/account">Sign In / Register</NavLink>}
        </div>
      )}
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="footer-logo">Bid<span>My</span>Book</Link>
          <p className="footer-tagline">The only marketplace built exclusively for Medicare and insurance book of business transactions. Verified buyers. Serious sellers. Clean deals.</p>
        </div>
        <div className="footer-col">
          <h5>Marketplace</h5>
          <Link to="/listings">Browse All Listings</Link>
          <Link to="/sell">List Your Book</Link>
          <Link to="/valuation">Valuation Calculator</Link>
          <Link to="/pricing">Pricing</Link>
        </div>
        <div className="footer-col">
          <h5>Resources</h5>
          <Link to="/resources#valuation">Medicare Valuation Guide</Link>
          <Link to="/resources#apa">APA Template Library</Link>
          <Link to="/resources#hipaa">HIPAA + CMS FAQ</Link>
          <Link to="/resources#attorneys">Find an M&A Attorney</Link>
          <Link to="/resources#transfer">Carrier Transfer Checklist</Link>
        </div>
        <div className="footer-col">
          <h5>Company</h5>
          <Link to="/about">About BidMyBook</Link>
          <Link to="/about#contact">Contact Us</Link>
          <Link to="/about#terms">Terms of Use</Link>
          <Link to="/about#terms">Privacy Policy</Link>
          <Link to="/about#terms">Affiliate Program</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} BidMyBook.com · Also reachable at InsuranceBookSale.com · All rights reserved.</div>
        <div className="footer-social">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer">Twitter/X</a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
      <p className="footer-legal">
        BidMyBook is a listing marketplace platform and does not provide legal, financial, tax, or insurance advice. All transactions should be reviewed by a licensed attorney in your state. Insurance license transfers are subject to state law and individual carrier approval. HIPAA compliance is the responsibility of each party to any transaction. CMS Medicare marketing regulations govern agent-to-beneficiary activity and do not apply to book-of-business sales between licensed agents.
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/valuation" element={<Valuation />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/account" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </ToastProvider>
  )
}
