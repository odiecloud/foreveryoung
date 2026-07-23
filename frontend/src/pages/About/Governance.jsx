import React from 'react'
import { HiShieldCheck, HiUser, HiGlobeAlt, HiEye, HiUsers, HiArrowTrendingUp, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Governance = () => {
  const principles = [
    { title: 'Transparency', desc: 'Open communication and clear reporting', icon: HiEye },
    { title: 'Accountability', desc: 'Responsibility for actions and decisions', icon: HiShieldCheck },
    { title: 'Integrity', desc: 'Ethical practices in all operations', icon: HiUser },
    { title: 'Sustainability', desc: 'Long-term value and environmental care', icon: HiGlobeAlt },
    { title: 'Community', desc: 'Stakeholder engagement and benefit-sharing', icon: HiUsers },
    { title: 'Growth', desc: 'Continuous improvement and innovation', icon: HiArrowTrendingUp },
  ]

  const boardFunctions = [
    { title: 'Strategic Direction', desc: 'Setting vision and long-term business goals' },
    { title: 'Risk Management', desc: 'Identifying and mitigating organizational risks' },
    { title: 'Financial Oversight', desc: 'Ensuring sound financial management and reporting' },
    { title: 'Stakeholder Relations', desc: 'Maintaining trust with investors, partners, and communities' },
  ]

  const policyCards = [
    { title: 'Code of Conduct', desc: 'Ethical standards for all employees, partners, and stakeholders', icon: HiShieldCheck, bg: '#e0f2fe', accent: '#0ea5e9' },
    { title: 'Whistleblower Protection', desc: 'Safe channels for reporting ethical concerns', icon: HiEye, bg: '#fef3c7', accent: '#f97316' },
    { title: 'Community Rights', desc: 'Fair treatment and benefit-sharing with local communities', icon: HiUsers, bg: '#dbeafe', accent: '#3b82f6' },
    { title: 'Environmental Policy', desc: 'Commitment to sustainable and responsible practices', icon: HiGlobeAlt, bg: '#dcfce7', accent: '#22c55e' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/Governance%20&%20Ethics.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12,74,110,0.42), rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Governance & Ethics</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '620px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Our commitment to transparent, ethical, and accountable leadership across every market we serve.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Core Principles</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>How we lead</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto', lineHeight: 1.65 }}>
              Integrity, responsibility, and long-term stewardship are woven into every operational decision.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
            {principles.map((principle, idx) => {
              const IconComponent = principle.icon
              return (
                <div key={idx} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', textAlign: 'center' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <IconComponent size={22} style={{ color: '#0369a1' }} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{principle.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{principle.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Board Functions</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Oversight that protects value</h2>
            <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '1rem' }}>
              Our governance model ensures clear accountability, disciplined risk management, and sustained stakeholder confidence.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {boardFunctions.map((func, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <HiUser size={18} style={{ color: '#0369a1' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', color: '#0c1f32', fontWeight: 800 }}>{func.title}</div>
                    <div style={{ fontSize: '0.82rem', color: '#587089' }}>{func.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', color: 'white', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <HiShieldCheck size={32} style={{ color: 'white' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '12px', fontFamily: FONT }}>Compliance & Policies</h3>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.65, marginBottom: '28px', fontSize: '0.95rem' }}>
              We uphold responsible practice across all areas of the business, from ethical conduct to community rights and environmental stewardship.
            </p>
            <a href="#governance-contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.2)' }}>
              Learn More <HiArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
            {policyCards.map((card, idx) => {
              const IconComponent = card.icon
              return (
                <div key={idx} style={{ background: card.bg, borderRadius: '24px', padding: '28px', border: `2px solid ${card.accent}`, boxShadow: '0 4px 20px rgba(14,165,233,0.07)' }}>
                  <IconComponent size={22} style={{ color: card.accent, marginBottom: '10px' }} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{card.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{card.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Commitment to excellence</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            We believe in transparent, ethical business practices that benefit all stakeholders.
          </p>
          <a href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Contact Us <HiArrowRight size={15} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default Governance
