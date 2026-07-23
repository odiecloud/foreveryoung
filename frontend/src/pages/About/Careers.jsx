import React from 'react'
import { HiBriefcase, HiUsers, HiPaperAirplane, HiArrowRight, HiSparkles, HiBolt } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Careers = () => {
  const whyJoin = [
    { title: 'Global Impact', desc: 'Help shape tourism across Africa and beyond', icon: HiSparkles },
    { title: 'Growth Opportunities', desc: 'Career development with industry leaders', icon: HiBolt },
    { title: 'Inclusive Culture', desc: 'Diverse team with shared mission', icon: HiUsers },
    { title: 'Competitive Benefits', desc: 'Competitive salaries and comprehensive benefits', icon: HiBriefcase },
  ]

  const openPositions = [
    { title: 'Tour Operations Manager', location: 'Nairobi, Kenya', dept: 'Operations' },
    { title: 'Customer Experience Specialist', location: 'Accra, Ghana', dept: 'Support' },
    { title: 'Senior Software Engineer', location: 'Remote', dept: 'Technology' },
    { title: 'Head of Marketing', location: 'Johannesburg, SA', dept: 'Marketing' },
    { title: 'Community Relations Officer', location: 'Lusaka, Zambia', dept: 'Community' },
    { title: 'Data Analytics Manager', location: 'Remote', dept: 'Analytics' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/Join%20Our%20Team.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12,74,110,0.42), rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Join Our Team</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '620px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Help us transform African travel and create meaningful impact through bold ideas and world-class execution.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Why Join Us</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Forever Young</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto', lineHeight: 1.65 }}>
              Work in a performance-driven environment where travel, entrepreneurship, and community impact come together.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
            {whyJoin.map((reason, idx) => {
              const IconComponent = reason.icon
              return (
                <div key={idx} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', textAlign: 'center' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <IconComponent size={22} style={{ color: '#0369a1' }} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{reason.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{reason.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Open Roles</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Current opportunities</h2>
            <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '1rem' }}>
              Explore roles across operations, technology, support, marketing, and community engagement.
            </p>
            <div style={{ display: 'grid', gap: '16px' }}>
              {openPositions.map((pos, idx) => (
                <a key={idx} href="#apply" style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '16px', background: 'white', borderRadius: '18px', padding: '18px 20px', border: '1px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', textDecoration: 'none' }}>
                  <div>
                    <h3 style={{ fontWeight: 800, color: '#0c1f32', margin: '0 0 4px', fontSize: '1rem' }}>{pos.title}</h3>
                    <p style={{ color: '#587089', fontSize: '0.875rem', margin: 0 }}>{pos.location} • {pos.dept}</p>
                  </div>
                  <HiArrowRight size={18} style={{ color: '#0369a1', flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', color: 'white', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <HiBriefcase size={32} style={{ color: 'white' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '12px', fontFamily: FONT }}>Applications open</h3>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.65, marginBottom: '28px', fontSize: '0.95rem' }}>
              We're actively recruiting talented individuals who are passionate about travel, technology, and making a difference in African communities.
            </p>
            <a href="#apply-form" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.2)' }}>
              Submit Application <HiPaperAirplane size={15} />
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to make an impact?</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            Join a mission-driven team that is reshaping how African travel is experienced and delivered.
          </p>
          <a href="#apply-form" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Apply Now <HiArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default Careers
