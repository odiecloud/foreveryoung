import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className="section">
      <div className="container max-w-2xl">
        <h1 className="text-4xl font-black mb-12 text-center">Login</h1>
        
        <div className="grid_2 gap-8">
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Member Login</h2>
            <p className="text-gray-600 mb-6">Access referrals, QR code, testimonials, bookings, and member deals.</p>
            <form className="space-y-4">
              <input type="email" placeholder="Email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" />
              <input type="password" placeholder="Password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500" />
              <button type="submit" className="btn btn-primary w-full">Login</button>
            </form>
            <p className="text-sm text-gray-600 mt-4">Don't have an account? <Link to="/register" className="text-sky-600 font-bold">Register here</Link></p>
          </div>

          <div className="card bg-gradient-to-br from-sky-50 to-blue-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Advisor Login</h2>
            <p className="text-gray-600 mb-6">Access training, asset library, and lead registration tools.</p>
            <Link to="/become-an-advisor" className="btn btn-primary w-full block text-center">Apply as an Advisor</Link>
            <p className="text-sm text-gray-600 mt-6">Already an advisor? <a href="#" className="text-sky-600 font-bold">Login to your portal</a></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
