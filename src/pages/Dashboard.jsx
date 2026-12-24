import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Seo, Icon, useListings, useToast } from '../components/ui'
import ListingCard from '../components/ListingCard'
import { getProfile, clearProfile, getMyNdaRequests, getMySubmissions, getMyAlerts, getSaved, toggleSaved } from '../lib/store'
import { isReal, isOpen } from '../lib/listings'
import { getSupabase, hasBackend } from '../lib/supabase'

export default function Dashboard() {
  const nav = useNavigate()
  const toast = useToast()
  const [profile, setProfile] = useState(null)
  const [tab, setTab] = useState('overview')
  const { listings: all } = useListings()
  const [saved, setSaved] = useState([])
  const [ndas, setNdas] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    const p = getProfile()
    if (!p) { nav('/account', { replace: true }); return }
    setProfile(p); setSaved(getSaved()); setNdas(getMyNdaRequests()); setSubmissions(getMySubmissions()); setAlerts(getMyAlerts())
  }, [nav])
  if (!profile) return <><Seo title="My Dashboard | BidMyBook" noindex /><div style={{ minHeight: '60vh' }} /></>

  const savedListings = all.filter((l) => saved.includes(l.id))
  const isSeller = profile.role === 'seller'

  const signOut = async () => {
    if (hasBackend) { try { const sb = await getSupabase(); await sb.auth.signOut() } catch { /* ignore */ } }
    clearProfile()
    toast('Signed out.')
    nav('/')
  }

  return (
    <>
      <Seo title="My Dashboard | BidMyBook" noindex />
      <div className="dash">
        <div className="dash-head">
          <div>
            <h1>Hello, {profile.firstName || 'there'}.</h1>
            <p>
              {profile.verified
                ? <span className="badge badge-verified">License checked</span>
                : <>This page shows activity from this device. We check your license when you submit a listing or request an introduction.</>}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {isSeller
              ? <Link to="/sell" className="btn btn-gold btn-sm">New listing</Link>
              : <Link to="/listings" className="btn btn-gold btn-sm">Browse listings</Link>}
            <button className="btn btn-outline-dark btn-sm" onClick={signOut}>Sign out</button>
          </div>
        </div>

        <div className="dash-stats">
          <div className="dash-stat"><div className="ds-num">{submissions.length}</div><div className="ds-lbl">My listings</div></div>
          <div className="dash-stat"><div className="ds-num">{ndas.length}</div><div className="ds-lbl">Introduction requests</div></div>
          <div className="dash-stat"><div className="ds-num">{savedListings.length}</div><div className="ds-lbl">Saved books</div></div>
          <div className="dash-stat"><div className="ds-num">{all.filter((l) => isReal(l) && isOpen(l)).length}</div><div className="ds-lbl">Live on the market</div></div>
        </div>

        <div className="dash-tabs">
          <button className={`dash-tab ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
          <button className={`dash-tab ${tab === 'listings' ? 'active' : ''}`} onClick={() => setTab('listings')}>My listings</button>
          <button className={`dash-tab ${tab === 'ndas' ? 'active' : ''}`} onClick={() => setTab('ndas')}>Requests</button>
          <button className={`dash-tab ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>Saved</button>
        </div>

        {tab === 'overview' && (
          <div>
            {submissions.length === 0 && ndas.length === 0 && savedListings.length === 0 ? (
              <div className="dash-empty">
                <div className="de-icon"><Icon name={isSeller ? 'tag' : 'chart'} size={34} /></div>
                <h3>{isSeller ? 'Ready to list your book?' : 'Ready to find your next acquisition?'}</h3>
                <p>
                  {isSeller
                    ? 'Your listing stays anonymous until you approve a buyer. It takes about ten minutes, and nothing is charged until the listing is approved.'
                    : 'Browse listings, save the ones you like, and register your criteria so new books reach you first.'}
                </p>
                {isSeller
                  ? <Link to="/sell" className="btn btn-gold">List my book</Link>
                  : <Link to="/buyers" className="btn btn-gold">Register buying criteria</Link>}
              </div>
            ) : (
              <div>
                {submissions.length > 0 && (
                  <>
                    <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, margin: '10px 0 14px' }}>My listings</h3>
                    {submissions.map((s, i) => (
                      <div className="dash-row" key={i}>
                        <div>
                          <div className="dr-title">{s.productType} — {s.states}</div>
                          <div className="dr-sub">${Number(s.commissions).toLocaleString('en-US')} annual renewals · {s.plan === 'pro' ? 'Seller Pro' : 'Seller Basic'}</div>
                        </div>
                        <span className="status-pill review">In review</span>
                      </div>
                    ))}
                  </>
                )}
                {ndas.length > 0 && (
                  <>
                    <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 20, margin: '26px 0 14px' }}>My introduction requests</h3>
                    {ndas.map((r, i) => (
                      <div className="dash-row" key={i}>
                        <div>
                          <div className="dr-title">#{r.listingCode} — {r.listingTitle}</div>
                          <div className="dr-sub">Requested {new Date(r.requestedAt).toLocaleDateString()}</div>
                        </div>
                        <span className={`status-pill ${r.status}`}>{r.status === 'pending' ? 'Awaiting review' : r.status}</span>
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
              <div className="de-icon"><Icon name="tag" size={34} /></div>
              <h3>No listings yet.</h3>
              <p>List your book in about ten minutes. It stays anonymous until you approve a buyer.</p>
              <Link to="/sell" className="btn btn-gold">List my book</Link>
            </div>
          ) : (
            submissions.map((s, i) => (
              <div className="dash-row" key={i}>
                <div>
                  <div className="dr-title">{s.productType} — {s.states}</div>
                  <div className="dr-sub">
                    ${Number(s.commissions).toLocaleString('en-US')} annual renewals · {s.clients} clients · {s.retention}% retention
                    {s.openOffers ? ' · Open to offers' : s.price ? ` · Asking $${Number(s.price).toLocaleString('en-US')}` : ''}
                  </div>
                </div>
                <span className="status-pill review">In review</span>
              </div>
            ))
          )
        )}

        {tab === 'ndas' && (
          ndas.length === 0 ? (
            <div className="dash-empty">
              <div className="de-icon"><Icon name="lock" size={34} /></div>
              <h3>No requests yet.</h3>
              <p>When you find a book you're serious about, ask for an introduction. We check your license, the seller decides, and you both sign an NDA.</p>
              <Link to="/listings" className="btn btn-gold">Browse listings</Link>
            </div>
          ) : (
            ndas.map((r, i) => (
              <div className="dash-row" key={i}>
                <div>
                  <div className="dr-title">#{r.listingCode} — {r.listingTitle}</div>
                  <div className="dr-sub">Requested {new Date(r.requestedAt).toLocaleDateString()} · We'll email you after the license check</div>
                </div>
                <span className={`status-pill ${r.status}`}>{r.status === 'pending' ? 'Awaiting review' : r.status}</span>
              </div>
            ))
          )
        )}

        {tab === 'saved' && (
          savedListings.length === 0 ? (
            <div className="dash-empty">
              <div className="de-icon"><Icon name="bell" size={34} /></div>
              <h3>No saved listings.</h3>
              <p>Use the star on a listing card to save it here.{alerts.length > 0 ? ` You have ${alerts.length} buyer alert${alerts.length === 1 ? '' : 's'} registered.` : ''}</p>
              <Link to="/listings" className="btn btn-gold">Browse listings</Link>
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
