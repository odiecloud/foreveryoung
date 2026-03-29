import React, { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { Link } from 'react-router-dom'

const Navbar = ({ topbarVisible }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header
        className={`fixed ${topbarVisible ? 'top-[32px]' : 'top-0'} left-0 right-0 z-[1000] transition-all duration-300`}
        style={{
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(125,211,252,0.2)',
          boxShadow: '0 2px 20px rgba(14,165,233,0.1)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="h-20 flex items-center justify-between gap-4">
            {/* LOGO & BRAND */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <img
                src="/images/FYT_Logo.png"
                alt="Forever Young Tours"
                className="w-16 h-auto"
              />
              <div>
                <div className="text-sm md:text-base font-black text-gray-900 leading-tight" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontWeight: 900 }}>Forever Young Tours</div>
                <div className="text-[11px] md:text-xs font-medium text-gray-600 mt-0.5" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontWeight: 500 }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden md:flex gap-2 flex-1 items-center justify-center">
              <Link to="/solutions" className="transition-colors px-3 py-2 rounded-lg" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: 'clamp(13px, 1vw, 15px)', fontWeight: 600, color: '#374151' }} onMouseEnter={(e) => { e.target.style.color = '#0369a1'; e.target.style.background = 'rgba(14,165,233,0.12)' }} onMouseLeave={(e) => { e.target.style.color = '#374151'; e.target.style.background = 'transparent' }}>Solutions</Link>
              <Link to="/tours" className="transition-colors px-3 py-2 rounded-lg" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: 'clamp(13px, 1vw, 15px)', fontWeight: 600, color: '#374151' }} onMouseEnter={(e) => { e.target.style.color = '#0369a1'; e.target.style.background = 'rgba(14,165,233,0.12)' }} onMouseLeave={(e) => { e.target.style.color = '#374151'; e.target.style.background = 'transparent' }}>Tours</Link>
              <Link to="/travel" className="transition-colors px-3 py-2 rounded-lg" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: 'clamp(13px, 1vw, 15px)', fontWeight: 600, color: '#374151' }} onMouseEnter={(e) => { e.target.style.color = '#0369a1'; e.target.style.background = 'rgba(14,165,233,0.12)' }} onMouseLeave={(e) => { e.target.style.color = '#374151'; e.target.style.background = 'transparent' }}>Travel</Link>
              <Link to="/calendar" className="transition-colors px-3 py-2 rounded-lg" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: 'clamp(13px, 1vw, 15px)', fontWeight: 600, color: '#374151' }} onMouseEnter={(e) => { e.target.style.color = '#0369a1'; e.target.style.background = 'rgba(14,165,233,0.12)' }} onMouseLeave={(e) => { e.target.style.color = '#374151'; e.target.style.background = 'transparent' }}>Calendar</Link>
              <a href="https://shop.iforeveryoungtours.com/" target="_blank" rel="noopener noreferrer" className="transition-colors px-3 py-2 rounded-lg" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: 'clamp(13px, 1vw, 15px)', fontWeight: 600, color: '#374151' }} onMouseEnter={(e) => { e.target.style.color = '#0369a1'; e.target.style.background = 'rgba(14,165,233,0.12)' }} onMouseLeave={(e) => { e.target.style.color = '#374151'; e.target.style.background = 'transparent' }}>Shop</a>
              <Link to="/membership" className="transition-colors px-3 py-2 rounded-lg" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: 'clamp(13px, 1vw, 15px)', fontWeight: 600, color: '#374151' }} onMouseEnter={(e) => { e.target.style.color = '#0369a1'; e.target.style.background = 'rgba(14,165,233,0.12)' }} onMouseLeave={(e) => { e.target.style.color = '#374151'; e.target.style.background = 'transparent' }}>Membership</Link>
            </nav>

            {/* DESKTOP ACTIONS */}
            <div className="hidden md:flex items-center gap-3 flex-shrink-0">
              <Link to="/membership" className="px-6 py-2.5 rounded-full border-2 border-sky-500 text-sky-600 transition-all font-bold" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14px', fontWeight: 700 }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(14,165,233,0.15)'; e.currentTarget.style.borderColor = '#0369a1' }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#0ea5e9' }}>Become a Member</Link>
              <Link to="/login" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:shadow-lg transition-all" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14px', fontWeight: 700 }}>Login</Link>
            </div>

            {/* HAMBURGER MENU */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 flex flex-col justify-center items-center w-10 h-10 bg-none border-none cursor-pointer z-[1201]"
            >
              {!mobileMenuOpen ? (
                <HiMenu className="w-6 h-6 text-sky-500" />
              ) : (
                <HiX className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenuOpen && (
          <div
            className="md:hidden fixed top-20 left-0 w-full max-h-[calc(100vh-80px)] bg-sky-500 bg-opacity-98 z-[1200] p-6 flex flex-col gap-6 overflow-y-auto"
            style={{ backdropFilter: 'blur(10px)' }}
          >
            <nav className="flex flex-col gap-4">
              <Link to="/solutions" className="text-white py-2 transition-colors hover:text-yellow-300" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '15px', fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Solutions</Link>
              <Link to="/tours" className="text-white py-2 transition-colors hover:text-yellow-300" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '15px', fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Tours</Link>
              <Link to="/travel" className="text-white py-2 transition-colors hover:text-yellow-300" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '15px', fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Travel</Link>
              <Link to="/calendar" className="text-white py-2 transition-colors hover:text-yellow-300" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '15px', fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Calendar</Link>
              <a href="https://shop.iforeveryoungtours.com/" target="_blank" rel="noopener noreferrer" className="text-white py-2 transition-colors hover:text-yellow-300" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '15px', fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Shop</a>
              <Link to="/membership" className="text-white py-2 transition-colors hover:text-yellow-300" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '15px', fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Membership</Link>
            </nav>
            <div className="flex flex-col gap-3 border-t border-white border-opacity-20 pt-6 mt-6">
              <Link to="/membership" className="py-3 px-6 rounded-full border-2 border-white text-white font-semibold text-center w-full" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14px', fontWeight: 700 }}>Become a Member</Link>
              <Link to="/login" className="py-3 px-6 rounded-full bg-sky-700 text-white font-semibold text-center w-full" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14px', fontWeight: 700 }}>Login</Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Navbar

