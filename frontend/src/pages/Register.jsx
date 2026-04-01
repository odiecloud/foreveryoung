import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCreateUser } from '../hooks/useConvex'
import { Eye, EyeOff, UserPlus } from 'lucide-react'

const Register = () => {
  const navigate = useNavigate()
  const createUser = useCreateUser()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.firstName || !formData.lastName) {
      setError('First name and last name are required')
      return
    }

    if (!formData.email) {
      setError('Email is required')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      await createUser({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        password: formData.password,
        role: 'client',
        status: 'active'
      })

      setSuccess(true)
      setTimeout(() => {
        navigate('/login?registered=true')
      }, 2000)
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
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
        <div style={{ maxWidth: '500px', margin: '0 auto', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <UserPlus className="w-12 h-12 text-white mx-auto mb-4" />
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 900,
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.1,
            marginBottom: '12px'
          }}>
            Join Forever Young
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
            Create your account and start booking tours today
          </p>
        </div>
      </div>

      <div style={{ padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 300px)' }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '40px',
          border: '2px solid rgba(14, 165, 233, 0.15)',
          boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
          maxWidth: '500px',
          width: '100%'
        }}>
          {success && (
            <div style={{
              background: '#d1fae5',
              border: '2px solid #6ee7b7',
              color: '#065f46',
              padding: '16px',
              borderRadius: '10px',
              marginBottom: '20px',
              textAlign: 'center',
              fontSize: '0.95rem',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600
            }}>
              ✅ Account created successfully! Redirecting to login...
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {error && (
              <div style={{
                background: '#fee2e2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontFamily: 'Inter, sans-serif'
              }}>
                {error}
              </div>
            )}

            {/* FIRST NAME */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#0c1f32',
                marginBottom: '8px',
                fontFamily: 'Inter, sans-serif'
              }}>
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e0f2fe',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e0f2fe'}
              />
            </div>

            {/* LAST NAME */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#0c1f32',
                marginBottom: '8px',
                fontFamily: 'Inter, sans-serif'
              }}>
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e0f2fe',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e0f2fe'}
              />
            </div>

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
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e0f2fe',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box',
                  transition: 'all 0.3s ease'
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
                Password *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    paddingRight: '44px',
                    border: '2px solid #e0f2fe',
                    borderRadius: '10px',
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                  onBlur={(e) => e.target.style.borderColor = '#e0f2fe'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#0369a1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#587089', marginTop: '4px', fontFamily: 'Inter, sans-serif' }}>
                At least 8 characters
              </p>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#0c1f32',
                marginBottom: '8px',
                fontFamily: 'Inter, sans-serif'
              }}>
                Confirm Password *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    paddingRight: '44px',
                    border: '2px solid #e0f2fe',
                    borderRadius: '10px',
                    fontSize: '0.95rem',
                    fontFamily: 'Inter, sans-serif',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                  onBlur={(e) => e.target.style.borderColor = '#e0f2fe'}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#0369a1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px 16px',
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
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{
            fontSize: '0.9rem',
            color: '#587089',
            marginTop: '20px',
            textAlign: 'center',
            fontFamily: 'Inter, sans-serif'
          }}>
            Already have an account? <Link to="/login" style={{ color: '#0369a1', fontWeight: 700, textDecoration: 'none' }}>Login here</Link>
          </p>

          <div style={{
            marginTop: '24px',
            paddingTop: '24px',
            borderTop: '1px solid #e0f2fe',
            fontSize: '0.85rem',
            color: '#587089',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.6
          }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 600 }}>Benefits of joining:</p>
            <ul style={{ margin: '0', paddingLeft: '20px' }}>
              <li>Book tours and manage reservations</li>
              <li>Access exclusive member deals</li>
              <li>Earn referral rewards</li>
              <li>Get travel planning assistance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register