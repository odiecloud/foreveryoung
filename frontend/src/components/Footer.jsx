import React from 'react'
import { Link } from 'react-router-dom'
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi'
import { Instagram, Linkedin } from 'lucide-react'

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
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>

        {/* TOP ROW — Logo and description on the left, all links horizontally on the right */}
        <div className="footer-grid" style={{ display: 'flex', gap: '36px', padding: '28px 0 18px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {/* Left: Logo + Description */}
          <div className="footer-brand" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px', flex: '0 0 auto' }}>
            <div>
              <img src="/images/FYT_Logo.png" alt="Forever Young Tours" style={{ width: '180px', height: 'auto' }} />
            </div>
            <div style={{ maxWidth: '320px' }}>
              <p style={{ fontSize: '0.9rem', fontWeight: 400, color: TEXT_MUTED, lineHeight: 1.6, margin: 0 }}>Curated global tours, cultural discovery, and premium travel experiences—built for explorers who live bold.</p>
            </div>
          </div>

          {/* Right: All Footer Links Horizontally */}
          <div className="footer-columns" style={{ display: 'flex', gap: '36px', flexWrap: 'nowrap', overflowX: 'auto', flex: '1', justifyContent: 'flex-start' }}>
            <div>
              <ColHeading>Ecosystem</ColHeading>
              <FooterLink to="/solutions/business-opportunities">Business Opportunities</FooterLink>
              <FooterLink to="/solutions/investment">Investment</FooterLink>
              <FooterLink to="/solutions/manufacturing">Manufacturing</FooterLink>
              <FooterLink to="/solutions/trade">Trade</FooterLink>
              <FooterLink to="/solutions/careers">Careers</FooterLink>
            </div>

            <div>
              <ColHeading>Quick Links</ColHeading>
              <FooterLink to="/tours/all">Explore Tours</FooterLink>
              <FooterLink to="/solutions">Solutions</FooterLink>
              <FooterLink to="/travel">Travel Services</FooterLink>
              <FooterLink to="/calendar">Tour Calendar</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
            </div>

            <div>
              <ColHeading>Services</ColHeading>
              <FooterLink to="/tours/all">Group Travel & Tours</FooterLink>
              <FooterLink to="/solutions/technology">Technology Services</FooterLink>
              <FooterLink to="/solutions/business-opportunities">Business Development</FooterLink>
              <FooterLink to="/solutions/investment">Investment Banking</FooterLink>
            </div>

            <div>
              <ColHeading>Legal & More</ColHeading>
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms & Conditions</FooterLink>
              <FooterLink to="/disclaimers">Disclaimers</FooterLink>
              <FooterLink to="/about/governance">Compliance</FooterLink>
            </div>

            <div>
              <ColHeading>Actions</ColHeading>
              <FooterLink to="/membership">Become a Member</FooterLink>
              <FooterLink to="/tours/all">Explore Tours</FooterLink>
              <FooterLink to="/solutions/partnerships">Join as a Partner</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
              <FooterLink to="/membership">Membership</FooterLink>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div style={{ height: '1px', background: DIVIDER }} />

        {/* BOTTOM ROW — Copyright left, Legal links right */}
        <div className="footer-bottom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '20px 0' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <p style={{ color: TEXT_MUTED, fontSize: '0.85rem', margin: '3px 0 0', lineHeight: 1.5 }}>
              Member of the ODIECLOUD²π Ecosystem and Oderson Holdings subsidiaries.
            </p>
            <p style={{ color: TEXT_MUTED, fontSize: '0.85rem', margin: '3px 0 0', lineHeight: 1.5 }}>
              Forever Young Tours is a Registered Trademark and Service Mark of Oderson Holdings Ltd.
            </p>
            <p style={{ color: TEXT_MUTED, fontSize: '0.85rem', margin: '3px 0 0', lineHeight: 1.5 }}>
              © Copyright The UnWilling Affiliate. All Rights Reserved.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', minWidth: '180px' }}>
            <a href="https://www.instagram.com/iforeveryoungtours/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.16)', color: 'white', background: 'rgba(255,255,255,0.06)', transition: 'background 0.2s, transform 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'scale(1.05)' }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'scale(1)' }}>
              <Instagram size={18} />
            </a>
            <a href="https://www.linkedin.com/company/iforeveryoungtours/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.16)', color: 'white', background: 'rgba(255,255,255,0.06)', transition: 'background 0.2s, transform 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'scale(1.05)' }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'scale(1)' }}>
              <Linkedin size={18} />
            </a>
          </div>
          <div className="footer-logo-container" style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ marginTop: '20px' }}>
              <img src="/images/Powered_By_ODIEBOARD.png" alt="Powered by ODIEBOARD" style={{ height: '140px', width: 'auto', opacity: 0.85 }} />
            </div>
          </div>
        </div>

        {/* Responsive Styles */}
        <style>{`
          /* Tablet */
          @media (max-width: 1024px) {
            .footer-columns {
              flex-wrap: wrap !important;
              gap: 24px !important;
              overflow: visible !important;
            }
            .footer-grid { padding: 32px 0 24px !important; }
          }

          /* Mobile ≤ 768px */
          @media (max-width: 768px) {
            .footer-grid {
              flex-direction: column !important;
              gap: 28px !important;
              padding: 32px 0 24px !important;
            }
            .footer-brand {
              width: 100% !important;
              align-items: center !important;
              text-align: center !important;
            }
            .footer-brand p {
              text-align: center !important;
            }
            .footer-columns {
              width: 100% !important;
              flex-wrap: wrap !important;
              gap: 24px !important;
              overflow: visible !important;
              justify-content: flex-start !important;
            }
            .footer-columns > div {
              flex: 1 1 calc(50% - 12px) !important;
              min-width: 140px !important;
            }
            .footer-bottom {
              flex-direction: column !important;
              align-items: center !important;
              text-align: center !important;
              padding: 20px 0 !important;
              gap: 16px !important;
            }
            .footer-bottom > div:first-child {
              min-width: unset !important;
              width: 100% !important;
            }
            .footer-logo-container {
              width: 100% !important;
              justify-content: center !important;
              margin-top: 0 !important;
            }
            .footer-logo-container img {
              height: 160px !important;
            }
          }

          /* Small phones ≤ 480px */
          @media (max-width: 480px) {
            footer > div {
              padding: 0 16px !important;
            }
            .footer-grid {
              padding: 24px 0 20px !important;
            }
            .footer-columns > div {
              flex: 1 1 100% !important;
            }
            .footer-logo-container img {
              height: 140px !important;
            }
          }
        `}</style>

      </div>
    </footer>
  )
}

export default Footer
