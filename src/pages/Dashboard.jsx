import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Seo, useToast } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { getProfile, clearProfile, getMyNdaRequests, getMySubmissions, getSaved, toggleSaved, getListings } from '../lib/store'
import { supabase, hasBackend } from '../lib/supabase'

export default function Dashboard() {
  const nav = useNavigate()
  const toast = useToast()
  const profile = getProfile()
  const [tab, setTab] = useState('overview')
  const [all, setAll] = useState([])
  const [saved, setSaved] = useState(getSaved())
  const ndas = getMyNdaRequests()
  const submissions = getMySubmissions()

  useEffect(() => { getListings().then(setAll) }, [])
  useEffect(() => { if (!profile) nav('/account') }, [profile, nav])
  if (!profile) return null

  const savedListings = all.filter((l) => saved.includes(l.id))
  const isSeller = profile.role === 'seller'

  const signOut = async () => {
    if (hasBackend) { try { await supabase.auth.signOut() } catch { /* ignore */ } }
    clearProfile()
    toast('Signed out.')
    nav('/')
  }

  return (
    <>
      <Seo title="My Dashboard — BidMyBook" />
      <div className="dash">
        <div className="dash-head">
          <div>
            <h1>Welcome back, {profile.firstName || 'Agent'}.</h1>
            <p>
              {profile.verified
                ? <span className="badge badge-verified">✓ License Verified</span>
                : <>License verification <strong>in progress</strong> — usually complete within 24 hours. You can browse and prepare listings now.</>}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {isSeller
              ? <Link to="/sell" className="btn btn-gold btn-sm">+ New Listing</Link>
              : <Link to="/listings" className="btn btn-gold btn-sm">Browse Listings</Link>}
            <button className="btn btn-outline-dark btn-sm" onClick={signOut}>Sign Out</button>
          </div>
        </div>

        <div className="dash-stats">
          <div className="dash-stat"><div className="ds-num">{submissions.length}</div><div className="ds-lbl">My Listings</div></div>
          <div className="dash-stat"><div className="ds-num">{ndas.length}</div><div className="ds-lbl">NDA Requests</div></div>
          <div className="dash-stat"><div className="ds-num">{savedListings.length}</div><div className="ds-lbl">Saved Books</div></div>
          <div className="dash-stat"><div className="ds-num">{all.filter((l) => l.status !== 'sold').length}</div><div className="ds-lbl">Active on Market</div></div>
        </div>

        <div className="dash-tabs">
          <button className={`dash-tab ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
          <button className={`dash-tab ${tab === 'listings' ? 'active' : ''}`} onClick={() => setTab('listings')}>My Listings</button>
          <button className={`dash-tab ${tab === 'ndas' ? 'active' : ''}`} onClick={() => setTab('ndas')}>NDA Requests</button>
          <button className={`dash-tab ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>Saved</button>
        </div>

        {tab === 'overview' && (
          <div>
            {submissions.length === 0 && ndas.length === 0 && savedListings.length === 0 ? (
              <div className="dash-empty">
                <div className="de-icon">{isSeller ? '💼' : '🔍'}</div>
                <h3>{isSeller ? 'Ready to list your book?' : 'Ready to find your next acquisition?'}</h3>
                <p>
                  {isSeller
                    ? 'Your listing stays 100% anonymous until you approve each buyer\'s NDA. It takes about 10 minutes, and payment isn\'t collected until your listing is approved.'
                    : 'Browse active books, save the ones you like, and request NDA access to unlock full financials. Every listing shows real metrics upfront.'}
                </p>
                {isSeller
                  ? <Link to="/sell" className="btn btn-gold">List My Book →</Link>
                  : <Link to="/listings" className="btn btn-gold">Browse Active Listings →</Link>}
              </div>
            ) : (
              <div>
                {submissions.length > 0 && (
                  <>
                    <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, margin: '10px 0 14px' }}>My Listings</h3>
                    {submissions.map((s, i) => (
                      <div className="dash-row" key={i}>
                        <div>
                          <div className="dr-title">{s.productType} — {s.states}</div>
                          <div className="dr-sub">${Number(s.commissions).toLocaleString()} annual comms · {s.plan === 'pro' ? 'Seller Pro' : 'Seller Basic'} · Strength {s.strength}%</div>
                        </div>
                        <span className="status-pill review">In Review</span>
                      </div>
                    ))}
                  </>
                )}
                {ndas.length > 0 && (
                  <>
                    <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, margin: '26px 0 14px' }}>My NDA Requests</h3>
                    {ndas.map((r, i) => (
                      <div className="dash-row" key={i}>
                        <div>
                          <div className="dr-title">#{r.listingCode} — {r.listingTitle}</div>
                          <div className="dr-sub">Requested {new Date(r.requestedAt).toLocaleDateString()}</div>
                        </div>
                        <span className={`status-pill ${r.status}`}>{r.status === 'pending' ? 'Pending Seller' : r.status}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {tab === 'listings' && (
          submissions.length === 0 ? (
            <div className="dash-empty">
              <div className="de-icon">💼</div>
              <h3>No listings yet.</h3>
              <p>List your book in about 10 minutes. It stays anonymous until you approve each buyer's NDA request.</p>
              <Link to="/sell" className="btn btn-gold">List My Book →</Link>
            </div>
          ) : (
            submissions.map((s, i) => (
              <div className="dash-row" key={i}>
                <div>
                  <div className="dr-title">{s.productType} — {s.states}</div>
                  <div className="dr-sub">
                    ${Number(s.commissions).toLocaleString()} annual comms · {s.clients} clients · {s.retention}% retention
                    {s.openOffers ? ' · Open to offers' : s.price ? ` · Asking $${Number(s.price).toLocaleString()}` : ''}
                  </div>
                </div>
                <span className="status-pill review">In Review — live within 24h</span>
              </div>
            ))
          )
        )}

        {tab === 'ndas' && (
          ndas.length === 0 ? (
            <div className="dash-empty">
              <div className="de-icon">🔒</div>
              <h3>No NDA requests yet.</h3>
              <p>When you find a book you're serious about, request NDA access. The seller reviews your profile and approves — then full financials unlock.</p>
              <Link to="/listings" className="btn btn-gold">Browse Listings →</Link>
            </div>
          ) : (
            ndas.map((r, i) => (
              <div className="dash-row" key={i}>
                <div>
                  <div className="dr-title">#{r.listingCode} — {r.listingTitle}</div>
                  <div className="dr-sub">Requested {new Date(r.requestedAt).toLocaleDateString()} · You'll be emailed when the seller responds</div>
                </div>
                <span className={`status-pill ${r.status}`}>{r.status === 'pending' ? 'Pending Seller' : r.status}</span>
              </div>
            ))
          )
        )}

        {tab === 'saved' && (
          savedListings.length === 0 ? (
            <div className="dash-empty">
              <div className="de-icon">⭐</div>
              <h3>No saved listings.</h3>
              <p>Tap the star on any listing card to save it here for comparison.</p>
              <Link to="/listings" className="btn btn-gold">Browse Listings →</Link>
            </div>
          ) : (
            <div className="listings-grid">
              {savedListings.map((l) => (
                <ListingCard key={l.id} listing={l} saved onToggleSave={(id) => setSaved(toggleSaved(id))} />
              ))}
            </div>
          )
        )}
      </div>
    </>
  )
}
