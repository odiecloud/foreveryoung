import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../utils/api'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    role: 'client'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      const response = await registerUser({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        role: formData.role
      })
      
      // Redirect to login after successful registration
      navigate('/login?registered=true')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div style={{
        paddingTop: 'calc(7rem + 48px)',
        paddingBottom: '60px',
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
          <h1 className="text-5xl font-black text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Create Your Account</h1>
          <p className="text-sky-100 font-medium">Join the Forever Young Tours community</p>
        </div>
      </div>
      <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <div className="rounded-3xl p-8" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Confirm Password</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Account Type</label>
                <select name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium">
                  <option value="client">Traveler</option>
                  <option value="advisor">Advisor</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-6 text-center">
              Already have an account? <a href="/login" className="text-sky-600 font-bold">Login here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
