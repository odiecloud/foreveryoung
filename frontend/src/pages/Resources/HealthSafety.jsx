import React from 'react'
import { Link } from 'react-router-dom'
import { HiHeart, HiShieldCheck, HiCheckCircle, HiSparkles, HiArrowRight, HiPhone, HiExclamationCircle } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
const CARD = { background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s' }
const ICON_BOX = { width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }
const hoverIn = e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }
const hoverOut = e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }

const precautions = [
  { icon: HiSparkles, title: 'Vaccinations', items: ['Yellow Fever (recommended)', 'Malaria prophylaxis', 'Typhoid', 'Hepatitis A & B', 'Routine vaccinations'] },
  { icon: HiHeart,    title: 'Health Tips',  items: ['Drink bottled or filtered water', 'Use insect repellent', 'Avoid street food initially', 'Carry a first-aid kit', 'Get travel insurance'] },
  { icon: HiPhone,    title: 'Emergency Contacts', items: ['Save local emergency numbers', 'Know nearest hospital location', 'Register with your embassy', 'Share itinerary with family', "Keep insurer's hotline handy"] },
]

const safetyGuidelines = [
  'Stay aware of your surroundings',
  'Avoid displays of wealth (jewelry, devices)',
  'Use registered taxis or ride-sharing apps',
  'Keep copies of important documents',
  'Register with your embassy',
  'Trust your instincts',
  'Travel with a buddy when possible',
]

const HealthSafety = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Health%20&%20Safety.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Resources</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Health & Safety</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Important health and safety information for your African adventure.</p>
        <a href="#precautions" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          View Guidelines <HiArrowRight size={16} />
        </a>
      </div>
    </section>

    {/* HEALTH PRECAUTIONS */}
    <section id="precautions" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Before You Go</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Health Precautions</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Prepare properly to stay healthy and safe throughout your journey.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {precautions.map((p, i) => { const Icon = p.icon; return (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start' }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT }}>{p.title}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                {p.items.map((item, j) => (
                  <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <HiCheckCircle size={15} style={{ color: '#22c55e', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', color: '#374151', fontFamily: FONT }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* SAFETY GUIDELINES */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(420px,1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dcfce7', color: '#16a34a', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Stay Safe</span>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Safety Guidelines</h2>
          <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '0.95rem' }}>Follow these guidelines to ensure a safe and enjoyable experience throughout your travels in Africa.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {safetyGuidelines.map((g, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <HiCheckCircle size={16} style={{ color: '#22c55e', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{g}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', padding: '48px', borderRadius: '24px', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <HiShieldCheck size={32} style={{ color: 'white' }} />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'white', marginBottom: '12px', fontFamily: FONT }}>Travel with Confidence</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: '24px', fontSize: '0.9rem' }}>Our experienced guides and 24/7 support team are always available to ensure your safety and wellbeing throughout your journey.</p>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 24px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.88rem', textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
            Contact Our Team <HiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Travel Safe with Forever Young Tours</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Our team ensures your health and safety are the top priority on every journey.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Get in Touch <HiArrowRight size={15} />
          </Link>
          <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Browse Tours
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default HealthSafety
