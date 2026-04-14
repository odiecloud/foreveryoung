import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'
import { useLoginMutation } from '../hooks/useConvex'

const Login = () => {
  const navigate = useNavigate()
  const { loginUser } = useContext(AuthContext)
  const loginMutation = useLoginMutation()
  
  const [loginMode, setLoginMode] = useState('member') // 'admin' or 'member'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Admin login - hardcoded credentials
      if (loginMode === 'admin') {
        if (email === 'admin@foreveryoung.com' && password === 'AdminPass123!') {
          const adminUser = {
            _id: 'admin_' + Date.now(),
            email: 'admin@foreveryoung.com',
            firstName: 'Admin',
            lastName: 'User',
            role: 'super_admin'
          }
          loginUser(adminUser)
          toast.success('Admin login successful! Redirecting to dashboard...', { position: 'top-right' })
          setTimeout(() => navigate('/admin/dashboard'), 1500)
          return
        } else {
          toast.error('Invalid admin email or password', { position: 'top-right' })
          setLoading(false)
          return
        }
      }

      // Member login - use Convex database
      if (loginMode === 'member') {
        // Block admin credentials from Member tab
        if (email === 'admin@foreveryoung.com' || password === 'AdminPass123!') {
          toast.error('Admin credentials detected. Please use the Admin tab above to log in as administrator.', { position: 'top-right' })
          setLoading(false)
          return
        }

        if (!email.trim()) {
          toast.warning('Please enter your email', { position: 'top-right' })
          setLoading(false)
          return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          toast.error('Please enter a valid email address', { position: 'top-right' })
          setLoading(false)
          return
        }

        if (!password) {
          toast.warning('Please enter your password', { position: 'top-right' })
          setLoading(false)
          return
        }

        // Call Convex login mutation
        const user = await loginMutation({
          email: email.trim(),
          password: password
        })

        if (!user) {
          toast.error('Invalid email or password', { position: 'top-right' })
          setLoading(false)
          return
        }

        // Success - store user in AuthContext and localStorage
        loginUser({
          _id: user._id || user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role || 'client'
        })

        toast.success(`Welcome back, ${user.firstName}!`, { position: 'top-right' })
        setTimeout(() => navigate('/dashboard'), 1500)
        return
      }
    } catch (err) {
      toast.error(err.message || 'Login failed. Please try again.', { position: 'top-right' })
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
      {/* HERO SECTION */}
      <div style={{
        paddingTop: 'calc(7rem + 48px)',
        paddingBottom: '40px',
        paddingLeft: '24px',
        paddingRight: '24px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <LogIn className="w-12 h-12 text-white mx-auto mb-4" />
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 900,
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.1,
            marginBottom: '12px'
          }}>
            Welcome to Forever Young
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
            Your gateway to exceptional travel experiences
          </p>
        </div>
      </div>

      {/* LOGIN FORM SECTION */}
      <div style={{ padding: '60px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 300px)' }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '48px',
          border: '2px solid rgba(14, 165, 233, 0.15)',
          boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
          maxWidth: '500px',
          width: '100%'
        }}>
          {/* MODE SELECTOR TABS */}
          <div style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '32px',
            background: '#f0f9ff',
            borderRadius: '12px',
            padding: '4px'
          }}>
            <button
              onClick={() => {
                setLoginMode('member')
                setEmail('')
                setPassword('')
              }}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                borderRadius: '8px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                background: loginMode === 'member' ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'transparent',
                color: loginMode === 'member' ? 'white' : '#0369a1',
                transition: 'all 0.3s ease'
              }}
            >
              Member Login
            </button>
            <button
              onClick={() => {
                setLoginMode('admin')
                setEmail('')
                setPassword('')
              }}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                borderRadius: '8px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                background: loginMode === 'admin' ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'transparent',
                color: loginMode === 'admin' ? 'white' : '#0369a1',
                transition: 'all 0.3s ease'
              }}
            >
              Admin Login
            </button>
          </div>

          {/* INFO MESSAGE */}
          {loginMode === 'member' && (
            <div style={{
              background: 'rgba(14, 165, 233, 0.1)',
              border: '2px solid rgba(14, 165, 233, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '24px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9rem',
              color: '#0369a1',
              fontWeight: 500
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Members - Sign in to manage bookings and access your dashboard</span>
              </div>
            </div>
          )}

          {loginMode === 'admin' && (
            <div style={{
              background: 'rgba(14, 165, 233, 0.1)',
              border: '2px solid rgba(14, 165, 233, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '24px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9rem',
              color: '#0369a1',
              fontWeight: 500
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Admin Portal - Secured Access for Authorized Administrators</span>
              </div>
            </div>
          )}

          {/* LOGIN FORM */}
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* EMAIL */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#0c1f32',
                marginBottom: '8px',
                fontFamily: 'Inter, sans-serif'
              }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={loginMode === 'admin' ? 'admin@foreveryoung.com' : 'your@email.com'}
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e0f2fe',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box',
                  transition: 'all 0.3s ease',
                  opacity: loading ? 0.6 : 1
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e0f2fe'}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#0c1f32',
                marginBottom: '8px',
                fontFamily: 'Inter, sans-serif'
              }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={loginMode === 'admin' ? 'AdminPass123!' : 'Your password'}
                  required
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    paddingRight: '44px',
                    border: '2px solid #e0f2fe',
                    borderRadius: '10px',
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease',
                    opacity: loading ? 0.6 : 1
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                  onBlur={(e) => e.target.style.borderColor = '#e0f2fe'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    color: '#0369a1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: loading ? 0.5 : 1,
                    padding: '4px'
                  }}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px 16px',
                background: loading ? '#bfdbfe' : 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                fontFamily: 'Inter, sans-serif',
                marginTop: '8px'
              }}
              onMouseEnter={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => !loading && (e.target.style.transform = 'translateY(0)')}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* REGISTER LINK */}
          {loginMode === 'member' && (
            <p style={{
              fontSize: '0.9rem',
              color: '#587089',
              marginTop: '24px',
              textAlign: 'center',
              fontFamily: 'Inter, sans-serif'
            }}>
              Don't have an account? <Link to="/register" style={{ color: '#0369a1', fontWeight: 700, textDecoration: 'none' }}>Register here</Link>
            </p>
          )}

          {/* FOOTER MESSAGE */}
          <div style={{
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid #e0f2fe',
            fontSize: '0.85rem',
            color: '#587089',
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            lineHeight: 1.6
          }}>
            {loginMode === 'admin' ? (
              <p>For authorized administrators only. Contact support for access.</p>
            ) : (
              <div>
                <p style={{ marginBottom: '8px' }}>New to Forever Young?</p>
                <p>Create your account to book tours, manage reservations, and access member benefits.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
