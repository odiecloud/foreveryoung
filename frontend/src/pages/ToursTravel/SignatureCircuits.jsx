import React from 'react'
import { HiStar, HiMapPin, HiCalendar, HiArrowRight, HiCheckCircle } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const SignatureCircuits = () => {
  const circuits = [
    { title: 'Rwanda in 7 Days', desc: 'Experience the volcanoes, wildlife, and culture of Rwanda', highlights: ['Volcanoes National Park', 'Nyungwe Forest Chimpanzee Trek', 'Lake Kivu Experience', 'Kigali Genocide Memorial'] },
    { title: 'East Africa Grand Tour', desc: 'Multi-country experience across Kenya and Tanzania', highlights: ['Maasai Mara Safari', 'Mount Kilimanjaro Views', 'Zanzibar Beach Escape', 'Cultural Immersion'] },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Signature Circuits</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Premium flagship tours designed for the discerning traveler seeking authentic luxury experiences
          </p>
        </div>
      </section>

      {/* CIRCUITS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          {circuits.map((circuit, idx) => (
            <div key={idx} className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
              <HiStar size={36} style={{ color: '#000000', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px', color: '#0c1f32' }}>{circuit.title}</h3>
              <p style={{ color: '#666', marginBottom: '20px' }}>{circuit.desc}</p>
              <div style={{ marginBottom: '20px' }}>
                {circuit.highlights.map((highlight, i) => (
                  <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px', color: '#555' }}>
                    <HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
              <button style={{
                padding: '12px 25px',
                background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}>
                Book Now <HiArrowRight size={18} style={{ color: '#ffffff' }} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Ready for Your Signature Experience?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Book your premium circuit today and immerse yourself in unforgettable travel.</p>
          <a href="#contact" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            Get Expert Advice <HiArrowRight size={22} style={{ color: '#ffffff' }} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default SignatureCircuits
