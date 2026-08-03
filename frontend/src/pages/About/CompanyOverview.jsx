import React from 'react'
import { HiArrowTrendingUp, HiUsers, HiGlobeAlt, HiStar, HiBolt, HiShieldCheck } from 'react-icons/hi2'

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
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/Who%20We%20Are.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12,74,110,0.42), rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Who We Are</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '620px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Pioneering authentic African travel experiences with a deep commitment to quality, culture, and impact.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>What Defines Us</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Core Values</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto', lineHeight: 1.65 }}>
              Every trip is built around trust, memorable journeys, and responsible tourism.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
            {values.map((value, idx) => {
              const IconComponent = value.icon
              return (
                <div key={idx} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', textAlign: 'center' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <IconComponent size={22} style={{ color: '#0369a1' }} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{value.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{value.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Our Story</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>A trusted travel platform with heart</h2>
            <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '16px', fontSize: '1rem' }}>
              Forever Young Tours began as a passion project to showcase Africa's incredible destinations and vibrant cultures to the world. What started as small group tours has grown into a comprehensive travel platform trusted by thousands of adventurers, families, and culture enthusiasts.
            </p>
            <p style={{ color: '#587089', lineHeight: 1.75, fontSize: '1rem' }}>
              Today, we operate across 15+ countries, partner with 50+ local businesses, and maintain a 100% satisfaction rate. Our commitment to authentic experiences, exceptional service, and sustainable tourism practices continues to define the way we travel.
            </p>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', color: 'white', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '16px' }}>
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon
                return (
                  <div key={idx} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '18px', padding: '18px', textAlign: 'center' }}>
                    <IconComponent size={24} style={{ margin: '0 auto 10px', display: 'block' }} />
                    <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>{stat.number}</div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Join Our Community</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            Discover authentic African travel experiences with Forever Young Tours and explore the world with purpose.
          </p>
          <a href="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Explore Tours <HiArrowTrendingUp size={15} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default CompanyOverview
