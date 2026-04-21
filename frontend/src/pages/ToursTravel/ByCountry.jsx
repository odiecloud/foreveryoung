import React from 'react'
import { HiFlag, HiMapPin, HiUsers, HiArrowRight, HiCalendar } from 'react-icons/hi2'
import { HiGlobe } from 'react-icons/hi'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const ByCountry = () => {
  const countries = [
    { name: 'Rwanda', image: 'Rwanda', highlights: 'Gorillas, Volcanoes, Lakes', tours: 12, icon: HiFlag },
    { name: 'Kenya', image: 'Kenya', highlights: 'Safari, Wildlife, Beaches', tours: 18, icon: HiMapPin },
    { name: 'Ghana', image: 'Ghana', highlights: 'Culture, History, Heritage', tours: 10, icon: HiUsers },
    { name: 'Morocco', image: 'Morocco', highlights: 'Deserts, Mountains, Medinas', tours: 15, icon: HiGlobe },
    { name: 'Tanzania', image: 'Tanzania', highlights: 'Kilimanjaro, Zanzibar, Safari', tours: 16, icon: HiMapPin },
    { name: 'Ethiopia', image: 'Ethiopia', highlights: 'Lalibela, Ancient History', tours: 8, icon: HiFlag },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Tours by Country</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Explore dedicated destination experiences with local expertise and authentic insights
          </p>
        </div>
      </section>

      {/* COUNTRIES GRID */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {countries.map((country, idx) => {
              const IconComponent = country.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
                  <IconComponent size={36} style={{ color: '#000000', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0c1f32', marginBottom: '8px' }}>{country.name}</h3>
                  <p style={{ color: '#666', marginBottom: '12px', fontSize: '0.95rem' }}>{country.highlights}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <span style={{ color: '#0369a1', fontWeight: '600', fontSize: '0.9rem' }}>{country.tours} tours available</span>
                  </div>
                  <button 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      width: '100%',
                      padding: '10px 16px', 
                      background: '#0ea5e9', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      cursor: 'pointer', 
                      fontWeight: '600',
                      justifyContent: 'center',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#0369a1'}
                    onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}
                  >
                    Explore <HiArrowRight size={16} style={{ color: '#ffffff' }} />
                  </button>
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
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Ready to Explore?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Select a destination and customize your perfect itinerary today.</p>
          <a href="/tours/all" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiCalendar size={22} style={{ color: '#ffffff' }} /> View All Departures
          </a>
        </div>
      </section>
    </div>
  )
}

export default ByCountry
