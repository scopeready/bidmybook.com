import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Seo, Icon, useToast, NpnLookup, Agree } from '../components/ui'
import { getSupabase, hasBackend } from '../lib/supabase'
import { saveProfile, getProfile } from '../lib/store'
import { CONTACT_EMAIL, TERMS_VERSION } from '../lib/site'
import { licenseProblem } from '../lib/validate'

export default function Auth() {
  const toast = useToast()
  const nav = useNavigate()
  const [mode, setMode] = useState('register')
  const [role, setRole] = useState('seller')
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', password: '', license: '', licenseState: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const [agreed, setAgreed] = useState(false)

  useEffect(() => { if (getProfile()) nav('/dashboard', { replace: true }) }, [nav])

  const register = async () => {
    if (!f.firstName || !f.email || !f.license || (hasBackend && f.password.length < 8)) {
      toast('Please complete the required fields. Passwords need at least 8 characters.', 'error'); return
    }
    if (licenseProblem(f.license)) { toast(licenseProblem(f.license), 'error'); return }
    if (!agreed) { toast('Please tick the box to agree to the terms.', 'error'); return }
    if (hasBackend && f.password) {
      const supabase = await getSupabase()
      const { error } = await supabase.auth.signUp({
        email: f.email, password: f.password,
        options: { data: { first_name: f.firstName, last_name: f.lastName, role, license: f.license, license_state: f.licenseState, agreed_terms: TERMS_VERSION } },
      })
      if (error) { toast(error.message, 'error'); return }
    }
    saveProfile({ ...f, role, verified: false, joinedAt: new Date().toISOString() })
    toast(`Welcome, ${f.firstName}. Your account is set up. We'll check your license within one business day.`)
    nav('/dashboard')
  }

  const signin = async () => {
    if (!f.email) { toast('Enter your email.', 'error'); return }
    if (hasBackend && f.password) {
      const supabase = await getSupabase()
      const { data, error } = await supabase.auth.signInWithPassword({ email: f.email, password: f.password })
      if (error) { toast(error.message, 'error'); return }
      const meta = data.user?.user_metadata || {}
      saveProfile({ firstName: meta.first_name || '', lastName: meta.last_name || '', email: f.email, role: meta.role || 'buyer', license: meta.license || '', licenseState: meta.license_state || '', verified: false })
    } else {
      saveProfile({ firstName: f.email.split('@')[0], lastName: '', email: f.email, role: 'buyer', license: '', licenseState: '', verified: false })
    }
    toast('Signed in.')
    nav('/dashboard')
  }

  return (
    <>
      <Seo title="Sign In or Register | BidMyBook" description="Create a BidMyBook account to keep track of your listing, saved books and introduction requests." noindex />
      <div className="auth-wrap">
        <div className="auth-left">
          <h1>One account for<br />selling or <em>buying.</em></h1>
          <p>An account keeps your listing, saved books and introduction requests in one place. You don't need one to browse, get an estimate or submit a listing.</p>
          <div className="auth-points">
            <div className="auth-point"><span><Icon name="check" size={16} /></span> We check every license in state and national licensing records</div>
            <div className="auth-point"><span><Icon name="check" size={16} /></span> Sellers stay anonymous until they approve a buyer</div>
            <div className="auth-point"><span><Icon name="check" size={16} /></span> Free to create, with no payment details needed</div>
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-card">
            <h2>{mode === 'register' ? 'Create your account' : 'Sign in'}</h2>
            <p className="auth-sub">{mode === 'register' ? 'Free. Takes about a minute.' : 'Sign in to your dashboard.'}</p>
            <div className="auth-toggle">
              <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
              <button className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>Sign in</button>
            </div>

            {mode === 'register' && (
              <>
                <div className="role-cards">
                  <button className={`role-card ${role === 'seller' ? 'selected' : ''}`} onClick={() => setRole('seller')}>
                    <div className="rc-icon"><Icon name="tag" size={24} /></div>
                    <div className="rc-name">I'm selling</div>
                    <div className="rc-desc">List my book of business</div>
                  </button>
                  <button className={`role-card ${role === 'buyer' ? 'selected' : ''}`} onClick={() => setRole('buyer')}>
                    <div className="rc-icon"><Icon name="chart" size={24} /></div>
                    <div className="rc-name">I'm buying</div>
                    <div className="rc-desc">Acquire a book of renewals</div>
                  </button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="af-1">First name <span className="req-star">*</span></label>
                    <input id="af-1" value={f.firstName} onChange={set('firstName')} autoComplete="given-name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="af-2">Last name</label>
                    <input id="af-2" value={f.lastName} onChange={set('lastName')} autoComplete="family-name" />
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label htmlFor="af-3">Email <span className="req-star">*</span></label>
              <input id="af-3" type="email" value={f.email} onChange={set('email')} autoComplete="email" />
            </div>
            <div className="form-group">
              <label htmlFor="af-4">Password {hasBackend && <span className="req-star">*</span>}</label>
              <input id="af-4" type="password" value={f.password} onChange={set('password')} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} />
            </div>

            {mode === 'register' && (
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="af-5">NPN or license number <span className="req-star">*</span> <NpnLookup /></label>
                  <input id="af-5" value={f.license} onChange={set('license')} placeholder="e.g. 12345678" aria-invalid={!!licenseProblem(f.license)} />
                  {licenseProblem(f.license) && <span className="field-error" role="alert">{licenseProblem(f.license)}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="af-6">License state</label>
                  <input id="af-6" value={f.licenseState} onChange={set('licenseState')} placeholder="e.g. TX" />
                </div>
              </div>
            )}

            {mode === 'register' && <Agree id="agree-account" checked={agreed} onChange={setAgreed} />}
            <button className="btn btn-gold btn-block" onClick={mode === 'register' ? register : signin}>
              {mode === 'register' ? 'Create account' : 'Sign in'}
            </button>
            <p className="auth-note">
              {mode === 'register'
                ? <>Creating an account is free.</>
                : <>Forgot your password? Email {CONTACT_EMAIL} and we'll reset it.</>}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
