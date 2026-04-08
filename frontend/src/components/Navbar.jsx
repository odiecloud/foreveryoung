import React, { useState, useEffect } from 'react'
import { HiMenu, HiX, HiGlobeAlt, HiMail, HiChevronDown } from 'react-icons/hi'
import { Link } from 'react-router-dom'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Navbar = ({ topbarVisible }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  // Countries for Tours dropdown
  const countries = [
    { name: 'Rwanda', available: true },
    { name: 'Kenya', available: true },
    { name: 'Ghana', available: true },
    { name: 'Morocco', available: true },
    { name: 'Tanzania', available: true },
    { name: 'Caribbean', available: true },
    { name: 'Europe', available: true },
    { name: 'Asia', available: true },
    { name: 'Middle East', available: true },
    { name: 'Americas', available: false },
  ]

  const navItems = [
    { label: 'Solutions', to: '/solutions', hasDropdown: true },
    { label: 'Tours', to: '/tours', hasDropdown: true },
    { label: 'Travel', to: '/travel', hasDropdown: false },
    { label: 'Shop', to: 'https://shop.iforeveryoungtours.com/', external: true, hasDropdown: false },
    { label: 'Resources', to: '/resources', hasDropdown: true },
    { label: 'Blog', to: '/blog', hasDropdown: false },
    { label: 'Calendar', to: '/calendar', hasDropdown: false },
    { label: 'About', to: '/about', hasDropdown: true },
    { label: 'Press', to: '/press', hasDropdown: false },
  ]

  const textColor = isScrolled ? '#111827' : '#ffffff'
  const hoverBg = isScrolled ? 'rgba(14,165,233,0.09)' : 'rgba(255,255,255,0.12)'
  const hoverColor = isScrolled ? '#0284c7' : '#bae6fd'

  return (
    <>
      <style>{`
        .fyt-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          transition: background 0.35s ease, backdrop-filter 0.35s ease,
                      box-shadow 0.35s ease, padding-top 0.35s ease;
        }
        .fyt-header.scrolled {
          background: rgba(255,255,255,0.82) !important;
          backdrop-filter: blur(18px) !important;
          -webkit-backdrop-filter: blur(18px) !important;
          box-shadow: 0 2px 24px rgba(14,165,233,0.10) !important;
          border-bottom: 1px solid rgba(14,165,233,0.12) !important;
        }
        .fyt-header.top {
          background: transparent !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          box-shadow: none !important;
          border-bottom: none !important;
        }

        .fyt-desktop-row {
          display: flex;
          align-items: center;
          height: 64px;
          gap: 12px;
        }
        .fyt-mobile-row { display: none; }

        @media (max-width: 1024px) {
          .fyt-desktop-row { display: none !important; }
          .fyt-mobile-row {
            display: flex !important;
            align-items: center;
            height: 64px;
            position: relative;
          }
        }

        .fyt-drawer {
          position: fixed;
          top: 0; left: 0; bottom: 0;
          width: min(320px, 85vw);
          z-index: 1300;
          display: flex;
          flex-direction: column;
          background: rgba(224,242,254,0.82);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border-right: 1px solid rgba(14,165,233,0.18);
          box-shadow: 4px 0 40px rgba(14,165,233,0.18);
          transform: translateX(-100%);
          transition: transform 0.32s cubic-bezier(0.4,0,0.2,1);
          overflow-y: auto;
        }
        .fyt-drawer.open { transform: translateX(0); }

        .fyt-overlay {
          position: fixed; inset: 0;
          z-index: 1299;
          background: rgba(12,31,50,0.45);
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .fyt-overlay.open { opacity: 1; pointer-events: all; }

        .fyt-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          min-width: 200px;
          z-index: 1100;
          margin-top: 8px;
        }

        .fyt-dropdown-item {
          padding: 12px 16px;
          font-family: ${FONT};
          font-weight: 500;
          font-size: 14px;
          color: #0c1f32;
          cursor: pointer;
          transition: background 0.15s;
        }

        .fyt-dropdown-item:hover {
          background: rgba(14, 165, 233, 0.1);
        }

        .fyt-dropdown-item.disabled {
          color: #ccc;
          cursor: not-allowed;
        }

        .fyt-dropdown-item.disabled:hover {
          background: transparent;
        }
      `}</style>

      <div className={`fyt-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)} />

      <div className={`fyt-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 20px 16px', borderBottom: '1px solid rgba(14,165,233,0.15)' }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img src="/images/FYT_Logo.png" alt="FYT" style={{ width: '40px', height: '40px' }} />
            <div>
              <div style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 900, color: '#0c1f32', lineHeight: 1.2 }}>Forever Young Tours</div>
              <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 500, color: '#587089' }}>Live Bold. Stay Forever Young.</div>
            </div>
          </Link>
          <button onClick={() => setMobileMenuOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#0c1f32', display: 'flex' }}>
            <HiX style={{ width: '22px', height: '22px' }} />
          </button>
        </div>

        <nav style={{ padding: '16px 12px', flex: 1 }}>
          {navItems.map(item => (
            <div key={item.label}>
              {item.external ? (
                <a href={item.to} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}
                  style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', textDecoration: 'none', marginBottom: '4px', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >{item.label}</a>
              ) : (
                <>
                  <button onClick={() => setMobileOpenDropdown(mobileOpenDropdown === item.label ? null : item.label)}
                    style={{ display: 'block', width: '100%', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', textDecoration: 'none', marginBottom: '4px', transition: 'background 0.15s', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    {item.label}
                    {item.hasDropdown && <HiChevronDown size={16} style={{ transform: mobileOpenDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />}
                  </button>
                  {item.hasDropdown && mobileOpenDropdown === item.label && (
                    <div style={{ marginLeft: '14px', marginBottom: '4px' }}>
                      {item.label === 'Tours' ? (
                        countries.map(country => (
                          <Link key={country.name} to={`/tours?country=${encodeURIComponent(country.name)}`} onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null); }}
                            style={{ display: 'block', padding: '10px 12px', borderRadius: '8px', fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: country.available ? '#0c1f32' : '#ccc', textDecoration: 'none', marginBottom: '2px', opacity: country.available ? 1 : 0.6, cursor: country.available ? 'pointer' : 'default', pointerEvents: country.available ? 'auto' : 'none' }}
                            onMouseEnter={e => country.available && (e.currentTarget.style.background = 'rgba(14,165,233,0.12)')}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >{country.name}</Link>
                        ))
                      ) : item.label === 'About' ? (
                        <>
                          <Link to="/contact" onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null); }}
                            style={{ display: 'block', padding: '10px 12px', borderRadius: '8px', fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#0c1f32', textDecoration: 'none', marginBottom: '2px' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >Contact Us</Link>
                          <Link to="/about#team" onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null); }}
                            style={{ display: 'block', padding: '10px 12px', borderRadius: '8px', fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#0c1f32', textDecoration: 'none', marginBottom: '2px' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >Team</Link>
                          <Link to="/about#story" onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null); }}
                            style={{ display: 'block', padding: '10px 12px', borderRadius: '8px', fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#0c1f32', textDecoration: 'none', marginBottom: '2px' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >Story</Link>
                        </>
                      ) : (
                        <Link to={item.to} onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null); }}
                          style={{ display: 'block', padding: '10px 12px', borderRadius: '8px', fontFamily: FONT, fontSize: '0.95rem', fontWeight: 500, color: '#0c1f32', textDecoration: 'none', marginBottom: '2px' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >View All</Link>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>

        <div style={{ padding: '16px 12px 24px', borderTop: '1px solid rgba(14,165,233,0.15)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link to="/membership" onClick={() => setMobileMenuOpen(false)}
            style={{ display: 'block', padding: '13px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontFamily: FONT, fontSize: '0.9rem', fontWeight: 700, textAlign: 'center', textDecoration: 'none' }}
          >Become a Member</Link>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <a href="https://iforeveryoungtours.com" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, textDecoration: 'none' }}>
              <HiGlobeAlt style={{ width: '18px', height: '18px' }} /> Website
            </a>
            <a href="mailto:info@iforeveryoungtours.com" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontFamily: FONT, fontSize: '0.85rem', fontWeight: 500, textDecoration: 'none' }}>
              <HiMail style={{ width: '18px', height: '18px' }} /> Email
            </a>
          </div>
        </div>
      </div>

      <header className={`fyt-header ${isScrolled ? 'scrolled' : 'top'}`} style={{ paddingTop: topbarVisible ? '32px' : '0px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
          <div className="fyt-desktop-row">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '48px', height: '48px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '15px', fontWeight: 900, color: textColor, lineHeight: 1.2, transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '10.5px', fontWeight: 500, color: isScrolled ? '#6b7280' : '#bae6fd', transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            <nav style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px', position: 'relative' }}>
              {navItems.map(item => (
                <div key={item.label} style={{ position: 'relative' }}>
                  {item.external ? (
                    <a href={item.to} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap' }}
                      onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                      onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                    >{item.label}</a>
                  ) : (
                    <>
                      <Link to={item.to}
                        onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                        style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}
                        onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                        onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                      >
                        {item.label}
                        {item.hasDropdown && <HiChevronDown size={16} />}
                      </Link>
                      {item.hasDropdown && openDropdown === item.label && (
                        <div className="fyt-dropdown" onMouseLeave={() => setOpenDropdown(null)}>
                          {item.label === 'Tours' ? (
                            countries.map(country => (
                              <Link key={country.name} to={`/tours?country=${encodeURIComponent(country.name)}`}
                                style={{ display: 'block', padding: '12px 16px', fontFamily: FONT, fontWeight: 500, fontSize: '14px', color: country.available ? '#0c1f32' : '#ccc', textDecoration: 'none', opacity: country.available ? 1 : 0.6, cursor: country.available ? 'pointer' : 'default', borderRadius: '0', pointerEvents: country.available ? 'auto' : 'none', transition: 'background 0.15s' }}
                                onMouseEnter={e => country.available && (e.currentTarget.style.background = 'rgba(14, 165, 233, 0.1)')}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >{country.name}</Link>
                            ))
                          ) : item.label === 'About' ? (
                            <>
                              <Link to="/contact" style={{ display: 'block', padding: '12px 16px', fontFamily: FONT, fontWeight: 500, fontSize: '14px', color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14, 165, 233, 0.1)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >Contact Us</Link>
                              <Link to="/about#team" style={{ display: 'block', padding: '12px 16px', fontFamily: FONT, fontWeight: 500, fontSize: '14px', color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14, 165, 233, 0.1)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >Team</Link>
                              <Link to="/about#story" style={{ display: 'block', padding: '12px 16px', fontFamily: FONT, fontWeight: 500, fontSize: '14px', color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14, 165, 233, 0.1)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                              >Story</Link>
                            </>
                          ) : (
                            <Link to={item.to} style={{ display: 'block', padding: '12px 16px', fontFamily: FONT, fontWeight: 500, fontSize: '14px', color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                              onMouseEnter={e => e.currentTarget.style.background = 'rgba(14, 165, 233, 0.1)'}
                              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >View All</Link>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
              <Link to="/membership"
                style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, padding: '9px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', textDecoration: 'none', whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(14,165,233,0.25)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(14,165,233,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.25)' }}
              >Become a Member</Link>
              <a href="https://iforeveryoungtours.com" target="_blank" rel="noopener noreferrer" title="Website"
                style={{ width: '34px', height: '34px', borderRadius: '8px', color: textColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
              ><HiGlobeAlt style={{ width: '20px', height: '20px' }} /></a>
              <a href="mailto:info@iforeveryoungtours.com" title="Email"
                style={{ width: '34px', height: '34px', borderRadius: '8px', color: textColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
              ><HiMail style={{ width: '20px', height: '20px' }} /></a>
            </div>
          </div>

          <div className="fyt-mobile-row">
            <button onClick={() => setMobileMenuOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', flexShrink: 0 }}
              aria-label="Open menu"
            >
              <HiMenu style={{ width: '26px', height: '26px', color: '#111827' }} />
            </button>

            <Link to="/"
              style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '38px', height: '38px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 900, color: textColor, lineHeight: 1.2, whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '9.5px', fontWeight: 500, color: isScrolled ? '#6b7280' : '#bae6fd', whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            <div style={{ width: '38px', flexShrink: 0, marginLeft: 'auto' }} />
          </div>

        </div>
      </header>
    </>
  )
}

export default Navbar
