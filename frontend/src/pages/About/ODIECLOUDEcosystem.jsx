import React from 'react'
import { HiBolt, HiMapPin, HiRocketLaunch, HiLink, HiChartBar, HiArrowRight } from 'react-icons/hi2'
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

  const integration = [
    { title: 'Data & Analytics', desc: 'Real-time insights into traveler behavior, tour performance, and market trends', icon: HiChartBar },
    { title: 'Seamless Connectivity', desc: 'Integrated bookings, payments, and communication across all tour platforms', icon: HiLink },
    { title: 'Innovation Labs', desc: 'Cutting-edge features, AI-powered recommendations, and emerging tech integration', icon: HiRocketLaunch },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/ODIECLOUD²π%20Ecosystem.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12,74,110,0.42), rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>ODIECLOUD²π Ecosystem</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '620px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Integrated platform transforming travel experiences through technology, innovation, and entrepreneurship.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Platform Layers</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>How the ecosystem works</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto', lineHeight: 1.65 }}>
              A connected tech stack that powers travel planning, booking, growth, and partnership delivery across the business.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
            {components.map((comp, idx) => {
              const IconComponent = comp.icon
              return (
                <div key={idx} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
                    <IconComponent size={22} style={{ color: '#0369a1' }} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{comp.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{comp.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Integration</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Forever Young Tours integration</h2>
            <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '1rem' }}>
              The ecosystem brings together insights, operations, and innovation to deliver robust travel experiences and better business outcomes.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {integration.map((item, idx) => {
                const IconComponent = item.icon
                return (
                  <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <IconComponent size={18} style={{ color: '#0369a1' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', color: '#0c1f32', fontWeight: 800 }}>{item.title}</div>
                      <div style={{ fontSize: '0.82rem', color: '#587089' }}>{item.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', color: 'white', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <HiRocketLaunch size={32} style={{ color: 'white' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '12px', fontFamily: FONT }}>Experience the ecosystem</h3>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.65, marginBottom: '28px', fontSize: '0.95rem' }}>
              Discover how ODIECLOUD²π technology powers unforgettable travel experiences and smarter business delivery.
            </p>
            <a href="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.2)' }}>
              Explore Tours <HiArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Build smarter journeys</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            A connected ecosystem designed to deliver better customer experiences and stronger operational performance.
          </p>
          <a href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Contact Us <HiArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default ODIECLOUDEcosystem
