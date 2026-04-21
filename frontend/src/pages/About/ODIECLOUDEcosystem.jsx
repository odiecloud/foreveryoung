import React from 'react'
import { HiBolt, HiMapPin, HiRocketLaunch, HiLink, HiChartBar } from 'react-icons/hi2'
import { HiDatabase } from 'react-icons/hi'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const ODIECLOUDEcosystem = () => {
  const components = [
    {
      title: 'ODIETECH',
      icon: HiDatabase,
      desc: 'Our technology backbone providing seamless integrations, real-time data analytics, and enterprise-grade infrastructure for travel operations.',
    },
    {
      title: 'ODIEXA',
      icon: HiBolt,
      desc: 'Experience architecture platform designing immersive human-centered journeys that transform travelers through authentic cultural connections.',
    },
    {
      title: 'ODIE TRAVEL',
      icon: HiMapPin,
      desc: 'Comprehensive travel management system connecting destinations, accommodations, guides, and experiences into seamless itineraries.',
    },
    {
      title: 'ODIE VENTURES',
      icon: HiRocketLaunch,
      desc: 'Investment and entrepreneurship arm supporting travel startups, local guides, and sustainable tourism initiatives across Africa.',
    },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>ODIECLOUD²π Ecosystem</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Integrated platform transforming travel experiences through technology, innovation, and entrepreneurship
          </p>
        </div>
      </section>

      {/* ECOSYSTEM COMPONENTS */}
      <section className="py-20 px-4 animate-fade-in-up">
        <div className="max-w-5xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {components.map((comp, idx) => {
              const IconComponent = comp.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all border-2 border-sky-100">
                  <IconComponent size={36} style={{ color: '#0ea5e9', marginBottom: '16px' }} />
                  <h3 style={{ fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32', fontSize: '1.2rem' }}>{comp.title}</h3>
                  <p style={{ color: '#666', lineHeight: '1.6', fontSize: '0.95rem' }}>{comp.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* INTEGRATION */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Forever Young Tours Integration</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div style={{ padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <HiChartBar size={32} style={{ color: '#000000', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Data & Analytics</h4>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>Real-time insights into traveler behavior, tour performance, and market trends</p>
            </div>
            <div style={{ padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <HiLink size={32} style={{ color: '#000000', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Seamless Connectivity</h4>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>Integrated bookings, payments, communications across all tour platforms</p>
            </div>
            <div style={{ padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <HiRocketLaunch size={32} style={{ color: '#000000', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Innovation Labs</h4>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>Cutting-edge features, AI-powered recommendations, and emerging tech integration</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Experience the Ecosystem</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Discover how ODIECLOUD²π technology powers unforgettable travel experiences.</p>
          <a href="/tours" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiRocketLaunch size={22} style={{ color: '#ffffff' }} /> Explore Tours
          </a>
        </div>
      </section>
    </div>
  )
}

export default ODIECLOUDEcosystem
