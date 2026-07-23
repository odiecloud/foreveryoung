import React from 'react'
import { HiUsers, HiShieldCheck, HiLightBulb, HiSparkles, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Leadership = () => {
  const leaders = [
    { name: 'John Kimani', role: 'Founder & CEO', expertise: 'Tourism Strategy & African Markets' },
    { name: 'Sarah Okonkwo', role: 'Chief Experience Officer', expertise: 'Destination Curation & Cultural Integration' },
    { name: 'David Mutua', role: 'CTO', expertise: 'Technology Architecture & Platform Innovation' },
    { name: 'Zara Nyembe', role: 'Chief Operating Officer', expertise: 'Operations & Sustainability' },
  ]

  const advisors = [
    { title: 'Tourism Development Expert', icon: HiSparkles },
    { title: 'Sustainable Finance Advisor', icon: HiShieldCheck },
    { title: 'Digital Innovation Consultant', icon: HiLightBulb },
    { title: 'Community Development Lead', icon: HiUsers },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/Leadership%20Team.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12,74,110,0.42), rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Leadership Team</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '620px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Visionary leaders dedicated to transforming African travel through innovation, service, and authenticity.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Executive Team</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Our leaders</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>
              A cross-functional leadership team driving strategy, technology, operations, and curated experiences.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
            {leaders.map((leader, idx) => (
              <div key={idx} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', textAlign: 'center' }}>
                <div style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', borderRadius: '50%', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: 'white', fontWeight: 'bold' }}>
                  {leader.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{leader.name}</h3>
                <p style={{ color: '#0ea5e9', fontWeight: 700, margin: '0 0 8px', fontSize: '0.9rem' }}>{leader.role}</p>
                <p style={{ color: '#587089', fontSize: '0.875rem', lineHeight: 1.62 }}>{leader.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Advisory Board</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Strategic guidance</h2>
            <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '1rem' }}>
              Our advisory network brings perspective from tourism development, sustainability, technology, and community impact to help shape thoughtful growth.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {advisors.map((advisor, idx) => {
                const IconComponent = advisor.icon
                return (
                  <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <IconComponent size={18} style={{ color: '#0369a1' }} />
                    </div>
                    <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 700, fontFamily: FONT }}>{advisor.title}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', color: 'white', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <HiUsers size={32} style={{ color: 'white' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '12px', fontFamily: FONT }}>Join Our Team</h3>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.65, marginBottom: '28px', fontSize: '0.95rem' }}>
              Help us shape the future of African travel experiences with bold ideas, modern execution, and a traveler-first mission.
            </p>
            <a href="/about/careers" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.2)' }}>
              View Open Positions <HiArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Travel with vision</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            Join a leadership culture that values curiosity, community, and unforgettable travel outcomes.
          </p>
          <a href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Get in Touch <HiArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default Leadership
