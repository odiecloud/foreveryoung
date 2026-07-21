import React from 'react'
import { Link } from 'react-router-dom'
import { HiGift, HiUsers, HiDevicePhoneMobile, HiLink, HiChartBar, HiCheckCircle, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
const CARD = { background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s' }
const ICON_BOX = { width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }
const hoverIn = e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }
const hoverOut = e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }

const materials = [
  { icon: HiGift,              title: 'Email Templates',   desc: 'Ready-to-use email copies for promotions, newsletters, and follow-ups.' },
  { icon: HiDevicePhoneMobile, title: 'Social Media Posts',desc: 'Instagram, Facebook, and TikTok content designed to convert.' },
  { icon: HiLink,              title: 'Banner Ads',        desc: '300×250, 728×90, and custom sizes for web placements.' },
  { icon: HiUsers,             title: 'Landing Pages',     desc: 'Custom pages for your affiliate links with high conversion rates.' },
]

const resources = [
  'Commission rates and structures', 'Promoted tours and seasonal offers',
  'Marketing best practices guide', 'Dedicated affiliate support',
  'Monthly performance reports', 'Co-branded campaign assets',
]

const AffiliateToolkit = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Affiliate%20Toolkit.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Forever Young Tours</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Affiliate Toolkit</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Everything you need to promote Forever Young Tours and earn generous commissions.</p>
        <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Join Affiliate Program <HiArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* MARKETING MATERIALS */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Assets</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Marketing Materials</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Download ready-to-use assets to start promoting immediately.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '24px' }}>
          {materials.map((m, i) => { const Icon = m.icon; return (
            <div key={i} style={CARD} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{m.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62, marginBottom: '12px' }}>{m.desc}</p>
                <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 16px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none' }}>
                  Download <HiArrowRight size={12} />
                </Link>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* COMMISSION + RESOURCES */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(420px,1fr))', gap: '32px', alignItems: 'start' }}>
        <div style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={ICON_BOX}><HiChartBar size={22} style={{ color: '#0369a1' }} /></div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '4px', fontFamily: FONT }}>Commission Tracking</h3>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>Access your personalized affiliate dashboard to track clicks, conversions, and earnings in real-time.</p>
            </div>
          </div>
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 24px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
            Access Dashboard <HiArrowRight size={14} />
          </Link>
        </div>
        <div style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={ICON_BOX}><HiGift size={22} style={{ color: '#0369a1' }} /></div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, alignSelf: 'center' }}>Promotional Resources</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
            {resources.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <HiCheckCircle size={16} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Start Earning Today</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Join our affiliate program and earn generous commissions on every booking.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Join Affiliate Program <HiArrowRight size={15} />
          </Link>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default AffiliateToolkit
