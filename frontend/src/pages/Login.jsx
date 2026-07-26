import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, MapPin, Globe, Users, Star, ArrowRight } from 'lucide-react'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'
import { useLoginMutation } from '../hooks/useConvex'

const FONT = "'Inter', system-ui, sans-serif"

const ADMIN_ROLES = ['super_admin', 'admin', 'mca', 'advisor']

const Login = () => {
  const navigate = useNavigate()
  const { loginUser } = useContext(AuthContext)
  const loginMutation = useLoginMutation()

  const [email, setEmail]               = useState('')
  const [password, setPassword]         = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading]           = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email.trim()) { toast.warning('Please enter your email'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast.error('Invalid email address'); return }
    if (!password) { toast.warning('Please enter your password'); return }

    setLoading(true)
    try {
      const response = await loginMutation({ email: email.trim(), password })
      const user = response?.user ?? response
      if (!user || (!user._id && !user.id)) { toast.error('Invalid email or password'); return }

      loginUser({
        _id: user._id || user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role || 'client'
      })

      toast.success(`Welcome back, ${user.firstName || 'Admin'}!`)
      const dest = ADMIN_ROLES.includes(user.role) ? '/admin/dashboard' : '/dashboard'
      setTimeout(() => navigate(dest), 900)
    } catch (err) {
      toast.error(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page auth-login-page" style={{ minHeight: '100vh', display: 'flex', fontFamily: FONT }}>
      <style>{`
        .auth-page { min-height: 100vh; display: flex; flex-wrap: wrap; }
        .auth-brand-panel { flex: 0 0 45%; min-height: 100vh; transition: padding 0.2s ease, flex-basis 0.2s ease; overflow: hidden; }
        .auth-brand-content { display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-start; flex: 1; width: 100%; text-align: left; margin: 0; }
        .auth-brand-content h1 { font-size: clamp(3rem, 3vw, 4.2rem); }
        .auth-brand-content p { font-size: clamp(1.05rem, 1.4vw, 1.35rem); }
        .auth-form-panel { flex: 1; transition: padding 0.2s ease; }
        .auth-form-container { width: 100%; max-width: 420px; }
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
        flex: '0 0 45%', minHeight: '100vh',
        background: 'linear-gradient(160deg, #0f172a 0%, #1e3a5f 50%, #0ea5e9 100%)',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-start',
        padding: '48px 52px', position: 'relative', overflow: 'hidden'
      }}>
        {/* decorative circles */}
        <div style={{ position:'absolute', top:'-60px', right:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'absolute', bottom:'-80px', left:'-40px', width:'320px', height:'320px', borderRadius:'50%', background:'rgba(14,165,233,0.08)' }} />

        {/* Logo */}
        <div className="auth-brand-content" style={{ position:'relative', zIndex:1, padding: '48px 0' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'20px' }}>
            <img src="/images/FYT_Logo.png" alt="Forever Young Travels" style={{ width:'56px', height:'56px', objectFit:'contain' }} />
            <span style={{ fontSize:'1.25rem', fontWeight:900, color:'white', letterSpacing:'-0.01em' }}>Forever Young Tours</span>
          </div>
          <div style={{ width:'100%', maxWidth:'520px' }}>
            <h1 style={{ fontSize:'clamp(2.8rem,3vw,4.2rem)', fontWeight:900, color:'white', lineHeight:1.05, letterSpacing:'-0.03em', marginBottom:'20px' }}>
              Discover the World<br />
              <span style={{ color:'#7dd3fc' }}>On Your Terms</span>
            </h1>
            <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'clamp(1.05rem,1.4vw,1.35rem)', lineHeight:1.75, marginBottom:'40px' }}>
              Award-winning tours across Africa and beyond. Curated experiences, expert guides, and memories that last a lifetime.
            </p>
          </div>
        </div>

        {/* Feature pills */}
          <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
            {[
              { icon: MapPin, label: '50+ Destinations across Africa & beyond' },
              { icon: Users, label: 'Expert local guides on every journey' },
              { icon: Star,   label: '4.9★ rated by 2,000+ travellers' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={15} style={{ color:'#7dd3fc' }} />
                </div>
                <span style={{ color:'rgba(255,255,255,0.75)', fontSize:'0.875rem', fontWeight:500 }}>{label}</span>
              </div>
            ))}
          </div>

        {/* Bottom quote */}
        <div style={{ position:'relative', zIndex:1, borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:'24px' }}>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'0.78rem' }}>
            © 2025 Forever Young Travels · All rights reserved
          </p>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ── */}
      <div className="auth-form-panel" style={{
        flex: 1, display:'flex', alignItems:'center', justifyContent:'center',
        background:'#f8fafc', padding:'40px 24px', minHeight:'100vh'
      }}>
        <div className="auth-form-container" style={{ width:'100%', maxWidth:'420px' }}>

          {/* Mobile-only brand header */}
          <div className="auth-mobile-brand">
            <Link to="/" aria-label="Go to home page" style={{ display:'inline-flex' }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width:'68px', height:'68px', objectFit:'contain' }} />
            </Link>
          </div>

          {/* Form header */}
          <div style={{ marginBottom:'36px' }}>
            <h2 style={{ fontSize:'1.75rem', fontWeight:900, color:'#0f172a', letterSpacing:'-0.02em', marginBottom:'8px' }}>
              Sign in
            </h2>
            <p style={{ color:'#64748b', fontSize:'0.9rem' }}>
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} style={{ display:'flex', flexDirection:'column', gap:'18px' }}>

            {/* Email */}
            <div>
              <label style={{ display:'block', fontSize:'0.78rem', fontWeight:700, color:'#374151', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.04em' }}>
                Email Address
              </label>
              <div style={{ position:'relative' }}>
                <Mail size={15} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
                <input
                  type="email" value={email} onChange={e=>setEmail(e.target.value)}
                  placeholder="your@email.com" required disabled={loading}
                  style={{ width:'100%', padding:'12px 14px 12px 40px', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.9rem', fontFamily:FONT, boxSizing:'border-box', background:'white', color:'#0f172a', outline:'none', transition:'border-color 0.15s', opacity: loading?0.6:1 }}
                  onFocus={e=>e.target.style.borderColor='#0ea5e9'}
                  onBlur={e=>e.target.style.borderColor='#e2e8f0'}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px' }}>
                <label style={{ fontSize:'0.78rem', fontWeight:700, color:'#374151', textTransform:'uppercase', letterSpacing:'0.04em' }}>Password</label>
              </div>
              <div style={{ position:'relative' }}>
                <Lock size={15} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
                <input
                  type={showPassword ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)}
                  placeholder="Your password" required disabled={loading}
                  style={{ width:'100%', padding:'12px 44px 12px 40px', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.9rem', fontFamily:FONT, boxSizing:'border-box', background:'white', color:'#0f172a', outline:'none', transition:'border-color 0.15s', opacity: loading?0.6:1 }}
                  onFocus={e=>e.target.style.borderColor='#0ea5e9'}
                  onBlur={e=>e.target.style.borderColor='#e2e8f0'}
                />
                <button type="button" onClick={()=>setShowPassword(!showPassword)} disabled={loading}
                  style={{ position:'absolute', right:'12px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#94a3b8', display:'flex', alignItems:'center', padding:'4px' }}>
                  {showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              style={{ width:'100%', padding:'14px', background: loading?'#94a3b8':'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'12px', fontSize:'0.95rem', fontWeight:800, cursor: loading?'not-allowed':'pointer', fontFamily:FONT, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'4px', boxShadow: loading?'none':'0 8px 24px rgba(14,165,233,0.35)', transition:'all 0.18s' }}
              onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(14,165,233,0.45)' }}}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow= loading?'none':'0 8px 24px rgba(14,165,233,0.35)' }}>
              {loading ? 'Signing in…' : <><span>Sign In</span><ArrowRight size={16}/></>}
            </button>
          </form>

          {/* Register link */}
          <p style={{ textAlign:'center', marginTop:'28px', fontSize:'0.875rem', color:'#64748b' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color:'#0ea5e9', fontWeight:700, textDecoration:'none' }}>Create one free</Link>
          </p>

          {/* Divider note */}
          <div style={{ marginTop:'32px', paddingTop:'24px', borderTop:'1px solid #e2e8f0', textAlign:'center' }}>
            <p style={{ fontSize:'0.75rem', color:'#94a3b8', lineHeight:1.6 }}>
              Admins and members use the same login.<br />You'll be redirected to the right dashboard automatically.
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Login
