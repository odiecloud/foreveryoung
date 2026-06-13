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
  <>
    <style>{`
      .sn-brand-text {
        color: white;
        font-weight: 800;
        font-size: 1rem;
        letter-spacing: -0.015em;
        line-height: 1;
        text-shadow: 0 1px 6px rgba(0,0,0,0.4);
        white-space: nowrap;
        font-family: ${FONT};
      }
      .sn-main-site-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 7px 14px;
        border-radius: 9999px;
        font-size: 0.77rem;
        font-weight: 600;
        font-family: ${FONT};
        text-decoration: none;
        color: rgba(255,255,255,0.86);
        border: 1.5px solid rgba(255,255,255,0.28);
        background: transparent;
        transition: background 0.2s;
        white-space: nowrap;
      }
      .sn-main-site-btn:hover { background: rgba(255,255,255,0.1); }
      .sn-book-btn {
        display: inline-flex;
        align-items: center;
        padding: 8px 20px;
        border-radius: 9999px;
        font-size: 0.8rem;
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
      /* Responsive adjustments for smaller screens */
      @media (max-width: 640px) {
        .sn-brand-text { font-size: 0.9rem; }
      }
      @media (max-width: 480px) {
        .sn-brand-text { font-size: 0.8rem; }
        .sn-main-site-btn { padding: 6px 10px; font-size: 0.7rem; }
        .sn-book-btn { padding: 7px 14px; font-size: 0.72rem; }
      }
      @media (max-width: 420px) {
        .sn-main-site-label { display: none; }
        .sn-main-site-btn { padding: 6px 8px; }
        .sn-book-btn { padding: 7px 12px; font-size: 0.7rem; }
      }
      @media (max-width: 360px) {
        .sn-brand-text { font-size: 0.7rem; }
        .sn-book-btn { padding: 6px 10px; font-size: 0.65rem; }
      }
      @media (max-width: 320px) {
        .sn-brand-text { display: none; }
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
      {/* LEFT — logo + brand name */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', minWidth: 0, flexShrink: 1 }}>
        <img
          src="/images/FYT_Logo.png"
          alt="Forever Young Tours"
          style={{ height: '48px', width: 'auto', objectFit: 'contain', flexShrink: 0 }}
        />
        <span className="sn-brand-text">Forever Young Tours</span>
      </Link>

      {/* RIGHT — main site + book CTA */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, marginLeft: '10px' }}>
        <a href={getMainSiteUrl()} className="sn-main-site-btn">
          <ArrowLeft size={11} />
          <span className="sn-main-site-label">Main Site</span>
        </a>
        <a href={getMainSiteUrl('/membership')} className="sn-book-btn">
          Book Now
        </a>
      </div>
    </nav>
  </>
)

export default SubdomainNav
