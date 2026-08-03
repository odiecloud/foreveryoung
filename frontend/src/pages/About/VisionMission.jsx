import React from 'react'
import { HiLightBulb, HiGlobeAlt, HiArrowTrendingUp, HiHeart, HiSparkles, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const VisionMission = () => {
  const pillars = [
    { title: 'Cultural Preservation', desc: 'Protect and celebrate African heritage', icon: HiHeart },
    { title: 'Economic Empowerment', desc: 'Create sustainable livelihoods for communities', icon: HiArrowTrendingUp },
    { title: 'Environmental Stewardship', desc: 'Conserve natural ecosystems and biodiversity', icon: HiGlobeAlt },
    { title: 'Personal Growth', desc: 'Transform travelers through authentic experiences', icon: HiLightBulb },
  ]

  const goals2030 = [
    '50,000+ annual travelers across Africa',
    'Partnership with 200+ local businesses',
    'Operations in 25+ African countries',
    'Carbon-neutral travel operations',
    '100 million+ impact on local economies',
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/Vision%20&%20Mission.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12,74,110,0.42), rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Vision & Mission</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '620px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Our commitment to transforming African travel and empowering communities through meaningfully curated experiences.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Our Purpose</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Mission in motion</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto', lineHeight: 1.65 }}>
              We connect global travelers with authentic African experiences while creating measurable social and economic value.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '24px' }}>
            <div style={{ background: 'linear-gradient(135deg,#dbeafe 0%,#eff6ff 100%)', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)' }}>
              <HiSparkles size={34} style={{ color: '#0369a1', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>Our Vision</h3>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>
                To be Africa's most trusted and transformative travel platform, creating meaningful connections between global travelers and authentic African experiences while driving sustainable economic and cultural impact.
              </p>
            </div>

            <div style={{ background: 'linear-gradient(135deg,#fff7ed 0%,#ffedd5 100%)', borderRadius: '24px', padding: '28px', border: '2px solid rgba(249,115,22,0.16)', boxShadow: '0 4px 20px rgba(249,115,22,0.10)' }}>
              <HiLightBulb size={34} style={{ color: '#f97316', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>Our Mission</h3>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>
                To curate exceptional, culturally immersive travel experiences that celebrate African diversity, empower local communities, and inspire travelers to become ambassadors for sustainable tourism and cultural appreciation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Strategic Pillars</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>The foundation of our work</h2>
            <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '1rem' }}>
              Every destination, itinerary, and partnership is guided by the four pillars that shape how we serve communities and travelers alike.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '16px' }}>
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon
                return (
                  <div key={idx} style={{ background: 'white', borderRadius: '20px', padding: '20px', border: '1px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)' }}>
                    <IconComponent size={22} style={{ color: '#0369a1', marginBottom: '10px' }} />
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{pillar.title}</h3>
                    <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.55 }}>{pillar.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', color: 'white', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <HiArrowTrendingUp size={32} style={{ color: 'white' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '12px', fontFamily: FONT }}>Forever Young 2030 Goals</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
              {goals2030.map((goal, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7dd3fc', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.92)', fontWeight: 600 }}>{goal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Be Part of Our Mission</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            Travel with purpose and help us transform the future of African tourism.
          </p>
          <a href="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Plan Your Journey <HiArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default VisionMission
