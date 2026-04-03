import React, { useState, useEffect } from 'react'
import { HiMenu, HiX, HiGlobeAlt, HiMail } from 'react-icons/hi'
import { Link } from 'react-router-dom'

const Navbar = ({ topbarVisible }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-300"
        style={{
          paddingTop: topbarVisible ? '32px' : '0px',
          background: isScrolled 
            ? 'rgba(255, 255, 255, 0.95)'
            : 'rgba(255, 255, 255, 0)',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(10px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(14, 165, 233, 0.15)' : 'none',
          boxShadow: isScrolled ? '0 2px 10px rgba(14, 165, 233, 0.1)' : 'none'
        }}
      >
        <div className="max-w-7xl mx-auto px-0 md:px-1">
          <div className="h-20 flex items-center justify-between gap-4">
            {/* LOGO & BRAND */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <img
                src="/images/FYT_Logo.png"
                alt="Forever Young Tours"
                style={{ width: '56px', height: '56px' }}
              />
              <div>
                <div className="leading-tight" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '16px', fontWeight: 900, color: isScrolled ? '#000000' : '#ffffff' }}>Forever Young Tours</div>
                <div className="mt-0.5" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '11px', fontWeight: 600, color: isScrolled ? '#666666' : '#e0f2fe' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden md:flex gap-1.5 flex-1 items-center justify-center">
              <Link to="/solutions" className="transition-all px-[11px] py-2" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14.5px', fontWeight: 600, color: isScrolled ? '#000000' : '#ffffff', borderRadius: '10px' }} onMouseEnter={(e) => { e.target.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.target.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.target.style.color = isScrolled ? '#000000' : '#ffffff'; e.target.style.background = 'transparent' }}>Solutions</Link>
              <Link to="/tours" className="transition-all px-[11px] py-2" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14.5px', fontWeight: 600, color: isScrolled ? '#000000' : '#ffffff', borderRadius: '10px' }} onMouseEnter={(e) => { e.target.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.target.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.target.style.color = isScrolled ? '#000000' : '#ffffff'; e.target.style.background = 'transparent' }}>Tours</Link>
              <Link to="/travel" className="transition-all px-[11px] py-2" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14.5px', fontWeight: 600, color: isScrolled ? '#000000' : '#ffffff', borderRadius: '10px' }} onMouseEnter={(e) => { e.target.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.target.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.target.style.color = isScrolled ? '#000000' : '#ffffff'; e.target.style.background = 'transparent' }}>Travel</Link>
              <Link to="/calendar" className="transition-all px-[11px] py-2" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14.5px', fontWeight: 600, color: isScrolled ? '#000000' : '#ffffff', borderRadius: '10px' }} onMouseEnter={(e) => { e.target.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.target.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.target.style.color = isScrolled ? '#000000' : '#ffffff'; e.target.style.background = 'transparent' }}>Calendar</Link>
              <a href="https://shop.iforeveryoungtours.com/" target="_blank" rel="noopener noreferrer" className="transition-all px-[11px] py-2" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14.5px', fontWeight: 600, color: isScrolled ? '#000000' : '#ffffff', borderRadius: '10px' }} onMouseEnter={(e) => { e.target.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.target.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.target.style.color = isScrolled ? '#000000' : '#ffffff'; e.target.style.background = 'transparent' }}>Shop</a>
              <Link to="/blog" className="transition-all px-[11px] py-2" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14.5px', fontWeight: 600, color: isScrolled ? '#000000' : '#ffffff', borderRadius: '10px' }} onMouseEnter={(e) => { e.target.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.target.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.target.style.color = isScrolled ? '#000000' : '#ffffff'; e.target.style.background = 'transparent' }}>Blog</Link>
            </nav>

            {/* DESKTOP ACTIONS */}
            <div className="hidden md:flex items-center flex-shrink-0" style={{ gap: '16px' }}>
              <Link to="/membership" className="transition-all font-bold flex items-center whitespace-nowrap flex-shrink-0" style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontSize: '14px', fontWeight: 600, height: '44px', paddingLeft: '24px', paddingRight: '24px', borderRadius: '9999px', backgroundImage: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)', color: '#ffffff', boxShadow: '0px 4px 20px rgba(14, 165, 233, 0.25)' }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0px 6px 25px rgba(14, 165, 233, 0.35)'; e.currentTarget.style.transform = 'translateY(-2px)' }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0px 4px 20px rgba(14, 165, 233, 0.25)'; e.currentTarget.style.transform = 'translateY(0)' }}>Become a Member</Link>
              <a href="https://iforeveryoungtours.com" target="_blank" rel="noopener noreferrer" className="transition-colors flex items-center justify-center" style={{ width: '36px', height: '36px', borderRadius: '10px', color: isScrolled ? '#000000' : '#ffffff' }} title="Visit Website" onMouseEnter={(e) => { e.currentTarget.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.currentTarget.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.currentTarget.style.color = isScrolled ? '#000000' : '#ffffff'; e.currentTarget.style.background = 'transparent' }}>
                <HiGlobeAlt style={{ width: '20px', height: '20px' }} />
              </a>
              <a href="mailto:info@iforeveryoungtours.com" className="transition-colors flex items-center justify-center" style={{ width: '36px', height: '36px', borderRadius: '10px', color: isScrolled ? '#000000' : '#ffffff' }} title="Email Us" onMouseEnter={(e) => { e.currentTarget.style.color = isScrolled ? '#0284c7' : '#e0f2fe'; e.currentTarget.style.background = isScrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255, 255, 255, 0.1)' }} onMouseLeave={(e) => { e.currentTarget.style.color = isScrolled ? '#000000' : '#ffffff'; e.currentTarget.style.background = 'transparent' }}>
                <HiMail style={{ width: '20px', height: '20px' }} />
              </a>
            </div>

            {/* HAMBURGER MENU */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 flex flex-col justify-center items-center w-10 h-10 bg-none border-none cursor-pointer z-[1201]"
            >
              {!mobileMenuOpen ? (
                <HiMenu style={{ width: '1.5rem', height: '1.5rem', color: '#0ea5e9' }} />
              ) : (
                <HiX style={{ width: '1.5rem', height: '1.5rem', color: '#0369a1' }} />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION - slides down from below the header, never overlaps it */}
        {mobileMenuOpen && (
          <div
            className="md:hidden"
            style={{
              position: 'fixed',
              top: topbarVisible ? 'calc(42px + 80px)' : '80px',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(3, 105, 161, 0.98)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              zIndex: 999,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              padding: '1.5rem 1.25rem'
            }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1.5rem' }}>
              {[
                { to: '/solutions', label: 'Solutions', isLink: true },
                { to: '/tours', label: 'Tours', isLink: true },
                { to: '/travel', label: 'Travel', isLink: true },
                { to: '/calendar', label: 'Calendar', isLink: true },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: 'white',
                    padding: '0.75rem 0.75rem',
                    borderRadius: '0.75rem',
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'background 0.15s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {label}
                </Link>
              ))}
              <a
                href="https://shop.iforeveryoungtours.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: 'white',
                  padding: '0.75rem 0.75rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  display: 'block',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                Shop
              </a>
            </nav>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link
                to="/membership"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  padding: '0.875rem 1.5rem',
                  borderRadius: '9999px',
                  background: 'white',
                  color: '#0369a1',
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'block'
                }}
              >
                Become a Member
              </Link>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', paddingTop: '0.5rem' }}>
                <a
                  href="https://iforeveryoungtours.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.8)', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}
                >
                  <HiGlobeAlt style={{ width: '1.2rem', height: '1.2rem' }} />
                  Website
                </a>
                <a
                  href="mailto:info@iforeveryoungtours.com"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.8)', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}
                >
                  <HiMail style={{ width: '1.2rem', height: '1.2rem' }} />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Navbar

