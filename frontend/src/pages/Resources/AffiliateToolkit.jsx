import React from 'react'
import { HiDownload, HiChartBar, HiGift, HiMail, HiUsers, HiArrowTrendingUp } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const AffiliateToolkit = () => {
  const materials = [
    { title: 'Email Templates', desc: 'Ready-to-use email copies for promotions', icon: HiMail },
    { title: 'Social Media Posts', desc: 'Instagram, Facebook, and TikTok content', icon: HiUsers },
    { title: 'Banner Ads', desc: '300x250, 728x90, and custom sizes', icon: HiDownload },
    { title: 'Landing Pages', desc: 'Custom pages for your affiliate links', icon: HiArrowTrendingUp },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Affiliate Toolkit</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Everything you need to promote Forever Young Tours and earn commissions
          </p>
        </div>
      </section>

      {/* MARKETING MATERIALS */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#0c1f32' }}>Marketing Materials</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {materials.map((mat, idx) => {
              const IconComponent = mat.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all">
                  <IconComponent size={32} style={{ color: '#000000', marginBottom: '16px' }} />
                  <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>{mat.title}</h3>
                  <p style={{ color: '#666', marginBottom: '16px', fontSize: '0.95rem' }}>{mat.desc}</p>
                  <button style={{ width: '100%', padding: '10px 16px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#0369a1'} onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}>
                    Download
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TRACKING & RESOURCES */}
      <section className="py-16 px-4" style={{ background: '#fff' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card p-8 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all">
            <HiChartBar size={32} style={{ color: '#f97316', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32' }}>Commission Tracking</h3>
            <p style={{ color: '#555', marginBottom: '16px', lineHeight: '1.6' }}>Access your personalized affiliate dashboard to track clicks, conversions, and earnings in real-time.</p>
            <button style={{ padding: '10px 24px', background: 'linear-gradient(135deg, #ff6b6b, #ee5a6f)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Access Dashboard
            </button>
          </div>
          <div className="card p-8 bg-orange-50 rounded-2xl shadow hover:shadow-lg transition-all">
            <HiGift size={32} style={{ color: '#f97316', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32' }}>Promotional Resources</h3>
            <ul style={{ color: '#555', lineHeight: '2', fontSize: '0.95rem', listStyle: 'none', padding: 0 }}>
              <li style={{ display: 'flex', gap: '8px' }}><HiDownload size={16} style={{ color: '#f97316', flexShrink: 0, marginTop: '2px' }} /> <span>Commission rates and structures</span></li>
              <li style={{ display: 'flex', gap: '8px' }}><HiDownload size={16} style={{ color: '#f97316', flexShrink: 0, marginTop: '2px' }} /> <span>Promoted tours and seasonal offers</span></li>
              <li style={{ display: 'flex', gap: '8px' }}><HiDownload size={16} style={{ color: '#f97316', flexShrink: 0, marginTop: '2px' }} /> <span>Marketing best practices guide</span></li>
              <li style={{ display: 'flex', gap: '8px' }}><HiDownload size={16} style={{ color: '#f97316', flexShrink: 0, marginTop: '2px' }} /> <span>Dedicated affiliate support</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Start Earning Today</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Join our affiliate program and earn generous commissions on every booking.</p>
          <a href="#join-affiliate" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiArrowTrendingUp size={22} style={{ color: '#ffffff' }} /> Join Affiliate Program
          </a>
        </div>
      </section>
    </div>
  )
}

export default AffiliateToolkit
