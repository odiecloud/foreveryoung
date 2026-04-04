import React, { useState, useEffect } from 'react'
import { HiMenu, HiX, HiGlobeAlt, HiMail } from 'react-icons/hi'
import { Link } from 'react-router-dom'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Navbar = ({ topbarVisible }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  const navLinks = [
    { to: '/solutions', label: 'Solutions', isRouter: true },
    { to: '/tours', label: 'Tours', isRouter: true },
    { to: '/travel', label: 'Travel', isRouter: true },
    { to: '/calendar', label: 'Calendar', isRouter: true },
    { to: 'https://shop.iforeveryoungtours.com/', label: 'Shop', isRouter: false, external: true },
    { to: '/blog', label: 'Blog', isRouter: true },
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

        /* ── DESKTOP layout (>1024px) ── */
        .fyt-desktop-row {
          display: flex;
          align-items: center;
          height: 64px;
          gap: 12px;
        }
        .fyt-mobile-row { display: none; }

        /* ── MOBILE/TABLET layout (≤1024px) ── */
        @media (max-width: 1024px) {
          .fyt-desktop-row { display: none !important; }
          .fyt-mobile-row {
            display: flex !important;
            align-items: center;
            height: 64px;
            position: relative;
          }
        }

        /* Drawer — slides from LEFT */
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
      `}</style>

      {/* OVERLAY */}
      <div
        className={`fyt-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* DRAWER */}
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
          {navLinks.map(link => (
            link.isRouter ? (
              <Link key={link.to} to={link.to} onClick={() => setMobileMenuOpen(false)}
                style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', textDecoration: 'none', marginBottom: '4px', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >{link.label}</Link>
            ) : (
              <a key={link.to} href={link.to} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener noreferrer' : undefined} onClick={() => setMobileMenuOpen(false)}
                style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', textDecoration: 'none', marginBottom: '4px', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >{link.label}</a>
            )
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

      {/* HEADER */}
      <header className={`fyt-header ${isScrolled ? 'scrolled' : 'top'}`} style={{ paddingTop: topbarVisible ? '32px' : '0px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>

          {/* ── DESKTOP ROW (>1024px): Logo | Nav | Actions ── */}
          <div className="fyt-desktop-row">
            {/* Logo — left */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '48px', height: '48px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '15px', fontWeight: 900, color: textColor, lineHeight: 1.2, transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '10.5px', fontWeight: 500, color: isScrolled ? '#6b7280' : '#bae6fd', transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            {/* Nav — center */}
            <nav style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
              {navLinks.map(link => (
                link.isRouter ? (
                  <Link key={link.to} to={link.to}
                    style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap' }}
                    onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                    onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                  >{link.label}</Link>
                ) : (
                  <a key={link.to} href={link.to} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener noreferrer' : undefined}
                    style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap' }}
                    onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                    onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                  >{link.label}</a>
                )
              ))}
            </nav>

            {/* Actions — right */}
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

          {/* ── MOBILE ROW (≤1024px): Hamburger | Logo (centered) | Spacer ── */}
          <div className="fyt-mobile-row">
            {/* Left: hamburger */}
            <button onClick={() => setMobileMenuOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', flexShrink: 0 }}
              aria-label="Open menu"
            >
              <HiMenu style={{ width: '26px', height: '26px', color: '#111827' }} />
            </button>

            {/* Center: logo absolutely centered */}
            <Link to="/"
              style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '38px', height: '38px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 900, color: textColor, lineHeight: 1.2, whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '9.5px', fontWeight: 500, color: isScrolled ? '#6b7280' : '#bae6fd', whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            {/* Right: spacer to balance hamburger */}
            <div style={{ width: '38px', flexShrink: 0, marginLeft: 'auto' }} />
          </div>

        </div>
      </header>
    </>
  )
}

export default Navbar
