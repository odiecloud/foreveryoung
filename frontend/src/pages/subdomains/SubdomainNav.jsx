import React, { useState, useRef, useEffect } from 'react'
import { HiGlobeAlt, HiMail, HiMenu, HiX } from 'react-icons/hi'
import { useTranslation } from '../../context/TranslationContext'
import { useLocation, Link } from 'react-router-dom'

const FONT = "'Inter', system-ui, sans-serif"

const getMainSiteUrl = (path = '') => {
  if (typeof window === 'undefined') return `https://iforeveryoungtours.com${path}`
  const host = window.location.hostname
  // Local dev stays on the dev server
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return path || '/'
  // All subdomains (visit-*, discover-*, www, …) lead back to the bare main site
  return `https://iforeveryoungtours.com${path}`
}

const SubdomainNav = ({ label, showBackButton = false, showCountryTabs = false, activeTab = '', countrySlug = '' }) => {
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const languageMenuRef = useRef(null)
  const { language, setLanguage, supportedLanguages } = useTranslation()
  const location = useLocation()
  
  const countryTabs = [
    { label: 'Home', path: '/' },
    { label: 'Destinations', path: '/destinations' },
    { label: 'Accommodations', path: '/accommodations' },
    { label: 'Venues', path: '/venues' },
  ]

  const getTabPath = (path) => {
    if (!countrySlug) return path
    const host = typeof window !== 'undefined' ? window.location.hostname : ''
    const isLocal = !host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || /^\d+\.\d+\.\d+\.\d+$/.test(host)
    if (path === '/') {
      return isLocal ? `/subdomains/country/${countrySlug}/` : '/'
    }
    return isLocal ? `/subdomains/country/${countrySlug}${path}` : path
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!languageMenuOpen) return
    const handleClickOutside = (event) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target)) {
        setLanguageMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [languageMenuOpen])

  useEffect(() => {
    if (!showCountryTabs) return undefined
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen, showCountryTabs])

  const handleLogoClick = (event) => {
    event.preventDefault()
    window.location.href = getMainSiteUrl('/')
  }

  return (
    <>
      <style>{`
        .sn-contact-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 8px;
          color: var(--sn-text-color);
          background: transparent;
          border: none;
          transition: transform 0.2s, color 0.2s;
        }
        .sn-contact-btn:hover {
          transform: translateY(-1px);
          color: var(--sn-hover-color);
        }
        .sn-book-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 24px;
          border-radius: 9999px;
          font-size: 0.9rem;
          font-weight: 700;
          font-family: ${FONT};
          text-decoration: none;
          background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%);
          color: white;
          box-shadow: 0 3px 14px rgba(14,165,233,0.42);
          transition: transform 0.2s, box-shadow 0.2s;
          white-space: nowrap;
        }
        .sn-book-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(14,165,233,0.55);
        }
        .sn-language-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          background: transparent;
          border: none;
          color: var(--sn-text-color);
          cursor: pointer;
          transition: transform 0.2s, background 0.2s, border-color 0.2s, color 0.2s;
          position: relative;
        }
        .sn-language-btn:hover {
          transform: translateY(-1px);
          background: transparent;
          border-color: transparent;
          color: var(--sn-hover-color);
        }
        .sn-language-menu {
          position: fixed;
          top: 76px;
          right: clamp(12px, 3vw, 28px);
          width: min(310px, calc(100vw - 32px));
          background: #ffffff;
          border: 1px solid rgba(14,165,233,0.18);
          border-radius: 18px;
          box-shadow: 0 28px 68px rgba(15,23,42,0.18);
          padding: 12px 12px 10px;
          z-index: 1100;
          display: none;
        }
        .sn-language-menu.open { display: block; }
        .sn-language-menu-header {
          color: #0f172a;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 6px 10px 10px;
          font-weight: 700;
          font-family: ${FONT};
        }
        .sn-language-menu-list {
          display: grid;
          gap: 6px;
          max-height: 340px;
          overflow: auto;
        }
        .sn-language-menu-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          width: 100%;
          background: transparent;
          color: #0f172a;
          border: 1px solid transparent;
          border-radius: 10px;
          padding: 10px 12px;
          font-family: ${FONT};
          cursor: pointer;
          text-align: left;
        }
        .sn-language-menu-item:hover,
        .sn-language-menu-item.active {
          background: rgba(14,165,233,0.10);
          border-color: rgba(14,165,233,0.18);
        }
        .sn-language-menu-item > span:first-child {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .sn-language-menu-item small {
          opacity: 0.72;
          color: #475569;
        }
        .sn-language-menu-footer {
          color: #64748b;
          font-size: 0.7rem;
          line-height: 1.5;
          padding: 10px 8px 2px;
          font-family: ${FONT};
        }
        .sn-logo { display: block; max-height: 64px; height: 64px; width: auto; }
        .sn-country-tabs {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .sn-country-tab {
          display: inline-flex;
          align-items: center;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          font-family: ${FONT};
          color: var(--sn-text-color);
          text-decoration: none;
          border: none;
          background: transparent;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
        }
        .sn-country-tab:hover {
          background: transparent;
          color: var(--sn-hover-color);
        }
        .sn-country-tab.active {
          color: var(--sn-hover-color);
        }
        .sn-mobile-menu-button,
        .sn-mobile-drawer,
        .sn-mobile-overlay { display: none; }
        @media (min-width: 1025px) and (max-width: 1200px) {
          .sn-country-tab { padding: 6px 10px; font-size: 15px; }
        }
        @media (max-width: 768px) {
          .sn-country-tab { padding: 6px 10px; font-size: 15px; }
        }
        @media (max-width: 600px) {
          .sn-country-tabs { display: none; }
          .sn-country-icon { display: none !important; }
          .sn-mobile-nav { grid-template-columns: 1fr auto !important; }
          .sn-country-nav { grid-template-columns: 1fr auto auto !important; }
          .sn-region-nav { grid-template-columns: auto 1fr auto !important; }
          .sn-mobile-menu-button { display: inline-flex; }
          .sn-mobile-overlay {
            position: fixed;
            inset: 0;
            z-index: 1001;
            background: rgba(10,18,33,0.28);
            backdrop-filter: blur(2px);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
          }
          .sn-mobile-overlay.open { opacity: 1; pointer-events: auto; }
          .sn-mobile-drawer {
            position: fixed;
            top: 84px;
            right: 12px;
            bottom: 12px;
            width: min(310px, calc(100vw - 24px));
            z-index: 1002;
            flex-direction: column;
            background: #ffffff;
            border-radius: 24px;
            box-shadow: 0 32px 80px rgba(15,23,42,0.24), 0 4px 20px rgba(15,23,42,0.10);
            transform: translateX(calc(100% + 24px));
            opacity: 0;
            pointer-events: none;
            overflow-y: auto;
            padding: 14px 10px 16px;
            transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.35s ease;
          }
          .sn-mobile-drawer.open { display: flex; transform: translateX(0); opacity: 1; pointer-events: auto; }
          .sn-mobile-drawer-label {
            padding: 6px 12px 10px;
            color: #94a3b8;
            font-size: 0.65rem;
            font-weight: 800;
            letter-spacing: 0.12em;
            text-transform: uppercase;
          }
          .sn-mobile-drawer-link {
            display: flex;
            align-items: center;
            width: 100%;
            padding: 11px 14px;
            border: none;
            border-radius: 12px;
            background: transparent;
            color: #0c1f32;
            font-family: ${FONT};
            font-size: 0.95rem;
            font-weight: 600;
            text-decoration: none;
            text-align: left;
            cursor: pointer;
            transition: background 0.15s, color 0.15s;
          }
          .sn-mobile-drawer-link:hover,
          .sn-mobile-drawer-link.active { background: #f0f9ff; color: #0369a1; }
          .sn-mobile-drawer-link.active { font-weight: 700; }
          .sn-mobile-drawer-icon-row {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 16px 10px 6px;
            margin-top: 8px;
            border-top: 1px solid #f1f5f9;
          }
          .sn-mobile-drawer-icon {
            width: 36px;
            height: 36px;
            border: none;
            border-radius: 8px;
            background: #f8fafc;
            color: #64748b;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          }
        }
        @media (max-width: 480px) {
          .sn-book-btn { padding: 9px 18px; font-size: 0.8rem; }
          .sn-language-btn { width: 34px; height: 34px; }
          .sn-logo { height: 38px; max-height: 38px; }
        }
      `}</style>
      {showCountryTabs && (
        <>
          <div className={`sn-mobile-overlay${mobileMenuOpen ? ' open' : ''}`} onClick={() => setMobileMenuOpen(false)} />
          <div className={`sn-mobile-drawer${mobileMenuOpen ? ' open' : ''}`}>
            <div className="sn-mobile-drawer-label">Navigation</div>
            {countryTabs.map(tab => {
              const isActive = activeTab === tab.path || location.pathname === tab.path || (tab.path === '/' && (location.pathname === '/' || location.pathname.endsWith('/')))
              return (
                <Link
                  key={tab.path}
                  to={getTabPath(tab.path)}
                  className={`sn-mobile-drawer-link${isActive ? ' active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {tab.label}
                </Link>
              )
            })}
            <div className="sn-mobile-drawer-icon-row">
              <button
                type="button"
                className="sn-mobile-drawer-icon"
                aria-label="Select language"
                onMouseDown={event => event.stopPropagation()}
                onClick={() => setLanguageMenuOpen(prev => !prev)}
              >
                <HiGlobeAlt size={20} />
              </button>
              <a href="mailto:info@iforeveryoungtours.com" className="sn-mobile-drawer-icon" aria-label="Email Forever Young Tours" title="Email">
                <HiMail size={20} />
              </a>
            </div>
          </div>
        </>
      )}
      <nav className={`sn-mobile-nav${showCountryTabs ? ' sn-country-nav' : ' sn-region-nav'}`} style={{
        '--sn-text-color': isScrolled ? '#111827' : '#ffffff',
        '--sn-muted-text': isScrolled ? '#111827' : '#ffffff',
        '--sn-hover-color': isScrolled ? '#0284c7' : '#ffffff',
        '--sn-control-bg': 'transparent',
        '--sn-control-hover': 'transparent',
        '--sn-control-border': 'transparent',
        '--sn-control-border-hover': 'transparent',
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: languageMenuOpen && showCountryTabs ? 1105 : 1000,
        height: '72px',
        display: 'grid',
        gridTemplateColumns: showCountryTabs ? '1fr auto 1fr' : 'auto 1fr auto',
        alignItems: 'center',
        padding: '0 clamp(14px, 4vw, 44px)',
        fontFamily: FONT,
        background: isScrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        borderBottom: isScrolled ? '1px solid rgba(14,165,233,0.14)' : 'none',
        boxShadow: isScrolled ? '0 4px 32px rgba(14,165,233,0.13)' : 'none',
        backdropFilter: isScrolled ? 'blur(28px) saturate(200%)' : 'blur(12px) saturate(160%)',
        WebkitBackdropFilter: isScrolled ? 'blur(28px) saturate(200%)' : 'blur(12px) saturate(160%)',
        borderRadius: '0 0 24px 24px',
        transition: 'background 0.35s ease, backdrop-filter 0.35s ease, box-shadow 0.35s ease, border-bottom 0.35s ease',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'start' }}>
          <a href={getMainSiteUrl('/')} onClick={handleLogoClick} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', minWidth: 0, flexShrink: 1 }}>
            <img
              src="/images/FYT_Logo.png"
              alt="Forever Young Tours"
              className="sn-logo"
              style={{ width: 'auto', objectFit: 'contain', flexShrink: 0, transition: 'filter 0.35s ease' }}
            />
          </a>
        </div>

        {showCountryTabs && (
          <div className="sn-country-tabs" style={{ flexShrink: 0, justifySelf: 'center' }}>
            {countryTabs.map(tab => {
              const isActive = activeTab === tab.path || location.pathname === tab.path || (tab.path === '/' && (location.pathname === '/' || location.pathname.endsWith('/')))
              return (
                <Link
                  key={tab.path}
                  to={getTabPath(tab.path)}
                  className={`sn-country-tab${isActive ? ' active' : ''}`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, justifySelf: 'end' }}>
          <a href="mailto:info@iforeveryoungtours.com" className={`sn-contact-btn${showCountryTabs ? ' sn-country-icon' : ''}`} aria-label="Email Forever Young Tours" title="Email">
            <HiMail size={20} />
          </a>
          <div ref={languageMenuRef} style={{ position: 'relative' }}>
            <button
              type="button"
              className={`sn-language-btn${showCountryTabs ? ' sn-country-icon' : ''}`}
              aria-label="Select language"
              aria-expanded={languageMenuOpen}
              onClick={() => setLanguageMenuOpen(prev => !prev)}
              title="Select language"
            >
              <HiGlobeAlt size={18} />
            </button>

            <div className={`sn-language-menu${languageMenuOpen ? ' open' : ''}`} aria-hidden={!languageMenuOpen}>
              <div className="sn-language-menu-header">Select a language</div>
              <div className="sn-language-menu-list">
                {supportedLanguages.map(lang => (
                  <button
                    key={lang.code}
                    type="button"
                    className={`sn-language-menu-item${language === lang.code ? ' active' : ''}`}
                    onClick={() => {
                      setLanguage(lang.code)
                      setLanguageMenuOpen(false)
                    }}
                  >
                    <span>
                      <span>{lang.flag}</span>
                      <span>{lang.native}</span>
                    </span>
                    <small>{lang.code}</small>
                  </button>
                ))}
              </div>
              <div className="sn-language-menu-footer">The whole page will translate into the selected language.</div>
            </div>
          </div>
          <a href={getMainSiteUrl('/membership')} className="sn-book-btn">
            Book Now
          </a>
        </div>
        {showCountryTabs && (
          <button
            type="button"
            className="sn-mobile-menu-button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(prev => !prev)}
            style={{ border: 'none', background: 'transparent', color: 'var(--sn-text-color)', padding: '8px', cursor: 'pointer', justifySelf: 'end' }}
          >
            {mobileMenuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        )}
      </nav>
    </>
  )
}

export default SubdomainNav
