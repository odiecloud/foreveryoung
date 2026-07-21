import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiSparkles, HiMapPin, HiCurrencyDollar, HiArrowRight, HiCheckCircle, HiClock, HiUsers } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const steps = [
  { icon: HiMapPin,         title: 'Choose Your Destination', desc: 'Select from our curated list of destinations across Africa and beyond.' },
  { icon: HiClock,          title: 'Set Your Duration',        desc: 'Pick the perfect trip length — from a quick 3-day escape to a 21-day grand tour.' },
  { icon: HiSparkles,       title: 'Select Your Style',        desc: 'Adventure, cultural, luxury, or budget — we tailor to your travel personality.' },
  { icon: HiCurrencyDollar, title: 'Define Your Budget',       desc: 'We craft the best possible experience within your budget, no compromises.' },
  { icon: HiUsers,          title: 'Choose Group Size',        desc: 'Solo, couple, family, or group — we design for every configuration.' },
  { icon: HiCheckCircle,    title: 'We Build Your Itinerary',  desc: 'Our experts craft a bespoke day-by-day itinerary just for you.' },
]

const [form, setForm] = [
  { destination: '', duration: '', style: '', budget: '' },
  () => {}
]

const CustomTours = () => {
  const [formData, setFormData] = useState({ destination: '', duration: '', style: '', budget: '' })

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/vernon-raineil-cenzon-pbNPrCKA8ls-unsplash.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Bespoke Travel
          </span>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Custom Tours</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>
            Design your perfect itinerary — we build a bespoke journey tailored entirely to you.
          </p>
          <a href="#builder" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Start Building <HiArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>The Process</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>How It Works</h2>
            <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Six simple steps to your perfect custom journey.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={i} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={20} style={{ color: '#0369a1' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#0ea5e9', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>Step {i + 1}</div>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{step.title}</h3>
                    <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.62 }}>{step.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BUILDER */}
      <section id="builder" style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Build Your Tour</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Itinerary Builder</h2>
            <p style={{ color: '#587089', fontSize: '1rem', maxWidth: '460px', margin: '0 auto', lineHeight: 1.65 }}>Tell us your preferences and we'll craft the perfect journey.</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '40px', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              {[
                { label: 'Destination', key: 'destination', options: ['Choose a country...', 'Rwanda', 'Kenya', 'Ghana', 'Morocco', 'Tanzania', 'South Africa', 'Uganda', 'Nigeria', 'Egypt'] },
                { label: 'Trip Duration', key: 'duration', options: ['Select duration...', '3–5 days', '6–10 days', '10–14 days', '14+ days'] },
                { label: 'Travel Style', key: 'style', options: ['Select style...', 'Adventure', 'Cultural', 'Luxury', 'Budget', 'Family'] },
                { label: 'Budget Range', key: 'budget', options: ['Select budget...', '$1,000 – $2,500', '$2,500 – $5,000', '$5,000 – $10,000', '$10,000+'] },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ display: 'block', marginBottom: '6px', fontWeight: 700, fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: FONT }}>{field.label}</label>
                  <select
                    value={formData[field.key]}
                    onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.88rem', fontFamily: FONT, outline: 'none', cursor: 'pointer' }}>
                    {field.options.map(o => <option key={o} value={o} style={{ color: '#0c1f32', background: 'white' }}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.2)' }}>
              Build My Itinerary <HiArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Prefer to Talk to an Expert?</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
            Our travel specialists are ready to design your dream journey from scratch.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
              Speak to a Specialist <HiArrowRight size={15} />
            </Link>
            <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Become a Member
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CustomTours
