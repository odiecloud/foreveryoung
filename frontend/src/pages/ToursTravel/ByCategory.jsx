import React from 'react'
import { Link } from 'react-router-dom'
import { HiSparkles, HiArrowRight, HiGlobeAlt, HiStar, HiTruck, HiMusicalNote, HiCamera } from 'react-icons/hi2'
import { GiFarmer } from "react-icons/gi";

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const categories = [
  { icon: HiSparkles,    title: 'Adventure',    desc: 'Mountain climbing, hiking, wildlife safari and adrenaline-fuelled experiences.',  count: '24 tours',  link: '/tours?category=adventure_tours' },
  { icon: HiCamera,      title: 'Cultural',     desc: 'Heritage sites, local communities, traditions and immersive cultural encounters.', count: '18 tours',  link: '/tours?category=cultural_tours' },
  { icon: HiGlobeAlt,    title: 'City Breaks',  desc: 'Urban escapes to Africa\'s most vibrant and dynamic capital cities.',              count: '15 tours',  link: '/tours?category=city_break_tours' },
  { icon: GiFarmer,        title: 'Agro-Tourism', desc: 'Farms, gardens, coffee plantations and authentic agricultural experiences.',       count: '12 tours',  link: '/tours?category=agro_tours' },
  { icon: HiMusicalNote, title: 'Cruises',      desc: 'Lake and ocean cruise experiences with stunning scenery and onboard luxury.',      count: '8 tours',   link: '/tours?category=cruises_tours' },
  { icon: HiTruck,       title: 'Rail Tours',   desc: 'Scenic train journeys through breathtaking landscapes across the continent.',      count: '6 tours',   link: '/tours?category=rail_tours' },
  { icon: HiStar,        title: 'Conferences',  desc: 'Professional conference travel with world-class venues and expert coordination.',  count: '10 tours',  link: '/tours?category=conference_tours' },
  { icon: HiSparkles,    title: 'Motorcoach',   desc: 'Comfortable group coach tours with expert guides and curated itineraries.',        count: '20 tours',  link: '/tours?category=motorcoach_tours' },
]

const ByCategory = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{
      paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
      backgroundImage: 'url(/images/hu-chen-0LwfbRtQ-ac-unsplash.jpg)',
      backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
          Forever Young Tours
        </span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Tours by Category</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>
          Find the perfect tour experience that matches your interests and travel style.
        </p>
        <a href="#categories" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Browse Categories <HiArrowRight size={16} />
        </a>
      </div>
    </section>

    {/* CATEGORIES */}
    <section id="categories" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>All Categories</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Explore by Category</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Choose the type of experience that speaks to you.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '24px' }}>
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <div key={i} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', transition: 'all 0.25s', display: 'flex', flexDirection: 'column' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '15px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={24} style={{ color: '#0369a1' }} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', fontFamily: FONT }}>{cat.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62, marginBottom: '12px', flex: 1 }}>{cat.desc}</p>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0ea5e9', marginBottom: '16px' }}>{cat.count}</span>
                <Link to={cat.link} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px 20px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
                  Explore <HiArrowRight size={13} />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Find Your Perfect Adventure</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
          Browse all available tours and book your next journey across Africa.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Browse All Tours <HiArrowRight size={15} />
          </Link>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default ByCategory
