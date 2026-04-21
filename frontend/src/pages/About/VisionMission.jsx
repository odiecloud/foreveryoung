import React from 'react'
import { HiLightBulb, HiUsers, HiGlobeAlt, HiArrowTrendingUp, HiHeart, HiSparkles } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const VisionMission = () => {
  const pillars = [
    { title: 'Cultural Preservation', desc: 'Protect and celebrate African heritage', icon: HiHeart },
    { title: 'Economic Empowerment', desc: 'Create sustainable livelihoods for communities', icon: HiArrowTrendingUp },
    { title: 'Environmental Stewardship', desc: 'Conserve natural ecosystems and biodiversity', icon: HiGlobeAlt },
    { title: 'Personal Growth', desc: 'Transform travelers through authentic experiences', icon: HiLightBulb },
  ]

  const goals2030 = [
    '50,000+ annual travelers across Africa',
    'Partnership with 200+ local businesses',
    'Operations in 25+ African countries',
    'Carbon-neutral travel operations',
    '100 million+ impact on local economies',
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Vision & Mission</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Our commitment to transforming African travel and empowering communities
          </p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-20 px-4 animate-fade-in-up">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* VISION */}
          <div className="card p-8 bg-sky-50 rounded-2xl shadow-lg">
            <HiSparkles size={40} style={{ color: '#0369a1', marginBottom: '16px' }} />
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'black', marginBottom: '12px', color: '#0c1f32' }}>Our Vision</h2>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '1rem' }}>
              To be Africa's most trusted and transformative travel platform, creating meaningful connections between global travelers and authentic African experiences while driving sustainable economic and cultural impact.
            </p>
          </div>

          {/* MISSION */}
          <div className="card p-8 bg-orange-50 rounded-2xl shadow-lg">
            <HiLightBulb size={40} style={{ color: '#f97316', marginBottom: '16px' }} />
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'black', marginBottom: '12px', color: '#0c1f32' }}>Our Mission</h2>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '1rem' }}>
              To curate exceptional, culturally immersive travel experiences that celebrate African diversity, empower local communities, and inspire travelers to become ambassadors for sustainable tourism and cultural appreciation.
            </p>
          </div>
        </div>
      </section>

      {/* STRATEGIC PILLARS */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Four Strategic Pillars</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all" style={{ textAlign: 'center' }}>
                  <IconComponent size={36} style={{ color: '#000000', margin: '0 auto 16px', display: 'block' }} />
                  <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32', fontSize: '1.1rem' }}>{pillar.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>{pillar.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2030 GOALS */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#0c1f32' }}>Forever Young 2030 Goals</h2>
          <div style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)', borderRadius: '16px', border: '2px solid #0ea5e9' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {goals2030.map((goal, idx) => (
                <li key={idx} style={{ padding: '12px 0', borderBottom: idx < goals2030.length - 1 ? '1px solid #ddd' : 'none', display: 'flex', alignItems: 'center', gap: '12px', color: '#0c1f32', fontWeight: 500 }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', background: '#0ea5e9', borderRadius: '50%', flexShrink: 0 }}></span>
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Be Part of Our Mission</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Travel with purpose and help us transform the future of African tourism.</p>
          <a href="/tours" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiArrowTrendingUp size={22} style={{ color: '#ffffff' }} /> Plan Your Journey
          </a>
        </div>
      </section>
    </div>
  )
}

export default VisionMission
