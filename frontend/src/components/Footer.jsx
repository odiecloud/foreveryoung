import React from 'react'
import { Link } from 'react-router-dom'
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi'
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
const BG = '#0d1f2d'
const DIVIDER = 'rgba(255,255,255,0.08)'
const TEXT_MUTED = 'rgba(255,255,255,0.5)'
const TEXT_LINK = 'rgba(255,255,255,0.65)'
const TEXT_HOVER = '#7dd3fc'
const HEADING = 'rgba(255,255,255,0.95)'

const FooterLink = ({ to, children, external }) => {
  const style = {
    display: 'block',
    color: TEXT_LINK,
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontFamily: FONT,
    fontWeight: 400,
    lineHeight: 1.5,
    marginBottom: '8px',
    transition: 'color 0.15s'
  }
  if (external) return (
    <a href={to} target="_blank" rel="noopener noreferrer" style={style}
      onMouseEnter={e => e.currentTarget.style.color = TEXT_HOVER}
      onMouseLeave={e => e.currentTarget.style.color = TEXT_LINK}
    >{children}</a>
  )
  return (
    <Link to={to} style={style}
      onMouseEnter={e => e.currentTarget.style.color = TEXT_HOVER}
      onMouseLeave={e => e.currentTarget.style.color = TEXT_LINK}
    >{children}</Link>
  )
}

const ColHeading = ({ children }) => (
  <h4 style={{ color: HEADING, fontSize: '0.95rem', fontWeight: 700, fontFamily: FONT, marginBottom: '16px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
    {children}
  </h4>
)

const Footer = () => {
  return (
    <footer style={{ background: BG, fontFamily: FONT, color: 'white' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>

        {/* TOP ROW — Logo centered with description below */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '12px', padding: '40px 0 32px' }}>
          {/* Brand Logo */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '82px', height: 'auto' }} />
          </div>
          {/* Description */}
          <div style={{ maxWidth: '600px' }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 400, color: TEXT_MUTED, lineHeight: 1.5 }}>Curated global tours, cultural discovery, and premium travel experiences—built for explorers who live bold.</div>
          </div>
        </div>

        {/* DIVIDER */}
        <div style={{ height: '1px', background: DIVIDER }} />

        {/* MAIN COLUMNS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px', padding: '36px 0 32px' }}>

          <div>
            <ColHeading>Ecosystem</ColHeading>
            <FooterLink to="/business-opportunities">Business Opportunities</FooterLink>
            <FooterLink to="/trade">Trade & Commerce</FooterLink>
            <FooterLink to="/careers">Career Opportunities</FooterLink>
            <FooterLink to="/partnerships">partnerships</FooterLink>
          </div>

          {/* Quick Links */}
          <div>
            <ColHeading>Quick Links</ColHeading>
            <FooterLink to="/tours">Explore Tours</FooterLink>
            <FooterLink to="/solutions">Solutions</FooterLink>
            <FooterLink to="/travel">Travel Services</FooterLink>
            <FooterLink to="/calendar">Tour Calendar</FooterLink>
            <FooterLink to="/membership">Become a Member</FooterLink>
            <FooterLink to="/blog">Blog</FooterLink>
            <FooterLink to="/about">About Us</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
          </div>

          {/* Services */}
          <div>
            <ColHeading>Core Services</ColHeading>
            <FooterLink to="/tours">Group Travel & Tours</FooterLink>
            <FooterLink to="/solutions">Technology Services</FooterLink>
            <FooterLink to="/business-opportunities">Business Development</FooterLink>
            <FooterLink to="/investment">Investment Banking</FooterLink>
          </div>

          {/* Legal */}
          <div>
            <ColHeading>Legal & More</ColHeading>
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
            <FooterLink to="/terms">Terms & Conditions</FooterLink>
            <FooterLink to="/disclaimers">Disclaimers</FooterLink>
            <FooterLink to="/disclaimers">Compliance</FooterLink>
          </div> 

          {/* Actions */}
          <div>
            <ColHeading>Actions</ColHeading>
            <FooterLink to="/membership">Become a Member</FooterLink>
            <FooterLink to="/tours">Explore Tours</FooterLink>
            <FooterLink to="/membership">Join as a Partner</FooterLink>
          </div>
        </div>

        {/* DIVIDER */}
        <div style={{ height: '1px', background: DIVIDER }} />

        {/* BOTTOM ROW — Copyright left, Legal links right */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '20px 0' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <p style={{ color: TEXT_MUTED, fontSize: '0.85rem', margin: '3px 0 0', lineHeight: 1.5 }}>
              All Oderson Holdings subsidiaries are Members of the ODIECLOUD²π Ecosystem.
            </p>
            <p style={{ color: TEXT_MUTED, fontSize: '0.85rem', margin: '3px 0 0', lineHeight: 1.5 }}>
              ODIECLOUD²π, ODIEBOARD, Oπ, ODIEXA, and AUREX are Registered Trademark and Service Marks of Oderson Holdings Ltd.
            </p>
            <p style={{ color: TEXT_MUTED, fontSize: '0.85rem', margin: '3px 0 0', lineHeight: 1.5 }}>
              © Copyright Forever Young Tours. All Rights Reserved.
            </p>
          </div>
          <div className="footer-logo-container" style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ marginTop: '20px' }}>
              <img src="/images/Powered_By_ODIEBOARD.png" alt="Powered by ODIEBOARD" style={{ height: '92px', width: 'auto', opacity: 0.85 }} />
            </div>
          </div>
        </div>

        {/* Mobile: Center logo */}
        <style>{`
          @media (max-width: 640px) {
            footer > div > div:last-child {
              flex-direction: column !important;
              align-items: center !important;
              text-align: center !important;
            }
            footer .footer-logo-container {
              width: 100% !important;
              justify-content: center !important;
            }
          }
        `}</style>

      </div>
    </footer>
  )
}

export default Footer
