import React from 'react'
import { HiUsers, HiAcademicCap, HiShieldCheck, HiLightBulb, HiSparkles } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Leadership = () => {
  const leaders = [
    { name: 'John Kimani', role: 'Founder & CEO', expertise: 'Tourism Strategy & African Markets' },
    { name: 'Sarah Okonkwo', role: 'Chief Experience Officer', expertise: 'Destination Curation & Cultural Integration' },
    { name: 'David Mutua', role: 'CTO', expertise: 'Technology Architecture & Platform Innovation' },
    { name: 'Zara Nyembe', role: 'Chief Operating Officer', expertise: 'Operations & Sustainability' },
  ]

  const advisors = [
    { title: 'Tourism Development Expert', icon: HiSparkles },
    { title: 'Sustainable Finance Advisor', icon: HiShieldCheck },
    { title: 'Digital Innovation Consultant', icon: HiLightBulb },
    { title: 'Community Development Lead', icon: HiUsers },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Leadership Team</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Visionary leaders dedicated to transforming African travel
          </p>
        </div>
      </section>

      {/* EXECUTIVE TEAM */}
      <section className="py-20 px-4 animate-fade-in-up">
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Executive Team</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '28px' }}>
            {leaders.map((leader, idx) => (
              <div key={idx} className="card p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all text-center">
                <div style={{
                  width: '100px',
                  height: '100px',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  borderRadius: '50%',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  color: 'white',
                  fontWeight: 'bold'
                }}>
                  {leader.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ fontWeight: 'bold', margin: '0 0 4px', color: '#0c1f32', fontSize: '1.2rem' }}>{leader.name}</h3>
                <p style={{ color: '#0ea5e9', fontWeight: 600, margin: '0 0 8px' }}>{leader.role}</p>
                <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>{leader.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVISORY BOARD */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Advisory Board</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {advisors.map((advisor, idx) => {
              const IconComponent = advisor.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all" style={{ textAlign: 'center' }}>
                  <IconComponent size={36} style={{ color: '#0369a1', margin: '0 auto 16px', display: 'block' }} />
                  <p style={{ color: '#0c1f32', fontWeight: 600, fontSize: '1rem' }}>{advisor.title}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Join Our Team</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Help us shape the future of African travel experiences.</p>
          <a href="/about/careers" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiUsers size={22} style={{ color: '#ffffff' }} /> View Open Positions
          </a>
        </div>
      </section>
    </div>
  )
}

export default Leadership
