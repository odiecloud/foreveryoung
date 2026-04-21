import React, { useState } from 'react'
import { HiSparkles, HiCheck, HiBolt, HiMusicalNote, HiArrowRight, HiBriefcase } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const PackingLists = () => {
  const [selectedList, setSelectedList] = useState('general')

  const lists = {
    general: ['Passport and travel documents', 'Travel insurance documents', 'Airline tickets', 'Hotel confirmations', 'Credit cards and cash', 'Phone and chargers', 'Medications and first-aid kit', 'Toiletries and personal care', 'Clothing (weather-appropriate)', 'Comfortable walking shoes', 'Sunscreen and hat', 'Camera and extra memory'],
    adventure: ['Good walking shoes', 'Moisture-wicking clothes', 'Lightweight rain jacket', 'Sun protection', 'Insect repellent', 'Small backpack/day pack', 'Water bottle', 'Hiking socks', 'Lightweight layers', 'Quick-dry towel'],
    luxury: ['Formal dinner attire', 'Smart casual outfits', 'Designer sunglasses', 'Quality cosmetics', 'Luxury skincare', 'Nice shoes for dining', 'Dress watch or jewelry', 'Premium toiletries', 'Designer bags'],
  }

  const categories = [
    { id: 'general', label: 'General Trip', icon: HiSparkles },
    { id: 'adventure', label: 'Adventure Trip', icon: HiBolt },
    { id: 'luxury', label: 'Luxury Trip', icon: HiMusicalNote },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Packing Lists</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Don't forget anything! Use our personalized packing lists for different trip types
          </p>
        </div>
      </section>

      {/* CATEGORY BUTTONS */}
      <section className="py-12 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
            {categories.map(cat => {
              const IconComponent = cat.icon
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedList(cat.id)}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    border: '2px solid',
                    borderColor: selectedList === cat.id ? '#0ea5e9' : '#e5e7eb',
                    background: selectedList === cat.id ? 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(3, 105, 161, 0.1))' : '#fff',
                    color: selectedList === cat.id ? '#0c1f32' : '#666',
                    cursor: 'pointer',
                    fontWeight: 600,
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontFamily: FONT
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <IconComponent size={18} style={{ color: '#000000' }} />
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* PACKING LIST */}
      <section className="py-16 px-4" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
            {lists[selectedList].map((item, idx) => (
              <div key={idx} style={{ padding: '14px 16px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #b3e5fc', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <HiCheck size={18} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                <span style={{ color: '#555', fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Ready to Pack?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Download your customized packing list for easy reference before and during your trip.</p>
          <a href="#download-packing" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiBriefcase size={22} style={{ color: '#ffffff' }} /> Download Your List
          </a>
        </div>
      </section>
    </div>
  )
}

export default PackingLists
          