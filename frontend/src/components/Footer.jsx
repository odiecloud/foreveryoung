import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="text-white" style={{
      background: 'linear-gradient(to bottom, #0d2438, #081827)',
      padding: '3rem 0 1.5rem',
      fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <div className="max-w-7xl mx-auto px-6">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* FOOTER BRAND SECTION */}
          <div>
            <div className="flex flex-col items-center gap-4 mb-6">
              <img
                src="/images/FYT_Logo.png"
                alt="Forever Young Tours"
                style={{
                  width: '7rem',
                  height: 'auto',
                  flexShrink: 0
                }}
              />
            </div>
            <p className="text-gray-300 leading-relaxed mb-4 text-center" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 400, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Curated global tours, cultural discovery, and premium travel experiences—built for explorers who live bold.</p>
          </div>

          {/* ECOSYSTEM */}
          <div>
            <h4 className="text-white mb-6 uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '12px', fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Ecosystem</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Business Opportunities</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Technology Partnerships</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Channel Partner Network</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Internship Network</Link></li>
            </ul>
          </div>

          {/* CORE SERVICES */}
          <div>
            <h4 className="text-white mb-6 uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '12px', fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Core Services</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Group Travel & Tours</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Technology Services</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Business Development</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Investment Banking</Link></li>
            </ul>
          </div>

          {/* LEGAL & MORE */}
          <div>
            <h4 className="text-white mb-6 uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '12px', fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Legal & More</h4>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Terms & Conditions</Link></li>
              <li><Link to="/disclaimers" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Disclaimers</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Compliance</a></li>
            </ul>
          </div>

          {/* ACTIONS */}
          <div>
            <h4 className="text-white mb-6 uppercase tracking-wide" style={{ fontWeight: 800, fontSize: '12px', fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Actions</h4>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Become a Member</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Explore Tours</Link></li>
              <li><Link to="/disclaimers" className="text-gray-400 hover:text-sky-300 transition" style={{ fontSize: 'clamp(0.95rem, 1vw, 1.05rem)', fontWeight: 500, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>Join as a Partner</Link></li>
            </ul>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-blue-100/78 m-0 mb-2" style={{ fontSize: 'clamp(0.75rem, 0.8vw, 0.85rem)', fontWeight: 600, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", whiteSpace: 'normal', lineHeight: '1.4' }}>
                All Oderson Holdings subsidiaries are Members of the ODIECLOUD²π Ecosystem.
              </p>
              <p className="text-blue-100/78 m-0 mb-3" style={{ fontSize: 'clamp(0.75rem, 0.8vw, 0.85rem)', fontWeight: 400, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", whiteSpace: 'normal', lineHeight: '1.4' }}>
                ODIECLOUD²π, ODIEBOARD, Oπ, ODIEXA, and AUREX are Registered Trademark and Service Marks of Oderson Holdings Ltd.
              </p>
              <p className="text-blue-100/78 m-0" style={{ fontSize: 'clamp(0.75rem, 0.8vw, 0.85rem)', fontWeight: 400, fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", lineHeight: '1.4' }}>
                © Copyright Forever Young Tours. All Rights Reserved.
              </p>
            </div>
            <div className="text-blue-100/78 md:text-right flex flex-col justify-center items-center md:items-end">
              <img
                src="/images/Powered_By_ODIEBOARD.png"
                alt="Powered by ODIEBOARD"
                style={{
                  height: '150px',
                  width: 'auto',
                  marginTop: '0.5rem'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
