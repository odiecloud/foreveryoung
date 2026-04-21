import React from 'react'
import { HiArrowTrendingUp, HiUsers, HiGlobeAlt, HiStar, HiAcademicCap, HiBolt, HiShieldCheck } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CompanyOverview = () => {
  const stats = [
    { number: '10,000+', label: 'Happy Travelers', icon: HiUsers },
    { number: '50+', label: 'Partner Businesses', icon: HiArrowTrendingUp },
    { number: '15+', label: 'Destination Countries', icon: HiGlobeAlt },
    { number: '100%', label: 'Satisfaction Rate', icon: HiStar },
  ]

  const values = [
    { title: 'Authentic Experiences', desc: 'Genuine cultural immersion and real connections', icon: HiShieldCheck },
    { title: 'Exceptional Service', desc: 'White-glove service at every touchpoint', icon: HiStar },
    { title: 'Innovation First', desc: 'Cutting-edge technology and creative solutions', icon: HiBolt },
    { title: 'Sustainability', desc: 'Responsible tourism protecting our planet', icon: HiGlobeAlt },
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Who We Are</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Forever Young Tours: Pioneering authentic African travel experiences since 2015
          </p>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon
              return (
                <div key={idx} style={{ textAlign: 'center', padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                  <IconComponent size={32} style={{ color: '#000000', margin: '0 auto 12px', display: 'block' }} />
                  <p style={{ fontSize: '2.2rem', fontWeight: 'black', color: '#0c1f32', margin: '0 0 8px' }}>{stat.number}</p>
                  <p style={{ fontSize: '1rem', color: '#666', fontWeight: 500 }}>{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#0c1f32' }}>Our Story</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555', marginBottom: '16px' }}>
            Forever Young Tours began as a passion project to showcase Africa's incredible destinations and vibrant cultures to the world. What started as small group tours has evolved into a comprehensive travel platform trusted by thousands of adventurers, families, and culture enthusiasts.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555' }}>
            Today, we operate across 15+ countries, partner with 50+ local businesses, and maintain a 100% satisfaction rate. Our commitment to authentic experiences, exceptional service, and sustainable tourism practices has made us the trusted choice for African travel.
          </p>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-16 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#0c1f32' }}>Core Values</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {values.map((val, idx) => {
              const IconComponent = val.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all" style={{ textAlign: 'center' }}>
                  <IconComponent size={32} style={{ color: '#0369a1', margin: '0 auto 16px', display: 'block' }} />
                  <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>{val.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>{val.desc}</p>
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
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Join Our Community</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Discover authentic African travel experiences with Forever Young Tours.</p>
          <a href="/tours" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiArrowTrendingUp size={22} style={{ color: '#ffffff' }} /> Explore Tours
          </a>
        </div>
      </section>
    </div>
  )
}

export default CompanyOverview
