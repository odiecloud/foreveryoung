import React from 'react'
import { HiShieldCheck, HiGlobeAlt, HiExclamationCircle, HiCheckCircle, HiMapPin, HiDocument } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const VisaRequirements = () => {
  const visaData = [
    { country: 'Rwanda', type: 'Visa on Arrival', days: '90 days', cost: '$50' },
    { country: 'Kenya', type: 'e-Visa Available', days: '90 days', cost: '$51' },
    { country: 'Ghana', type: 'Visa Required', days: '60 days', cost: 'Varies' },
    { country: 'Morocco', type: 'Visa-Free', days: '90 days', cost: 'Free' },
    { country: 'Tanzania', type: 'Visa on Arrival', days: '90 days', cost: '$50' },
    { country: 'Ethiopia', type: 'e-Visa Available', days: '30 days', cost: '$50' },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Visa & Entry Requirements</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Everything you need to know about visas and entry requirements for African destinations
          </p>
        </div>
      </section>

      {/* WARNING BANNER */}
      <section className="py-6 px-4" style={{ background: '#fff3cd' }}>
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <HiExclamationCircle size={24} style={{ color: '#ff9800', flexShrink: 0 }} />
          <p style={{ color: '#333', fontWeight: '600', margin: 0 }}>Entry requirements can change. Always check with your embassy before travel.</p>
        </div>
      </section>

      {/* VISA CARDS */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visaData.map((visa, idx) => (
            <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-l-4" style={{ borderLeftColor: '#0ea5e9' }}>
              <HiMapPin size={28} style={{ color: '#000000', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32' }}>{visa.country}</h3>
              <div style={{ color: '#555', lineHeight: '1.8', fontSize: '0.95rem' }}>
                <p style={{ marginBottom: '8px' }}><strong>Visa Type:</strong> {visa.type}</p>
                <p style={{ marginBottom: '8px' }}><strong>Duration:</strong> {visa.days}</p>
                <p style={{ marginBottom: '16px' }}><strong>Cost:</strong> {visa.cost}</p>
              </div>
              <button style={{ width: '100%', padding: '10px 16px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#0369a1'} onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}>
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* REQUIRED DOCUMENTS */}
      <section className="py-16 px-4" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.1) 0%, rgba(233, 64, 87, 0.08) 100%)', borderRadius: '16px', border: '2px solid rgba(244, 114, 182, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <HiDocument size={32} style={{ color: '#f472b6' }} />
              <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#0c1f32', margin: 0 }}>Required Documents</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', color: '#555' }}>
              <div style={{ display: 'flex', gap: '10px' }}><HiCheckCircle size={20} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Valid passport (6+ months validity)</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiCheckCircle size={20} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Return ticket</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiCheckCircle size={20} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Proof of accommodation</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiCheckCircle size={20} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Travel insurance (recommended)</span></div>
              <div style={{ display: 'flex', gap: '10px' }}><HiCheckCircle size={20} style={{ color: '#4ade80', flexShrink: 0, marginTop: '2px' }} /> <span>Vaccination certificates (if required)</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Need Visa Assistance?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Our team can help you with the visa application process.</p>
          <a href="#visa-assistance" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiShieldCheck size={22} style={{ color: '#ffffff' }} /> Get Visa Assistance
          </a>
        </div>
      </section>
    </div>
  )
}

export default VisaRequirements
