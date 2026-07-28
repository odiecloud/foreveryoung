import React from 'react'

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

const SubdomainNav = ({ label, showBackButton = false }) => {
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
        .sn-logo { display: block; max-height: 56px; height: 56px; width: auto; }
        @media (max-width: 480px) {
          .sn-back-btn { padding: 7px 13px; font-size: 0.74rem; }
          .sn-book-btn { padding: 9px 18px; font-size: 0.8rem; }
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
        <a href={getMainSiteUrl('/')} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', minWidth: 0, flexShrink: 1 }}>
          <img
            src="/images/FYT_Logo.png"
            alt="Forever Young Tours"
            className="sn-logo"
            style={{ width: 'auto', objectFit: 'contain', flexShrink: 0 }}
          />
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, marginLeft: '10px' }}>
          {showBackButton && (
            <button type="button" onClick={handleBack} className="sn-back-btn">
              ← Back
            </button>
          )}
          <a href={getMainSiteUrl('/membership')} className="sn-book-btn">
            Book Now
          </a>
        </div>
      </nav>
    </>
  )
}

export default SubdomainNav
