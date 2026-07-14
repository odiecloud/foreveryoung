import React from 'react'
import { HiHeart, HiShieldCheck, HiExclamationTriangle, HiCheckCircle, HiSparkles, HiExclamationCircle, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const HealthSafety = () => {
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
          backgroundImage: 'url(/images/Health%20&%20Safety.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(12, 74, 110, 0.5)' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Health & Safety</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Important health and safety information for your African adventure
          </p>
        </div>
      </section>

      {/* HEALTH PRECAUTIONS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#0c1f32' }}>Health Precautions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all">
              <HiSparkles size={32} style={{ color: '#000000', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '16px', color: '#0c1f32' }}>Vaccinations</h3>
              <ul style={{ color: '#555', lineHeight: '2.2', listStyle: 'none', padding: 0 }}>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Yellow Fever (recommended)</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Malaria prophylaxis</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Typhoid</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Hepatitis A & B</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Routine vaccinations</span></li>
              </ul>
            </div>
            <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all">
              <HiHeart size={32} style={{ color: '#000000', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '16px', color: '#0c1f32' }}>Health Tips</h3>
              <ul style={{ color: '#555', lineHeight: '2.2', listStyle: 'none', padding: 0 }}>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Drink bottled or filtered water</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Use insect repellent</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Avoid street food initially</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Carry a first-aid kit</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Get travel insurance</span></li>
              </ul>
            </div>
            <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all">
              <HiShieldCheck size={32} style={{ color: '#000000', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '16px', color: '#0c1f32' }}>Emergency Contacts</h3>
              <ul style={{ color: '#555', lineHeight: '2.2', listStyle: 'none', padding: 0 }}>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Save local emergency numbers</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Know nearest hospital location</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Register with your embassy</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Share itinerary with family</span></li>
                <li style={{ display: 'flex', gap: '8px' }}><HiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Keep insurer's hotline handy</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY GUIDELINES SECTION */}
      <section className="py-16 px-4" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.1) 0%, rgba(34, 197, 94, 0.08) 100%)', borderRadius: '16px', border: '2px solid rgba(74, 222, 128, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <HiShieldCheck size={32} style={{ color: '#22c55e' }} />
              <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#0c1f32', margin: 0 }}>Safety Guidelines</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', color: '#555' }}>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Stay aware of your surroundings</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Avoid displays of wealth (jewelry, devices)</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Use registered taxis or ride-sharing apps</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Keep copies of important documents</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Register with your embassy</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Trust your instincts</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiExclamationTriangle size={20} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} /> <span>Travel with a buddy when possible</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Download Your Health Checklist</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Get a comprehensive health and safety checklist for your trip.</p>
          <a href="#health-checklist" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiArrowRight size={22} style={{ color: '#ffffff' }} /> Download Checklist
          </a>
        </div>
      </section>
    </div>
  )
}

export default HealthSafety
