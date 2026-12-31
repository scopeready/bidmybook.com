import { PRICES, NOW, FOUNDING, NPN_LOOKUP_URL, DEMAND, FEES_CHECKED } from '../lib/site'
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { PageArt, Photo, hasPhoto } from './art'
import { Link, useLocation } from 'react-router-dom'
import { canonicalFor, normalizeHead, pageGraph } from '../lib/head'
import { getListings, getInitialListings } from '../lib/store'

// ── Server-render plumbing ──
// HeadContext collects per-page head tags while prerendering.
// InitialData carries the build-time listings snapshot so the first render
// (server and browser) shows the same content.
export const HeadContext = createContext(null)
export const InitialData = createContext({ listings: null })

export function useListings() {
  const initial = useContext(InitialData).listings
  const [listings, setListings] = useState(initial || [])
  const [loaded, setLoaded] = useState(Boolean(initial))
  useEffect(() => {
    let live = true
    getListings().then((l) => { if (live) { setListings(l); setLoaded(true) } })
    return () => { live = false }
  }, [])
  return { listings, loaded }
}

export function initialDataFromWindow() {
  return { listings: getInitialListings() }
}

// ── Toasts ──
const ToastCtx = createContext(() => {})
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const push = useCallback((msg, kind = 'success') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, msg, kind }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5200)
  }, [])
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toast-wrap" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.kind}`}>{t.msg}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}
export const useToast = () => useContext(ToastCtx)

// ── Scroll reveal ──
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { el.classList.add('visible'); return }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  )
}

// ── Scroll to top on route change (respects hash anchors, leaves first load alone) ──
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { el.scrollIntoView({ behavior: first.current ? 'auto' : 'smooth' }); first.current = false; return }
    }
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// ── Per-page SEO ──
// Prerender: writes into HeadContext. Browser: keeps <head> in sync on navigation.
function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export function Seo({ title, description, path, noindex = false, type, jsonLd }) {
  const collector = useContext(HeadContext)
  const { pathname } = useLocation()
  const head = normalizeHead({ title, description, canonical: canonicalFor(path || pathname), noindex, type, jsonLd })
  if (collector) Object.assign(collector, head)
  const ld = head.jsonLd.length ? pageGraph(head.jsonLd) : ''

  useEffect(() => {
    document.title = head.title
    setMeta('meta[name="description"]', 'content', head.description)
    setMeta('link[rel="canonical"]', 'href', head.canonical)
    setMeta('meta[name="robots"]', 'content', head.noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large')
    setMeta('meta[property="og:title"]', 'content', head.title)
    setMeta('meta[property="og:description"]', 'content', head.description)
    setMeta('meta[property="og:url"]', 'content', head.canonical)
    setMeta('meta[name="twitter:title"]', 'content', head.title)
    setMeta('meta[name="twitter:description"]', 'content', head.description)
    let s = document.getElementById('page-ld')
    if (ld) {
      if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'page-ld'; document.head.appendChild(s) }
      s.textContent = ld
    } else if (s) s.remove()
  }, [head.title, head.description, head.canonical, head.noindex, ld])
  return null
}

// ── Modal ──
export function Modal({ open, onClose, children, label }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={label}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </div>
    </div>
  )
}

// ── FAQ ──
// Answers are always visible text: readable without a click, by people and by crawlers.
export function Faq({ items }) {
  return (
    <div className="qa-grid">
      {items.map((f) => (
        <div key={f.q} className="qa-item">
          <h3 className="qa-q">{f.q}</h3>
          <p className="qa-a">{f.a}</p>
        </div>
      ))}
    </div>
  )
}

// ── Icons (inline SVG, no emoji) ──
const PATHS = {
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  shield: <><path d="M12 3l7 3v5.5c0 4.2-2.9 7.9-7 9.5-4.1-1.6-7-5.3-7-9.5V6l7-3z" /><path d="M9 12l2.2 2.2L15 10.5" /></>,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  scale: <><path d="M12 4v16M6 20h12M5 8h14" /><path d="M5 8l-2.5 6a2.8 2.8 0 0 0 5 0L5 8zM19 8l-2.5 6a2.8 2.8 0 0 0 5 0L19 8z" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" /><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.8c2.2.6 3.5 2.4 3.5 5.2" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-5M12 16V8M16 16v-7" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.4" /></>,
  swap: <path d="M4 8h14l-3-3M20 16H6l3 3" />,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
}
export function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] || null}
    </svg>
  )
}

// ── Small shared pieces ──
export function PageHero({ tag, title, art, photo, children }) {
  const usePhoto = photo && hasPhoto(photo)
  return (
    <div className={`page-hero${art || usePhoto ? ' has-art' : ''}`}>
      {tag && <div className="hero-tag">{tag}</div>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
      {usePhoto ? <Photo name={photo} className="page-photo" eager /> : art && <PageArt name={art} />}
    </div>
  )
}


// Founding-member offer helpers. They render nothing once FOUNDING.active is false.
export function Price({ plan, sup = false }) {
  const was = PRICES[plan], now = NOW[plan]
  const fmt = (n) => (n === 0 ? 'Free' : sup ? <><sup>$</sup>{n}</> : `$${n}`)
  if (was === now) return fmt(was)
  return <><s className="was-price">${was}</s> {fmt(now)}</>
}

export function FoundingNote({ who, className = '' }) {
  if (!FOUNDING.active) return null
  return (
    <p className={`founding-note ${className}`}>
      <strong>Founding offer.</strong>{' '}
      {who === 'buyer'
        ? `Introductions are free for buyers until ${FOUNDING.listings} books are listed. No subscription and no card.`
        : `The first ${FOUNDING.sellers} sellers list free on Basic, or $${FOUNDING.pro} instead of $${PRICES.pro} on Pro.`}{' '}
      <Link to="/pricing#founding">How it works</Link>
    </p>
  )
}

// Opens NIPR's free lookup in a new tab, so the form the agent is filling in stays open.
export function NpnLookup() {
  return <a className="label-link" href={NPN_LOOKUP_URL} target="_blank" rel="noopener noreferrer">Find my NPN</a>
}

// Who is looking to buy, from real requests. Shown to sellers in place of made-up activity.
export function DemandStrip({ dark = false }) {
  return (
    <aside className={`demand${dark ? ' demand-dark' : ''}`} aria-label="Buyers on file">
      <div className="demand-head">
        <strong>{DEMAND.buyers} licensed buyers</strong> have asked us for books so far, in {DEMAND.states.length} states.
      </div>
      <ul className="demand-lines">
        {DEMAND.lines.map(([label, n]) => <li key={label}><span className="demand-n">{n}</span> asked about {label}</li>)}
      </ul>
      <div className="demand-foot">Licensed in {DEMAND.states.slice(0, -1).join(', ')} and {DEMAND.states.slice(-1)}. Some buyers asked about more than one line. Counted {DEMAND.asOf}.</div>
    </aside>
  )
}

// What each way of selling costs the seller on the same sale.
const fee = (n) => '$' + Math.round(n).toLocaleString('en-US')
export function FeeComparison({ sale = 250000 }) {
  const rows = [
    ['Sell to your FMO or an agency that buys books', 'No fee', fee(0), 'One buyer, who also sets the price'],
    ['Trade-magazine classified ad', 'Free to list, $1,000 finder\u2019s fee if it sells', fee(1000), 'The fee is paid on the honor system'],
    ['Online marketplaces that charge at closing', '3% to 5% of the sale price', `${fee(sale * 0.03)} to ${fee(sale * 0.05)}`, 'Some require escrow'],
    ['Business broker', '8% to 12%, often with a minimum fee', `${fee(sale * 0.08)} to ${fee(sale * 0.12)}`, 'Packages the book and negotiates for you'],
  ]
  return (
    <>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Table, scroll sideways to see all columns" style={{ maxWidth: 980, margin: '44px auto 0' }}>
        <table className="val-table fee-table">
          <thead><tr><th>Way to sell</th><th>What the seller pays</th><th>On a {fee(sale)} sale</th><th>Worth knowing</th></tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
            <tr className="fee-us"><td>BidMyBook</td><td>A flat listing fee, paid once. Nothing at closing</td><td className="highlight">{NOW.basic === 0 ? `$0 or $${NOW.pro} during the founding offer ($${PRICES.basic} or $${PRICES.pro} after)` : `$${PRICES.basic} or $${PRICES.pro}`}</td><td>You run the sale with your attorney</td></tr>
          </tbody>
        </table>
      </div>
      <p className="table-note">Fees are the ones each kind of service publishes, checked {FEES_CHECKED}. A lower fee is not always a better deal: an FMO buyout costs nothing but gives you one offer, and a broker does work a marketplace does not. <Link to="/guides/ways-to-sell-your-book">Compare the options and see the sources</Link>.</p>
    </>
  )
}

// Unchecked by default. The user's tick is recorded with the terms date.
export function Agree({ checked, onChange, id = 'agree' }) {
  return (
    <label className="agree" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>I am a licensed insurance agent or act for a licensed agency, and I agree to the <Link to="/terms" target="_blank">terms of use</Link> and <Link to="/privacy" target="_blank">privacy policy</Link>.</span>
    </label>
  )
}
