import React, { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useRegister } from '../hooks/useConvex'
import { Eye, EyeOff, Mail, Lock, User, Globe, ArrowRight, CheckCircle, Shield, Gift, Headphones } from 'lucide-react'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'

const FONT = "'Inter', system-ui, sans-serif"

const inp = {
  width: '100%', padding: '11px 14px 11px 40px',
  border: '1.5px solid #e2e8f0', borderRadius: '12px',
  fontSize: '0.9rem', fontFamily: FONT,
  boxSizing: 'border-box', background: 'white',
  color: '#0f172a', outline: 'none', transition: 'border-color 0.15s'
}

const pwStrength = (pw) => {
  if (!pw) return { score: 0, label: '', color: '#e2e8f0' }
  let s = 0
  if (pw.length >= 8) s++
  if (/[A-Z]/.test(pw)) s++
  if (/[0-9]/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  const map = [
    { label: 'Weak',      color: '#ef4444' },
    { label: 'Fair',      color: '#f59e0b' },
    { label: 'Good',      color: '#22c55e' },
    { label: 'Strong',    color: '#0ea5e9' },
    { label: 'Very Strong', color: '#6366f1' },
  ]
  return { score: s, ...map[s] }
}

const Register = () => {
  const navigate = useNavigate()
  const { loginUser } = useContext(AuthContext)
  const register = useRegister()

  const [formData, setFormData] = useState({
    email: '', password: '', confirmPassword: '', firstName: '', lastName: ''
  })
  const [showPassword, setShowPassword]             = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading]                       = useState(false)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const strength = pwStrength(formData.password)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.firstName || !formData.lastName) { toast.warning('First name and last name are required'); return }
    if (!formData.email) { toast.warning('Email is required'); return }
    if (formData.password.length < 8) { toast.warning('Password must be at least 8 characters'); return }
    if (formData.password !== formData.confirmPassword) { toast.error('Passwords do not match'); return }

    setLoading(true)
    try {
      const response = await register({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        password: formData.password,
        role: 'client',
        status: 'active'
      })
      const newUser = response?.user ?? response

      if (newUser && (newUser._id || newUser.id)) {
        loginUser({
          _id: newUser._id || newUser.id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          role: newUser.role || 'client'
        })
      }

      toast.success(`Welcome, ${formData.firstName}!`)
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      console.error('[Register] Error:', err)
      toast.error(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page auth-register-page" style={{ minHeight: '100vh', display: 'flex', fontFamily: FONT }}>
      <style>{`
        .auth-page { min-height: 100vh; display: flex; flex-wrap: wrap; }
        .auth-brand-panel { flex: 0 0 42%; min-height: 100vh; transition: padding 0.2s ease, flex-basis 0.2s ease; overflow: hidden; }
        .auth-brand-content { display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-start; flex: 1; width: 100%; text-align: left; margin: 0; }
        .auth-brand-content h1 { font-size: clamp(2.8rem, 3vw, 4rem); }
        .auth-brand-content p { font-size: clamp(1.05rem, 1.4vw, 1.3rem); }
        .auth-form-panel { flex: 1; transition: padding 0.2s ease; }
        .auth-form-container { width: 100%; max-width: 440px; }
        .auth-mobile-brand { display: none; }
        .auth-name-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 1024px) {
          .auth-page { flex-direction: column; }
          .auth-brand-panel { width: 100%; flex: none; min-height: auto; padding: 32px 24px; }
          .auth-form-panel { width: 100%; flex: none; min-height: auto; padding: 32px 20px; }
          .auth-form-container { max-width: 100%; }
        }
        @media (max-width: 767px) {
          .auth-page { display: flex; flex-direction: column; }
          .auth-brand-panel { display: none !important; }
          .auth-form-panel { width: 100%; flex: none; min-height: 100vh; padding: 24px 16px; }
          .auth-form-container { max-width: 100%; }
          .auth-mobile-brand { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; margin-bottom: 24px; }
          .auth-name-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .auth-brand-panel { padding: 24px 18px; }
          .auth-form-panel { padding: 24px 16px; }
          .auth-name-row { grid-template-columns: 1fr; }
          .auth-form-container { padding-bottom: 12px; }
        }
      `}</style>

      {/* ── LEFT BRAND PANEL ── */}
      <div className="auth-brand-panel" style={{
        flex: '0 0 42%', minHeight: '100vh',
        background: 'linear-gradient(160deg, #0f172a 0%, #1e3a5f 50%, #0ea5e9 100%)',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-start',
        padding: '48px 52px', position: 'relative', overflow: 'hidden'
      }}>
        {/* decorative circles */}
        <div style={{ position:'absolute', top:'-60px', right:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'absolute', bottom:'-80px', left:'-40px', width:'320px', height:'320px', borderRadius:'50%', background:'rgba(14,165,233,0.08)' }} />

        {/* Logo + Hero */}
        <div className="auth-brand-content" style={{ position:'relative', zIndex:1, padding: '48px 0' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'22px' }}>
            <img src="/images/FYT_Logo.png" alt="Forever Young Travels" style={{ width:'60px', height:'60px', objectFit:'contain' }} />
            <span style={{ fontSize:'1.3rem', fontWeight:900, color:'white', letterSpacing:'-0.01em' }}>Forever Young Tours</span>
          </div>
          <div style={{ width:'100%', maxWidth:'520px' }}>
            <h1 style={{ fontSize:'clamp(2.8rem,3vw,4rem)', fontWeight:900, color:'white', lineHeight:1.05, letterSpacing:'-0.03em', marginBottom:'20px' }}>
              Start Your Journey<br />
              <span style={{ color:'#7dd3fc' }}>Today for Free</span>
            </h1>
            <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'clamp(1.05rem,1.4vw,1.3rem)', lineHeight:1.75, marginBottom:'36px' }}>
              Join thousands of travellers who have discovered the world through our curated experiences.
            </p>
          </div>
        </div>

          {/* Benefit list */}
          <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
            {[
              { icon: CheckCircle, label: 'Instant access to 200+ tours',            color: '#7dd3fc' },
              { icon: Shield,      label: 'Secure booking & money-back guarantee',    color: '#7dd3fc' },
              { icon: Gift,        label: 'Earn rewards on every booking',            color: '#7dd3fc' },
              { icon: Headphones,  label: '24/7 travel support from our team',        color: '#7dd3fc' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                <div style={{ width:'30px', height:'30px', borderRadius:'8px', background:'rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={14} style={{ color }} />
                </div>
                <span style={{ color:'rgba(255,255,255,0.72)', fontSize:'0.875rem', fontWeight:500 }}>{label}</span>
              </div>
            ))}
          </div>

        {/* Footer */}
        <div style={{ position:'relative', zIndex:1, borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:'24px' }}>
          <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.78rem' }}>
            2025 Forever Young Travels · All rights reserved
          </p>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ── */}
      <div className="auth-form-panel" style={{
        flex:1, display:'flex', alignItems:'center', justifyContent:'center',
        background:'#f8fafc', padding:'40px 24px', overflowY:'auto'
      }}>
        <div className="auth-form-container" style={{ width:'100%', maxWidth:'440px' }}>

          {/* Mobile-only brand header */}
          <div className="auth-mobile-brand">
            <Link to="/" aria-label="Go to home page" style={{ display:'inline-flex' }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width:'68px', height:'68px', objectFit:'contain' }} />
            </Link>
          </div>

          {/* Header */}
          <div style={{ marginBottom:'28px' }}>
            <h2 style={{ fontSize:'1.65rem', fontWeight:900, color:'#0f172a', letterSpacing:'-0.02em', marginBottom:'6px' }}>
              Create your account
            </h2>
            <p style={{ color:'#64748b', fontSize:'0.875rem' }}>
              Fill in your details and start exploring the world.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'15px' }}>

            {/* Name row */}
            <div className="auth-name-row" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
              {[
                { name:'firstName', placeholder:'John',  label:'First Name' },
                { name:'lastName',  placeholder:'Doe',   label:'Last Name' },
              ].map(f => (
                <div key={f.name}>
                  <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#374151', marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.04em' }}>{f.label}</label>
                  <div style={{ position:'relative' }}>
                    <User size={14} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
                    <input
                      type="text" name={f.name} value={formData[f.name]}
                      onChange={handleChange} placeholder={f.placeholder} required disabled={loading}
                      style={{ ...inp, opacity: loading?0.6:1 }}
                      onFocus={e=>e.target.style.borderColor='#0ea5e9'}
                      onBlur={e=>e.target.style.borderColor='#e2e8f0'}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Email */}
            <div>
              <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#374151', marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.04em' }}>Email Address</label>
              <div style={{ position:'relative' }}>
                <Mail size={14} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
                <input
                  type="email" name="email" value={formData.email}
                  onChange={handleChange} placeholder="you@example.com" required disabled={loading}
                  style={{ ...inp, opacity: loading?0.6:1 }}
                  onFocus={e=>e.target.style.borderColor='#0ea5e9'}
                  onBlur={e=>e.target.style.borderColor='#e2e8f0'}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#374151', marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.04em' }}>Password</label>
              <div style={{ position:'relative' }}>
                <Lock size={14} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
                <input
                  type={showPassword?'text':'password'} name="password" value={formData.password}
                  onChange={handleChange} placeholder="Min. 8 characters" required disabled={loading}
                  style={{ ...inp, paddingRight:'44px', opacity: loading?0.6:1 }}
                  onFocus={e=>e.target.style.borderColor='#0ea5e9'}
                  onBlur={e=>e.target.style.borderColor='#e2e8f0'}
                />
                <button type="button" onClick={()=>setShowPassword(!showPassword)} disabled={loading}
                  style={{ position:'absolute', right:'12px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#94a3b8', display:'flex', padding:'4px' }}>
                  {showPassword ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
              {/* Strength bar */}
              {formData.password && (
                <div style={{ marginTop:'8px' }}>
                  <div style={{ display:'flex', gap:'4px', marginBottom:'4px' }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{ flex:1, height:'3px', borderRadius:'2px', background: i<=strength.score ? strength.color : '#e2e8f0', transition:'background 0.2s' }} />
                    ))}
                  </div>
                  <span style={{ fontSize:'0.7rem', color: strength.color, fontWeight:700 }}>{strength.label}</span>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#374151', marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.04em' }}>Confirm Password</label>
              <div style={{ position:'relative' }}>
                <Lock size={14} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
                <input
                  type={showConfirmPassword?'text':'password'} name="confirmPassword" value={formData.confirmPassword}
                  onChange={handleChange} placeholder="Repeat your password" required disabled={loading}
                  style={{
                    ...inp, paddingRight:'44px', opacity: loading?0.6:1,
                    borderColor: formData.confirmPassword
                      ? formData.confirmPassword === formData.password ? '#0ea5e9' : '#ef4444'
                      : '#e2e8f0'
                  }}
                  onFocus={e=>e.target.style.borderColor = formData.confirmPassword === formData.password && formData.confirmPassword ? '#0ea5e9' : '#0ea5e9'}
                  onBlur={e=>e.target.style.borderColor = formData.confirmPassword
                    ? formData.confirmPassword === formData.password ? '#0ea5e9' : '#ef4444'
                    : '#e2e8f0'}
                />
                <button type="button" onClick={()=>setShowConfirmPassword(!showConfirmPassword)} disabled={loading}
                  style={{ position:'absolute', right:'12px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#94a3b8', display:'flex', padding:'4px' }}>
                  {showConfirmPassword ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
              {formData.confirmPassword && formData.confirmPassword !== formData.password && (
                <p style={{ fontSize:'0.72rem', color:'#ef4444', marginTop:'4px', fontWeight:600 }}>Passwords do not match</p>
              )}
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              style={{ width:'100%', padding:'13px', background: loading?'#94a3b8':'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'12px', fontSize:'0.95rem', fontWeight:800, cursor: loading?'not-allowed':'pointer', fontFamily:FONT, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'4px', boxShadow: loading?'none':'0 8px 24px rgba(14,165,233,0.35)', transition:'all 0.18s' }}
              onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(14,165,233,0.45)' }}}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow= loading?'none':'0 8px 24px rgba(14,165,233,0.35)' }}>
              {loading ? 'Creating Account…' : <><span>Create Account</span><ArrowRight size={16}/></>}
            </button>
          </form>

          {/* Sign in link */}
          <p style={{ textAlign:'center', marginTop:'24px', fontSize:'0.875rem', color:'#64748b' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:'#0ea5e9', fontWeight:700, textDecoration:'none' }}>Sign in</Link>
          </p>

          {/* Footer note */}
          <div style={{ marginTop:'28px', paddingTop:'20px', borderTop:'1px solid #e2e8f0', textAlign:'center' }}>
            <p style={{ fontSize:'0.72rem', color:'#94a3b8', lineHeight:1.6 }}>
              By creating an account you agree to our{' '}
              <Link to="/terms" style={{ color:'#64748b', textDecoration:'underline' }}>Terms of Service</Link>
              {' '}and{' '}
              <Link to="/privacy" style={{ color:'#64748b', textDecoration:'underline' }}>Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Register