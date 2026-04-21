import React from 'react'
import { HiShieldCheck, HiUser, HiGlobeAlt, HiEye, HiUsers, HiArrowTrendingUp } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Governance = () => {
  const principles = [
    { title: 'Transparency', desc: 'Open communication and clear reporting', icon: HiEye },
    { title: 'Accountability', desc: 'Responsibility for actions and decisions', icon: HiShieldCheck },
    { title: 'Integrity', desc: 'Ethical practices in all operations', icon: HiUser },
    { title: 'Sustainability', desc: 'Long-term value and environmental care', icon: HiGlobeAlt },
    { title: 'Community', desc: 'Stakeholder engagement and benefit-sharing', icon: HiUsers },
    { title: 'Growth', desc: 'Continuous improvement and innovation', icon: HiArrowTrendingUp },
  ]

  const boardFunctions = [
    { title: 'Strategic Direction', desc: 'Setting vision and long-term business goals' },
    { title: 'Risk Management', desc: 'Identifying and mitigating organizational risks' },
    { title: 'Financial Oversight', desc: 'Ensuring sound financial management and reporting' },
    { title: 'Stakeholder Relations', desc: 'Maintaining trust with investors, partners, and communities' },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Governance & Ethics</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Our commitment to transparent, ethical, and accountable leadership
          </p>
        </div>
      </section>

      {/* CORE PRINCIPLES */}
      <section className="py-20 px-4 animate-fade-in-up">
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Core Principles</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {principles.map((prin, idx) => {
              const IconComponent = prin.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all" style={{ textAlign: 'center' }}>
                  <IconComponent size={32} style={{ color: '#000000', margin: '0 auto 16px', display: 'block' }} />
                  <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>{prin.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>{prin.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BOARD FUNCTIONS */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Board Functions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {boardFunctions.map((func, idx) => (
              <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all">
                <HiUser size={32} style={{ color: '#0369a1', marginBottom: '12px' }} />
                <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>{func.title}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{func.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POLICIES SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#0c1f32' }}>Compliance & Policies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div style={{ padding: '24px', background: '#e0f2fe', borderRadius: '12px', border: '2px solid #0ea5e9' }}>
              <HiShieldCheck size={32} style={{ color: '#0369a1', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Code of Conduct</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>Ethical standards for all employees, partners, and stakeholders</p>
            </div>
            <div style={{ padding: '24px', background: '#fef3c7', borderRadius: '12px', border: '2px solid #f97316' }}>
              <HiEye size={32} style={{ color: '#b45309', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Whistleblower Protection</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>Safe channels for reporting ethical concerns</p>
            </div>
            <div style={{ padding: '24px', background: '#dbeafe', borderRadius: '12px', border: '2px solid #3b82f6' }}>
              <HiUsers size={32} style={{ color: '#1e40af', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Community Rights</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>Fair treatment and benefit-sharing with local communities</p>
            </div>
            <div style={{ padding: '24px', background: '#dcfce7', borderRadius: '12px', border: '2px solid #22c55e' }}>
              <HiGlobeAlt size={32} style={{ color: '#166534', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>Environmental Policy</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>Commitment to sustainable and responsible practices</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Commitment to Excellence</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>We believe in transparent, ethical business practices that benefit all stakeholders.</p>
          <a href="#governance-contact" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiShieldCheck size={22} style={{ color: '#ffffff' }} /> Learn More
          </a>
        </div>
      </section>
    </div>
  )
}

export default Governance
