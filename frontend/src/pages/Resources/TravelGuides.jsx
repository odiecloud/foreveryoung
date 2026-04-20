import React from 'react'
import { HiBookOpen, HiMap, HiSparkles, HiCompass, HiDownload, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const TravelGuides = () => {
  const guides = [
    { country: 'Rwanda', highlights: 'Gorillas, Volcanoes, Lakes', best: 'Year-round', icon: HiSparkles },
    { country: 'Kenya', highlights: 'Safari, Wildlife, Coast', best: 'July-September', icon: HiCompass },
    { country: 'Ghana', highlights: 'Culture, History, Beaches', best: 'December-March', icon: HiBookOpen },
    { country: 'Morocco', highlights: 'Deserts, Mountains, Medinas', best: 'October-April', icon: HiMap },
    { country: 'Tanzania', highlights: 'Kilimanjaro, Zanzibar, Safari', best: 'June-October', icon: HiSparkles },
    { country: 'Ethiopia', highlights: 'Lalibela, Addis Ababa, Danakil', best: 'October-March', icon: HiBookOpen },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Travel Guides</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Comprehensive destination guides to help you make the most of your trip
          </p>
        </div>
      </section>

      {/* GUIDES GRID */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {guides.map((guide, idx) => {
              const IconComponent = guide.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
                  <IconComponent size={36} style={{ color: '#000000', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32' }}>{guide.country}</h3>
                  <div style={{ color: '#555', lineHeight: '2', marginBottom: '16px' }}>
                    <p style={{ marginBottom: '8px' }}><strong>Highlights:</strong> {guide.highlights}</p>
                    <p><strong>Best Time:</strong> {guide.best}</p>
                  </div>
                  <button style={{ width: '100%', padding: '10px 16px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#0369a1'} onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}>
                    Read Guide
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* GUIDE CONTENTS SECTION */}
      <section className="py-16 px-4" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(3, 105, 161, 0.08) 100%)', borderRadius: '16px', border: '2px solid rgba(14, 165, 233, 0.2)' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '20px', color: '#0c1f32' }}>What's Inside Each Guide</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', color: '#555', lineHeight: '1.8' }}>
              <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>✓</span> <span>Overview and quick facts</span></div>
              <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>✓</span> <span>Getting around (transportation)</span></div>
              <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>✓</span> <span>Where to stay and eat</span></div>
              <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>✓</span> <span>Top attractions and activities</span></div>
              <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>✓</span> <span>Local customs and culture</span></div>
              <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>✓</span> <span>Safety and health information</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Download Your Guide Today</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Select a destination and start planning your African adventure.</p>
          <a href="#guides" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiDownload size={22} style={{ color: '#ffffff' }} /> Explore Guides
          </a>
        </div>
      </section>
    </div>
  )
}

export default TravelGuides
