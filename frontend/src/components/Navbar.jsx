import React, { useState, useEffect } from 'react'
import { HiMenu, HiX, HiGlobeAlt, HiMail, HiChevronDown } from 'react-icons/hi'
import {
  Briefcase,
  Building2,
  Coins,
  Factory,
  Users,
  Globe,
  Map,
  Tag,
  Layers,
  Users2,
  Sparkles,
  Plane,
  BookOpen,
  Shield,
  Heart,
  Backpack,
  HelpCircle,
  Settings,
  Info,
  Target,
  CheckCircle,
  Scale,
  UserPlus,
  Mail,
  Package,
  Network,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Navbar = ({ topbarVisible }) => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null)

  // Pages with light/white backgrounds need an opaque navbar so text is visible
  const DARK_HERO_PAGES = ['/', '/tours', '/solutions', '/travel', '/calendar', '/membership', '/blog']
  const forceOpaque = !DARK_HERO_PAGES.includes(location.pathname)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when viewport resizes above 1024px
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMobileMenuOpen(false)
        setMobileOpenDropdown(null)
      }
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  // Navigation structure with dropdowns
  const navItems = [
    {
      label: 'Solutions',
      to: '/solutions',
      hasDropdown: true,
      dropdownItems: [
        { label: 'Trade & Commerce', to: '/solutions/trade', icon: <Briefcase size={16} /> },
        { label: 'Business Opportunities', to: '/solutions/business-opportunities', icon: <Building2 size={16} /> },
        { label: 'Investment', to: '/solutions/investment', icon: <Coins size={16} /> },
        { label: 'Manufacturing', to: '/solutions/manufacturing', icon: <Factory size={16} /> },
        { label: 'Career Opportunities', to: '/solutions/careers', icon: <Users size={16} /> },
        { label: 'Partnerships', to: '/solutions/partnerships', icon: <Network size={16} /> },
      ]
    },
    {
      label: 'Tours & Travel',
      to: '/tours',
      hasDropdown: true,
      dropdownItems: [
        { label: 'All Tours', to: '/tours', icon: <Globe size={16} /> },
        { label: 'Signature Circuits', to: '/tours/signature-circuits', icon: <Map size={16} /> },
        { label: 'By Country', to: '/tours/by-country', icon: <Tag size={16} /> },
        { label: 'By Category', to: '/tours/by-category', icon: <Layers size={16} /> },
        { label: 'Group Travel', to: '/tours/group-travel', icon: <Users2 size={16} /> },
        { label: 'Custom Tours', to: '/tours/custom-tours', icon: <Sparkles size={16} /> },
        { label: 'Corporate & MICE', to: '/tours/corporate-mice', icon: <Package size={16} /> },
        { label: 'Travel Services', to: '/tours/travel-services', icon: <Plane size={16} /> },
      ]
    },
    { label: 'Shop', to: 'https://shop.iforeveryoungtours.com/', external: true, hasDropdown: false },
    {
      label: 'Resources',
      to: '/resources',
      hasDropdown: true,
      dropdownItems: [
        { label: 'Travel Guides', to: '/resources/travel-guides', icon: <BookOpen size={16} /> },
        { label: 'Visa & Entry Requirements', to: '/resources/visa-requirements', icon: <Shield size={16} /> },
        { label: 'Health & Safety', to: '/resources/health-safety', icon: <Heart size={16} /> },
        { label: 'Packing Lists', to: '/resources/packing-lists', icon: <Backpack size={16} /> },
        { label: 'FAQs', to: '/resources/faqs', icon: <HelpCircle size={16} /> },
        { label: 'Affiliate Toolkit', to: '/resources/affiliate-toolkit', icon: <Settings size={16} /> },
      ]
    },
    { label: 'Blog', to: '/blog', hasDropdown: false },
    { label: 'Calendar', to: '/calendar', hasDropdown: false },
    {
      label: 'About',
      to: '/about',
      hasDropdown: true,
      dropdownItems: [
        { label: 'Company Overview', to: '/about/company-overview', icon: <Info size={16} /> },
        { label: 'Vision & Mission', to: '/about/vision-mission', icon: <Target size={16} /> },
        { label: 'ODIECLOUD²π Ecosystem', to: '/about/odie-cloud', icon: <Network size={16} /> },
        { label: 'Leadership', to: '/about/leadership', icon: <CheckCircle size={16} /> },
        { label: 'Governance', to: '/about/governance', icon: <Scale size={16} /> },
        { label: 'Careers', to: '/about/careers', icon: <UserPlus size={16} /> },
        { label: 'Contact Us', to: '/contact', icon: <Mail size={16} /> },
      ]
    },
    { label: 'Press', to: '/press', hasDropdown: false },
  ]

  const textColor = (forceOpaque || isScrolled) ? '#111827' : '#ffffff'
  const hoverBg = (forceOpaque || isScrolled) ? 'rgba(14,165,233,0.09)' : 'rgba(255,255,255,0.12)'
  const hoverColor = (forceOpaque || isScrolled) ? '#0284c7' : '#bae6fd'

  return (
    <>
      <style>{`
        .fyt-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          transition: background 0.35s ease, backdrop-filter 0.35s ease,
                      box-shadow 0.35s ease, padding-top 0.35s ease;
          overflow: visible;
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
          .fyt-dropdown {
            position: fixed !important;
            top: auto;
            left: auto;
            right: 10px;
            width: calc(100% - 60px);
            max-width: 320px;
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
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255,255,255,0.98);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-radius: 12px;
          border: 1px solid rgba(14,165,233,0.15);
          box-shadow: 0 10px 32px rgba(14,165,233,0.15), 0 4px 12px rgba(0,0,0,0.08);
          min-width: 420px;
          z-index: 10000;
          margin-top: 4px;
          padding: 8px;
          animation: slideDown 0.2s ease-out;
        }

        .fyt-dropdown-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fyt-dropdown-item {
          padding: 11px 16px;
          font-family: ${FONT};
          font-weight: 500;
          font-size: 14px;
          color: #0c1f32;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
          display: block;
          width: 100%;
        }

        .fyt-dropdown-item:first-child {
          border-radius: 10px 10px 0 0;
        }

        .fyt-dropdown-item:last-child {
          border-radius: 0 0 10px 10px;
        }

        .fyt-dropdown-item:hover {
          background: rgba(14, 165, 233, 0.12);
          color: #0369a1;
        }

        .fyt-dropdown-item.disabled {
          color: #bfdbfe;
          cursor: not-allowed;
        }

        .fyt-dropdown-item.disabled:hover {
          background: transparent;
          color: #bfdbfe;
        }

        @media (max-width: 1024px) {
          .fyt-dropdown {
            min-width: 200px;
          }
          .fyt-dropdown-item {
            font-size: 13px;
            padding: 10px 14px;
          }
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
            <div key={item.label} style={{ marginBottom: '2px' }}>
              {item.external ? (
                <a href={item.to} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}
                  style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >{item.label}</a>
              ) : (
                <>
                  {/* Parent button */}
                  <button
                    onClick={() => setMobileOpenDropdown(mobileOpenDropdown === item.label ? null : item.label)}
                    style={{
                      width: '100%', padding: '12px 14px', borderRadius: '10px',
                      fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32',
                      background: mobileOpenDropdown === item.label ? 'rgba(14,165,233,0.12)' : 'transparent',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      transition: 'background 0.15s'
                    }}
                    onMouseEnter={e => { if (mobileOpenDropdown !== item.label) e.currentTarget.style.background = 'rgba(14,165,233,0.08)' }}
                    onMouseLeave={e => { if (mobileOpenDropdown !== item.label) e.currentTarget.style.background = 'transparent' }}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <HiChevronDown
                        size={16}
                        style={{
                          transform: mobileOpenDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.22s ease',
                          color: '#0369a1',
                          flexShrink: 0
                        }}
                      />
                    )}
                  </button>

                  {/* Inline sub-items — NOT a dropdown, just indented list */}
                  {item.hasDropdown && mobileOpenDropdown === item.label && (
                    <div style={{
                      marginLeft: '8px',
                      marginTop: '2px',
                      marginBottom: '4px',
                      borderLeft: '2px solid rgba(14,165,233,0.25)',
                      paddingLeft: '8px'
                    }}>
                      {item.dropdownItems?.map(subitem => (
                        <Link
                          key={subitem.to}
                          to={subitem.to}
                          onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null) }}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '10px 12px', borderRadius: '8px',
                            fontFamily: FONT, fontWeight: 500, fontSize: '0.9rem',
                            color: '#374151', textDecoration: 'none',
                            transition: 'background 0.15s, color 0.15s',
                            marginBottom: '1px'
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.1)'; e.currentTarget.style.color = '#0369a1' }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#374151' }}
                        >
                          {subitem.icon && (
                            <span style={{ display: 'flex', alignItems: 'center', color: '#0ea5e9', flexShrink: 0 }}>
                              {subitem.icon}
                            </span>
                          )}
                          {subitem.label}
                        </Link>
                      ))}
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

      <header className={`fyt-header ${forceOpaque || isScrolled ? 'scrolled' : 'top'}`} style={{ paddingTop: topbarVisible ? '32px' : '0px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
          <div className="fyt-desktop-row">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '48px', height: '48px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '15px', fontWeight: 900, color: textColor, lineHeight: 1.2, transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '10.5px', fontWeight: 500, color: (forceOpaque || isScrolled) ? '#6b7280' : '#bae6fd', transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            <nav style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px', position: 'relative' }}>
              {navItems.map(item => (
                <div 
                  key={item.label} 
                  style={{ position: 'relative' }}
                  onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
                >
                  {item.external ? (
                    <a href={item.to} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap' }}
                      onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                      onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                    >{item.label}</a>
                  ) : (
                    <>
                      <Link to={item.to}
                        style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}
                        onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                        onMouseLeave={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = 'transparent' }}
                      >
                        {item.label}
                        {item.hasDropdown && <HiChevronDown size={16} />}
                      </Link>
                      {item.hasDropdown && openDropdown === item.label && (
                        <div className="fyt-dropdown">
                          <div className="fyt-dropdown-grid">
                            {item.dropdownItems?.map(subitem => (
                              <Link key={subitem.to} to={subitem.to}
                                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '8px', fontFamily: FONT, fontWeight: 500, fontSize: '13px', color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.1)'; e.currentTarget.style.color = '#0369a1' }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0c1f32' }}
                              >
                                {subitem.icon && <span style={{ display: 'flex', alignItems: 'center', color: '#0ea5e9', flexShrink: 0 }}>{subitem.icon}</span>}
                                <span style={{ whiteSpace: 'nowrap' }}>{subitem.label}</span>
                              </Link>
                            ))}
                          </div>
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
                <div style={{ fontFamily: FONT, fontSize: '9.5px', fontWeight: 500, color: (forceOpaque || isScrolled) ? '#6b7280' : '#bae6fd', whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Live Bold. Stay Forever Young.</div>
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
