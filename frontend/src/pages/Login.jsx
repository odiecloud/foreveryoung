import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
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
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <h1 className="text-5xl font-black text-white mb-3 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>Login</h1>
          <p className="text-sky-100 text-center font-medium">Access your member or advisor portal</p>
        </div>
      </div>
      <div className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl p-8" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
              <h2 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Member Login</h2>
              <p className="text-gray-600 mb-6 font-medium">Access referrals, QR code, testimonials, bookings, and member deals.</p>
              <form className="space-y-4">
                <input type="email" placeholder="Email" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }} />
                <input type="password" placeholder="Password" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }} />
                <button type="submit" className="w-full py-3 px-6 rounded-full text-white font-bold transition-all hover:shadow-lg" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>Login</button>
              </form>
              <p className="text-sm text-gray-600 mt-4">Don't have an account? <Link to="/register" className="text-sky-600 font-bold">Register here</Link></p>
            </div>
            <div className="rounded-3xl p-8" style={{ background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
              <h2 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Advisor Login</h2>
              <p className="text-gray-600 mb-6 font-medium">Access training, asset library, and lead registration tools.</p>
              <Link to="/become-an-advisor" className="block w-full py-3 px-6 rounded-full text-white font-bold text-center transition-all hover:shadow-lg mb-4" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>Apply as an Advisor</Link>
              <p className="text-sm text-gray-600">Already an advisor? <a href="#" className="text-sky-600 font-bold">Login to your portal</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
