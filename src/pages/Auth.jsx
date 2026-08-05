import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Seo, useToast } from '../components/ui'
import { supabase, hasBackend } from '../lib/supabase'
import { saveProfile, getProfile } from '../lib/store'

export default function Auth() {
  const toast = useToast()
  const nav = useNavigate()
  const existing = getProfile()
  const [mode, setMode] = useState('register')
  const [role, setRole] = useState('seller')
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', password: '', license: '', licenseState: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  if (existing) {
    nav('/dashboard')
    return null
  }

  const register = async () => {
    if (!f.firstName || !f.email || (mode === 'register' && !f.license)) {
      toast('Please complete the required fields.', 'error'); return
    }
    if (hasBackend && f.password) {
      const { error } = await supabase.auth.signUp({
        email: f.email, password: f.password,
        options: { data: { first_name: f.firstName, last_name: f.lastName, role, license: f.license, license_state: f.licenseState } },
      })
      if (error) { toast(error.message, 'error'); return }
    }
    saveProfile({ ...f, role, verified: false, joinedAt: new Date().toISOString() })
    toast(`✓ Welcome to BidMyBook, ${f.firstName}! Your ${role} account is created — license verification usually takes under 24 hours.`)
    nav('/dashboard')
  }

  const signin = async () => {
    if (!f.email) { toast('Enter your email.', 'error'); return }
    if (hasBackend && f.password) {
      const { data, error } = await supabase.auth.signInWithPassword({ email: f.email, password: f.password })
      if (error) { toast(error.message, 'error'); return }
      const meta = data.user?.user_metadata || {}
      saveProfile({ firstName: meta.first_name || '', lastName: meta.last_name || '', email: f.email, role: meta.role || 'buyer', license: meta.license || '', licenseState: meta.license_state || '', verified: false })
    } else {
      saveProfile({ firstName: f.email.split('@')[0], lastName: '', email: f.email, role: 'buyer', license: '', licenseState: '', verified: false })
    }
    toast('✓ Signed in.')
    nav('/dashboard')
  }

  return (
    <>
      <Seo title="Sign In / Register — BidMyBook" description="Create your verified BidMyBook account to list your book or browse full listing details." />
      <div className="auth-wrap">
        <div className="auth-left">
          <h1>One Account.<br />Both Sides of<br />the <em>Deal.</em></h1>
          <p>Whether you're selling the book you spent 20 years building or acquiring your next block of renewals — it starts with a verified profile.</p>
          <div className="auth-points">
            <div className="auth-point"><span>✦</span> License verification within 24 hours — it's what keeps tire-kickers out</div>
            <div className="auth-point"><span>✦</span> Sellers stay 100% anonymous until they approve each NDA</div>
            <div className="auth-point"><span>✦</span> Buyers see full metrics on every active listing</div>
            <div className="auth-point"><span>✦</span> APA templates and due diligence tools included</div>
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-card">
            <h2>{mode === 'register' ? 'Create Your Account' : 'Welcome Back'}</h2>
            <p className="auth-sub">{mode === 'register' ? 'Free to create. Verification starts immediately.' : 'Sign in to your dashboard.'}</p>
            <div className="auth-toggle">
              <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
              <button className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>Sign In</button>
            </div>

            {mode === 'register' && (
              <>
                <div className="role-cards">
                  <button className={`role-card ${role === 'seller' ? 'selected' : ''}`} onClick={() => setRole('seller')}>
                    <div className="rc-icon">💼</div>
                    <div className="rc-name">I'm Selling</div>
                    <div className="rc-desc">List my book of business</div>
                  </button>
                  <button className={`role-card ${role === 'buyer' ? 'selected' : ''}`} onClick={() => setRole('buyer')}>
                    <div className="rc-icon">🔍</div>
                    <div className="rc-name">I'm Buying</div>
                    <div className="rc-desc">Acquire books & renewals</div>
                  </button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name <span className="req-star">*</span></label>
                    <input value={f.firstName} onChange={set('firstName')} placeholder="John" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input value={f.lastName} onChange={set('lastName')} placeholder="Smith" />
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Email <span className="req-star">*</span></label>
              <input type="email" value={f.email} onChange={set('email')} placeholder="john@youragency.com" />
            </div>
            <div className="form-group">
              <label>Password {hasBackend && <span className="req-star">*</span>}</label>
              <input type="password" value={f.password} onChange={set('password')} placeholder="••••••••" />
            </div>

            {mode === 'register' && (
              <div className="form-row">
                <div className="form-group">
                  <label>Insurance License # <span className="req-star">*</span></label>
                  <input value={f.license} onChange={set('license')} placeholder="A-1234567" />
                </div>
                <div className="form-group">
                  <label>License State</label>
                  <input value={f.licenseState} onChange={set('licenseState')} placeholder="FL" />
                </div>
              </div>
            )}

            <button className="btn btn-gold btn-block" onClick={mode === 'register' ? register : signin}>
              {mode === 'register' ? (role === 'seller' ? 'Create Seller Account →' : 'Create Buyer Account →') : 'Sign In →'}
            </button>
            <p className="auth-note">
              {mode === 'register'
                ? 'By registering you agree to our Terms of Use. We verify every license before granting full marketplace access.'
                : 'Forgot your password? Email hello@bidmybook.com and we\'ll get you back in.'}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
