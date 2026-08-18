import React, { useState, useRef, useEffect } from 'react'
import { HiGlobeAlt, HiMap, HiHome, HiOfficeBuilding } from 'react-icons/hi'
import { useTranslation } from '../../context/TranslationContext'
import { useLocation, Link } from 'react-router-dom'

const FONT = "'Inter', system-ui, sans-serif"

const getMainSiteUrl = (path = '') => {
  if (typeof window === 'undefined') return `https://www.iforeveryoungtours.com${path}`
  const host = window.location.hostname
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return path || '/'
  // Always redirect to www. to avoid 403 on bare domain
  const parts = host.split('.')
  const baseDomain = parts.length >= 2 ? parts.slice(-2).join('.') : 'iforeveryoungtours.com'
  return `https://www.${baseDomain}${path}`
}

const SubdomainNav = ({ label, showBackButton = false, showCountryTabs = false, activeTab = '', countrySlug = '' }) => {
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const languageMenuRef = useRef(null)
  const { language, setLanguage, supportedLanguages } = useTranslation()
  const location = useLocation()
  
  const countryTabs = [
    { label: 'Destinations', path: '/destinations', icon: <HiMap size={15} /> },
    { label: 'Accommodations', path: '/accommodations', icon: <HiHome size={15} /> },
    { label: 'Venues', path: '/venues', icon: <HiOfficeBuilding size={15} /> },
  ]

  const getTabPath = (path) => {
    if (!countrySlug) return path
    const host = typeof window !== 'undefined' ? window.location.hostname : ''
    const isLocal = !host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || /^\d+\.\d+\.\d+\.\d+$/.test(host)
    return isLocal ? `/subdomains/country/${countrySlug}${path}` : path
  }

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

  const handleBack = (event) => {
    event.preventDefault()
    if (typeof window !== 'undefined') {
      if (window.history.length > 1) {
        window.history.back()
      } else {
        window.location.href = getMainSiteUrl('/')
      }
    }
  }

  const handleLogoClick = (event) => {
    event.preventDefault()
    window.location.href = getMainSiteUrl('/')
  }

  return (
    <>
      <style>{`
        .sn-back-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 700;
          font-family: ${FONT};
          text-decoration: none;
          color: white;
          background: rgba(255,255,255,0.12);
          border: 1.5px solid rgba(255,255,255,0.24);
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
          white-space: nowrap;
        }
        .sn-back-btn:hover {
          transform: translateY(-1px);
          background: rgba(255,255,255,0.18);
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
          background: rgba(255,255,255,0.08);
          border: 1.5px solid rgba(255,255,255,0.20);
          color: white;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s, border-color 0.2s, color 0.2s;
          position: relative;
        }
        .sn-language-btn:hover {
          transform: translateY(-1px);
          background: rgba(255,255,255,0.16);
          border-color: rgba(255,255,255,0.38);
          color: #bae6fd;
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
        .sn-logo { display: block; max-height: 56px; height: 56px; width: auto; }
        .sn-country-tabs {
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(255,255,255,0.08);
          border: 1.5px solid rgba(255,255,255,0.18);
          border-radius: 9999px;
          padding: 4px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .sn-country-tab {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border-radius: 9999px;
          font-size: 0.82rem;
          font-weight: 700;
          font-family: ${FONT};
          color: rgba(255,255,255,0.85);
          text-decoration: none;
          border: none;
          background: transparent;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
        }
        .sn-country-tab:hover {
          background: rgba(255,255,255,0.12);
          color: white;
        }
        .sn-country-tab.active {
          background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%);
          color: white;
          box-shadow: 0 4px 14px rgba(14,165,233,0.4);
        }
        @media (min-width: 1025px) and (max-width: 1200px) {
          .sn-country-tab { padding: 7px 12px; font-size: 0.78rem; gap: 4px; }
        }
        @media (max-width: 768px) {
          .sn-country-tab { padding: 7px 12px; font-size: 0.76rem; gap: 4px; }
        }
        @media (max-width: 600px) {
          .sn-country-tabs { display: none; }
        }
        @media (max-width: 480px) {
          .sn-back-btn { padding: 7px 13px; font-size: 0.74rem; }
          .sn-book-btn { padding: 9px 18px; font-size: 0.8rem; }
          .sn-language-btn { width: 34px; height: 34px; }
          .sn-logo { height: 44px; max-height: 44px; }
        }
      `}</style>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: '72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(14px, 4vw, 44px)',
        fontFamily: FONT,
        background: 'transparent',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
      }}>
        <a href={getMainSiteUrl('/')} onClick={handleLogoClick} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', minWidth: 0, flexShrink: 1 }}>
          <img
            src="/images/FYT_Logo.png"
            alt="Forever Young Tours"
            className="sn-logo"
            style={{ width: 'auto', objectFit: 'contain', flexShrink: 0 }}
          />
        </a>

        {showCountryTabs && (
          <div className="sn-country-tabs" style={{ flexShrink: 0, marginLeft: '10px' }}>
            {countryTabs.map(tab => {
              const isActive = activeTab === tab.path || location.pathname.endsWith(tab.path) || location.pathname === tab.path
              return (
                <Link
                  key={tab.path}
                  to={getTabPath(tab.path)}
                  className={`sn-country-tab${isActive ? ' active' : ''}`}
                >
                  {tab.icon}
                  {tab.label}
                </Link>
              )
            })}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, marginLeft: '10px' }}>
          {showBackButton && (
            <button type="button" onClick={handleBack} className="sn-back-btn">
              ← Back
            </button>
          )}
          <div ref={languageMenuRef} style={{ position: 'relative' }}>
            <button
              type="button"
              className="sn-language-btn"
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
      </nav>
    </>
  )
}

export default SubdomainNav
