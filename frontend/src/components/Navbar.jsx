import React, { useState, useEffect } from 'react'
import { HiMenu, HiX, HiGlobeAlt, HiMail, HiChevronDown, HiAnnotation, HiInboxIn, HiBriefcase, HiOfficeBuilding, HiCurrencyDollar, HiCog, HiUserGroup, HiGlobe, HiMap, HiTag, HiViewBoards, HiUsers, HiSparkles, HiCube, HiPaperAirplane, HiBookOpen, HiShieldCheck, HiHeart, HiQuestionMarkCircle, HiInformationCircle, HiLightningBolt, HiCheckCircle, HiScale, HiUserAdd } from 'react-icons/hi'
import { Link, useLocation } from 'react-router-dom'
import { GiSouthAmerica, GiAfrica, GiEarthAfricaEurope, GiEarthAsiaOceania, GiEarthAmerica } from "react-icons/gi"
import { FaEarthOceania } from "react-icons/fa6"
import { FaGlobeEurope, FaGlobeAsia } from "react-icons/fa";

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Navbar = ({ topbarVisible }) => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null)

  const DARK_HERO_PAGES = ['/', '/tours', '/solutions', '/travel', '/calendar', '/membership', '/blog', '/tours/all', '/tours/signature-circuits', '/tours/by-country', '/tours/by-category', '/tours/group-travel', '/tours/custom-tours', '/tours/corporate-mice', '/tours/travel-services']
  const forceOpaque = !DARK_HERO_PAGES.includes(location.pathname)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) { setMobileMenuOpen(false); setMobileOpenDropdown(null) }
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  const navItems = [
    {
      label: 'Discover the World', to: '/discover/africa', hasDropdown: true,
      dropdownItems: [
        { label: 'Africa', to: '/discover/africa', icon: <GiAfrica size={18} />, hasSubmenu: true,
          submenu: [
            { label: 'West Africa', to: '/subdomains/africa/west-africa' },
            { label: 'East Africa', to: '/subdomains/africa/east-africa' },
            { label: 'North Africa', to: '/subdomains/africa/north-africa' },
            { label: 'Central Africa', to: '/subdomains/africa/central-africa' },
            { label: 'Southern Africa', to: '/subdomains/africa/southern-africa' },
          ]
        },
        { label: 'Asia', to: '/discover/asia', icon: <GiEarthAsiaOceania size={18} />, hasSubmenu: true,
          submenu: [
            { label: 'South Asia', to: '/subdomains/asia/south-asia' },
            { label: 'Southeast Asia', to: '/subdomains/asia/southeast-asia' },
            { label: 'East Asia', to: '/subdomains/asia/east-asia' },
            { label: 'Central Asia', to: '/subdomains/asia/central-asia' },
          ]
        },
        { label: 'Asia Pacific', to: '/discover/oceania', icon: <FaEarthOceania size={18} />, hasSubmenu: true,
          submenu: [
            { label: 'Australia', to: '/subdomains/oceania/australia' },
            { label: 'New Zealand', to: '/subdomains/oceania/new-zealand' },
            { label: 'Pacific Islands', to: '/subdomains/oceania/pacific-islands' },
          ]
        },
        { label: 'Caribbean', to: '/discover/caribbean', icon: <FaGlobeAsia size={18} /> },
        { label: 'Central America', to: '/discover/central-america', icon: <GiEarthAmerica size={18} /> },
        { label: 'Europe', to: '/discover/europe', icon: <GiEarthAfricaEurope size={18} /> },
        
        { label: 'Middle East', to: '/discover/middle-east', icon: <FaGlobeEurope size={18} /> },
        { label: 'North America', to: '/discover/north-america', icon: <GiEarthAmerica size={18} /> },
        { label: 'South America', to: '/discover/south-america', icon: <GiSouthAmerica size={18} /> },
        
      ]
    },
    {
      label: 'Solutions', to: '/solutions', hasDropdown: true,
      dropdownItems: [
        { label: 'Business Opportunities', to: '/solutions/business-opportunities', icon: <HiOfficeBuilding size={18} /> },
        { label: 'Career Opportunities', to: '/solutions/careers', icon: <HiUserGroup size={18} /> },
        { label: 'Investment', to: '/solutions/investment', icon: <HiCurrencyDollar size={18} /> },
        { label: 'Manufacturing', to: '/solutions/manufacturing', icon: <HiCog size={18} /> },
        { label: 'Partnerships', to: '/solutions/partnerships', icon: <HiGlobe size={18} /> },
        { label: 'Trade & Commerce', to: '/solutions/trade', icon: <HiBriefcase size={18} /> },
      ]
    },
    {
      label: 'Tours & Travel', to: '/tours', hasDropdown: true,
      dropdownItems: [
        { label: 'All Tours', to: '/tours', icon: <HiGlobe size={18} /> },
        { label: 'By Category', to: '/tours/by-category', icon: <HiViewBoards size={18} /> },
        { label: 'By Country', to: '/tours/by-country', icon: <HiTag size={18} /> },
        { label: 'Corporate & MICE', to: '/tours/corporate-mice', icon: <HiCube size={18} /> },
        { label: 'Custom Tours', to: '/tours/custom-tours', icon: <HiSparkles size={18} /> },
        { label: 'Group Travel', to: '/tours/group-travel', icon: <HiUsers size={18} /> },
        { label: 'Signature Circuits', to: '/tours/signature-circuits', icon: <HiMap size={18} /> },
        { label: 'Travel Services', to: '/tours/travel-services', icon: <HiPaperAirplane size={18} /> },
      ]
    },
    { label: 'Blog', to: '/blog', hasDropdown: false },
    { label: 'Shop', to: 'https://shop.iforeveryoungtours.com/', external: true, hasDropdown: false },
    {
      label: 'Resources', to: '/resources', hasDropdown: true,
      dropdownItems: [
        { label: 'Affiliate Toolkit', to: '/resources/affiliate-toolkit', icon: <HiCog size={18} /> },
        { label: 'Experiences', to: '/experiences', icon: <HiSparkles size={18} /> },
        { label: 'FAQs', to: '/resources/faqs', icon: <HiQuestionMarkCircle size={18} /> },
        { label: 'Health & Safety', to: '/resources/health-safety', icon: <HiHeart size={18} /> },
        { label: 'Packing Lists', to: '/resources/packing-lists', icon: <HiBriefcase size={18} /> },
        { label: 'Press', to: '/press', icon: <HiInformationCircle size={18} /> },
        { label: 'Travel Guides', to: '/resources/travel-guides', icon: <HiBookOpen size={18} /> },
        { label: 'Visa & Entry Requirements', to: '/resources/visa-requirements', icon: <HiShieldCheck size={18} /> },
        { label: 'Events', to: '/events', icon: <HiAnnotation size={18} /> },
        { label: 'Careers', to: '/careers', icon: <HiInboxIn size={18} /> },
      ]
    },
    { label: 'Calendar', to: '/calendar', hasDropdown: false },
    {
      label: 'About', to: '/about', hasDropdown: true,
      dropdownItems: [
        { label: 'Careers', to: '/about/careers', icon: <HiUserAdd size={18} /> },
        { label: 'Company Overview', to: '/about/company-overview', icon: <HiInformationCircle size={18} /> },
        { label: 'Contact Us', to: '/contact', icon: <HiMail size={18} /> },
        { label: 'Governance', to: '/about/governance', icon: <HiScale size={18} /> },
        { label: 'Leadership', to: '/about/leadership', icon: <HiCheckCircle size={18} /> },
        { label: 'ODIECLOUD Ecosystem', to: '/about/odie-cloud', icon: <HiGlobe size={18} /> },
        { label: 'Vision & Mission', to: '/about/vision-mission', icon: <HiLightningBolt size={18} /> },
      ]
    },
  ]

  const opaque = forceOpaque || isScrolled
  const textColor = opaque ? '#111827' : '#ffffff'
  const hoverBg = opaque ? 'rgba(14,165,233,0.09)' : 'rgba(255,255,255,0.12)'
  const hoverColor = opaque ? '#0284c7' : '#bae6fd'
  // Icons always black when opaque, white on dark hero
  const iconColor = opaque ? '#111827' : '#ffffff'

  return (
    <>
      <style>{`
        .fyt-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          transition: background 0.35s ease, backdrop-filter 0.35s ease, box-shadow 0.35s ease, padding-top 0.35s ease;
          overflow: visible;
        }
        .fyt-header.scrolled {
          background: rgba(255,255,255,0.92) !important;
          backdrop-filter: blur(18px) !important;
          -webkit-backdrop-filter: blur(18px) !important;
          box-shadow: 0 2px 24px rgba(14,165,233,0.10) !important;
          border-bottom: 1px solid rgba(14,165,233,0.12) !important;
        }
        .fyt-header.top {
          background: transparent !important;
          backdrop-filter: none !important;
          box-shadow: none !important;
          border-bottom: none !important;
        }
        .fyt-desktop-row {
          display: flex; align-items: center; height: 64px; gap: 12px;
        }
        .fyt-mobile-row { display: none; }

        @media (max-width: 1024px) {
          .fyt-desktop-row { display: none !important; }
          .fyt-mobile-row {
            display: flex !important; align-items: center; height: 64px; position: relative;
          }
        }

        /* Drawer */
        .fyt-drawer {
          position: fixed; top: 0; left: 0; bottom: 0;
          width: min(320px, 85vw); z-index: 1300;
          display: flex; flex-direction: column;
          background: rgba(224,242,254,0.92);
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
          position: fixed; inset: 0; z-index: 1299;
          background: rgba(12,31,50,0.45);
          backdrop-filter: blur(2px);
          opacity: 0; pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .fyt-overlay.open { opacity: 1; pointer-events: all; }

        /* Desktop dropdown — smooth CSS transition with delay */
        .fyt-nav-item { position: relative; }
        .fyt-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%) translateY(-12px);
          background: rgba(255,255,255,0.99);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 14px;
          border: 1px solid rgba(14,165,233,0.15);
          box-shadow: 0 20px 56px rgba(14,165,233,0.18), 0 4px 16px rgba(0,0,0,0.10);
          min-width: 260px;
          z-index: 10000;
          padding: 10px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s 0.25s;
        }
        .fyt-nav-item:hover .fyt-dropdown,
        .fyt-dropdown:hover {
          opacity: 1;
          visibility: visible;
          pointer-events: all;
          transform: translateX(-50%) translateY(0);
          transition-delay: 0s, 0s, 0s;
        }
        /* Keep dropdown visible when hovering near it */
        .fyt-nav-item {
          position: relative;
          z-index: 10001;
        }
        .fyt-nav-item::after {
          content: '';
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          height: 16px;
          pointer-events: auto;
        }
        .fyt-dropdown-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3px;
        }
        .fyt-dropdown-link {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px; border-radius: 9px;
          font-family: ${FONT}; font-weight: 600; font-size: 14px;
          color: #0c1f32; text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
          white-space: nowrap;
        }
        .fyt-dropdown-link:hover {
          background: rgba(14,165,233,0.10);
          color: #0369a1;
          transform: translateX(2px);
        }
        .fyt-dropdown-link .fyt-icon {
          color: #000000; flex-shrink: 0; display: flex; align-items: center;
        }

        /* Hero text responsive */
        @media (max-width: 480px) {
          .hero-tagline { font-size: 1.55rem !important; }
          .hero-sub { font-size: 0.88rem !important; }
          .hero-btns { flex-direction: column !important; align-items: stretch !important; }
          .hero-btns a { text-align: center !important; justify-content: center !important; }
        }
        @media (max-width: 360px) {
          .hero-tagline { font-size: 1.35rem !important; }
        }
      `}</style>

      <div className={`fyt-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)} />

      {/* MOBILE DRAWER */}
      <div className={`fyt-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 20px 16px', borderBottom: '1px solid rgba(14,165,233,0.15)' }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img src="/images/FYT_Logo.png" alt="FYT" style={{ width: '40px', height: '40px' }} />
            <div>
              <div style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 900, color: '#0c1f32', lineHeight: 1.2 }}>Forever Young Tours</div>
              <div style={{ fontFamily: FONT, fontSize: '10px', fontWeight: 500, color: '#587089' }}>Live Bold. Stay Forever Young.</div>
            </div>
          </Link>
          <button onClick={() => setMobileMenuOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#111827', display: 'flex' }}>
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
                  {item.hasDropdown ? (
                    <button
                      onClick={() => setMobileOpenDropdown(mobileOpenDropdown === item.label ? null : item.label)}
                      style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', background: mobileOpenDropdown === item.label ? 'rgba(14,165,233,0.12)' : 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.15s' }}
                      onMouseEnter={e => { if (mobileOpenDropdown !== item.label) e.currentTarget.style.background = 'rgba(14,165,233,0.08)' }}
                      onMouseLeave={e => { if (mobileOpenDropdown !== item.label) e.currentTarget.style.background = 'transparent' }}
                    >
                      {item.label}
                      <HiChevronDown size={16} style={{ transform: mobileOpenDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.22s ease', color: '#111827', flexShrink: 0 }} />
                    </button>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{ display: 'block', padding: '12px 14px', borderRadius: '10px', fontFamily: FONT, fontSize: '1rem', fontWeight: 600, color: '#0c1f32', textDecoration: 'none', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.12)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >{item.label}</Link>
                  )}
                  {item.hasDropdown && mobileOpenDropdown === item.label && (
                    <div style={{ marginLeft: '8px', marginTop: '2px', marginBottom: '4px', borderLeft: '2px solid rgba(14,165,233,0.25)', paddingLeft: '8px' }}>
                      {item.dropdownItems?.map(sub => (
                        <Link key={sub.to} to={sub.to}
                          onClick={() => { setMobileMenuOpen(false); setMobileOpenDropdown(null) }}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', fontFamily: FONT, fontWeight: 600, fontSize: '0.95rem', color: '#374151', textDecoration: 'none', transition: 'background 0.15s, color 0.15s', marginBottom: '1px' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.1)'; e.currentTarget.style.color = '#0369a1' }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#374151' }}
                        >
                          {sub.icon && <span style={{ display: 'flex', alignItems: 'center', color: '#111827', flexShrink: 0 }}>{sub.icon}</span>}
                          {sub.label}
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

      {/* HEADER */}
      <header className={`fyt-header ${opaque ? 'scrolled' : 'top'}`} style={{ paddingTop: topbarVisible ? '32px' : '0px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>

          {/* DESKTOP */}
          <div className="fyt-desktop-row">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '48px', height: '48px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '15px', fontWeight: 900, color: textColor, lineHeight: 1.2, transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '10.5px', fontWeight: 500, color: opaque ? '#6b7280' : '#bae6fd', transition: 'color 0.3s', whiteSpace: 'nowrap' }}>Live Bold. Stay Forever Young.</div>
              </div>
            </Link>

            <nav style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px', position: 'relative' }}>
              {navItems.map(item => (
                <div key={item.label} className="fyt-nav-item">
                  {item.external ? (
                    <a href={item.to} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: FONT, fontSize: '14px', fontWeight: 600, color: textColor, padding: '6px 10px', borderRadius: '8px', textDecoration: 'none', transition: 'color 0.2s, background 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center' }}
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
                        {item.hasDropdown && <HiChevronDown size={15} style={{ color: iconColor, transition: 'color 0.3s' }} />}
                      </Link>
                      {item.hasDropdown && (
                        <div className="fyt-dropdown">
                          <div className="fyt-dropdown-grid">
                            {item.dropdownItems?.map(sub => (
                              <Link key={sub.to} to={sub.to} className="fyt-dropdown-link">
                                {sub.icon && <span className="fyt-icon">{sub.icon}</span>}
                                {sub.label}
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
                style={{ width: '34px', height: '34px', borderRadius: '8px', color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                onMouseLeave={e => { e.currentTarget.style.color = iconColor; e.currentTarget.style.background = 'transparent' }}
              ><HiGlobeAlt style={{ width: '20px', height: '20px' }} /></a>
              <a href="mailto:info@iforeveryoungtours.com" title="Email"
                style={{ width: '34px', height: '34px', borderRadius: '8px', color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = hoverBg }}
                onMouseLeave={e => { e.currentTarget.style.color = iconColor; e.currentTarget.style.background = 'transparent' }}
              ><HiMail style={{ width: '20px', height: '20px' }} /></a>
            </div>
          </div>

          {/* MOBILE ROW */}
          <div className="fyt-mobile-row">
            <button onClick={() => setMobileMenuOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', flexShrink: 0 }}
              aria-label="Open menu"
            >
              <HiMenu style={{ width: '26px', height: '26px', color: opaque ? '#111827' : '#ffffff', transition: 'color 0.3s' }} />
            </button>

            <Link to="/"
              style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '38px', height: '38px' }} />
              <div>
                <div style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 900, color: textColor, lineHeight: 1.2, whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Forever Young Tours</div>
                <div style={{ fontFamily: FONT, fontSize: '9.5px', fontWeight: 500, color: opaque ? '#6b7280' : '#bae6fd', whiteSpace: 'nowrap', transition: 'color 0.3s' }}>Live Bold. Stay Forever Young.</div>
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
