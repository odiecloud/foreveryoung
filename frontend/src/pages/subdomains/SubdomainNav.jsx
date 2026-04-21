import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const getMainSiteUrl = (path = '') => {
  if (typeof window === 'undefined') return `https://iforeveryoungtours.com${path}`
  const host = window.location.hostname
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return path || '/'
  const parts = host.split('.')
  if (parts.length >= 3) return `https://www.${parts.slice(-2).join('.')}${path}`
  return `https://iforeveryoungtours.com${path}`
}

const SubdomainNav = ({ label }) => (
  <nav style={{
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    height: '72px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 clamp(16px, 4vw, 44px)',
    fontFamily: FONT,
    background: 'transparent',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
  }}>
    {/* LEFT — logo + continent/country label */}
    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', minWidth: 0 }}>
      <img
        src="/images/FYT_Logo.png"
        alt="Forever Young Tours"
        style={{ height: '36px', width: 'auto', objectFit: 'contain', flexShrink: 0 }}
      />
      {label && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <span style={{
            color: 'rgba(255,255,255,0.38)',
            fontSize: '1.15rem', lineHeight: 1, flexShrink: 0,
          }}>·</span>
          <span style={{
            color: 'rgba(255,255,255,0.94)',
            fontWeight: 700, fontSize: '0.88rem', letterSpacing: '-0.01em',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            textShadow: '0 1px 6px rgba(0,0,0,0.4)',
          }}>
            {label}
          </span>
        </div>
      )}
    </Link>

    {/* RIGHT — main site + book CTA */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
      <a
        href={getMainSiteUrl()}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '5px',
          padding: '7px 14px', borderRadius: '9999px',
          fontSize: '0.77rem', fontWeight: 600, fontFamily: FONT, textDecoration: 'none',
          color: 'rgba(255,255,255,0.86)',
          border: '1.5px solid rgba(255,255,255,0.28)',
          background: 'transparent',
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
      >
        <ArrowLeft size={11} />
        <span>Main Site</span>
      </a>

      <a
        href={getMainSiteUrl('/membership')}
        style={{
          display: 'inline-flex', alignItems: 'center',
          padding: '8px 20px', borderRadius: '9999px',
          fontSize: '0.8rem', fontWeight: 700, fontFamily: FONT, textDecoration: 'none',
          background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
          color: 'white',
          boxShadow: '0 3px 14px rgba(14,165,233,0.42)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(14,165,233,0.55)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 3px 14px rgba(14,165,233,0.42)' }}
      >
        Book Now
      </a>
    </div>
  </nav>
)

export default SubdomainNav
