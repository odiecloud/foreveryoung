import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiSparkles, HiCheckCircle, HiBolt, HiStar, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
const CARD = { background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', transition: 'all 0.25s' }
const ICON_BOX = { width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }
const hoverIn = e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }
const hoverOut = e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }

const lists = {
  general:   ['Passport and travel documents', 'Travel insurance documents', 'Airline tickets', 'Hotel confirmations', 'Credit cards and cash', 'Phone and chargers', 'Medications and first-aid kit', 'Toiletries and personal care', 'Clothing (weather-appropriate)', 'Comfortable walking shoes', 'Sunscreen and hat', 'Camera and extra memory'],
  adventure: ['Good walking shoes', 'Moisture-wicking clothes', 'Lightweight rain jacket', 'Sun protection', 'Insect repellent', 'Small backpack/day pack', 'Water bottle', 'Hiking socks', 'Lightweight layers', 'Quick-dry towel'],
  luxury:    ['Formal dinner attire', 'Smart casual outfits', 'Designer sunglasses', 'Quality cosmetics', 'Luxury skincare', 'Nice shoes for dining', 'Dress watch or jewelry', 'Premium toiletries', 'Designer bags'],
}

const categories = [
  { id: 'general',   label: 'General Trip',   icon: HiSparkles, desc: 'Essential items for any trip.' },
  { id: 'adventure', label: 'Adventure Trip',  icon: HiBolt,     desc: 'Gear up for the outdoors.' },
  { id: 'luxury',    label: 'Luxury Trip',     icon: HiStar,     desc: 'Travel in style and comfort.' },
]

const PackingLists = () => {
  const [selected, setSelected] = useState('general')

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Packing%20Lists.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Resources</span>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Packing Lists</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Don't forget anything — use our personalized packing lists for different trip types.</p>
          <a href="#lists" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            View Lists <HiArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* CATEGORY SELECTOR */}
      <section id="lists" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Choose Your Trip</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Select Your Packing List</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Pick the list that matches your travel style.</p>
          </div>

          {/* Category cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '20px', marginBottom: '48px' }}>
            {categories.map(cat => { const Icon = cat.icon; return (
              <button key={cat.id} onClick={() => setSelected(cat.id)}
                style={{ ...CARD, display: 'flex', gap: '16px', alignItems: 'flex-start', cursor: 'pointer', border: selected === cat.id ? '2px solid #0ea5e9' : '2px solid rgba(14,165,233,0.12)', background: selected === cat.id ? 'linear-gradient(135deg,rgba(14,165,233,0.06),rgba(3,105,161,0.04))' : 'white', textAlign: 'left' }}
                onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                <div style={{ ...ICON_BOX, background: selected === cat.id ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : 'linear-gradient(135deg,#e0f2fe,#bae6fd)' }}>
                  <Icon size={22} style={{ color: selected === cat.id ? 'white' : '#0369a1' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '4px', fontFamily: FONT }}>{cat.label}</h3>
                  <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.55 }}>{cat.desc}</p>
                </div>
              </button>
            )})}
          </div>

          {/* Packing items */}
          <div style={{ background: 'white', borderRadius: '24px', padding: '36px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '24px', fontFamily: FONT }}>
              {categories.find(c => c.id === selected)?.label} Checklist
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '12px' }}>
              {lists[selected].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '12px 14px', background: '#f0f9ff', borderRadius: '12px', border: '1px solid rgba(14,165,233,0.15)' }}>
                  <HiCheckCircle size={16} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500, fontFamily: FONT }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Pack?</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Download your customized packing list for easy reference before and during your trip.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
              Browse Tours <HiArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PackingLists
