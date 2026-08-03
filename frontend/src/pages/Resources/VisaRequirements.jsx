import React from 'react'
import { Link } from 'react-router-dom'
import { HiShieldCheck, HiMapPin, HiCheckCircle, HiArrowRight, HiExclamationCircle, HiDocumentText, HiClock, HiCurrencyDollar } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
const CARD = { background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s' }
const ICON_BOX = { width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }
const hoverIn = e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }
const hoverOut = e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }

const visaData = [
  { country: 'Rwanda',   type: 'Visa on Arrival', days: '90 days', cost: '$50',    img: '/images/Rwanda.jpg' },
  { country: 'Kenya',    type: 'e-Visa Available', days: '90 days', cost: '$51',    img: '/images/Kenya.jpg' },
  { country: 'Ghana',    type: 'Visa Required',    days: '60 days', cost: 'Varies', img: '/images/Ghana.jpg' },
  { country: 'Morocco',  type: 'Visa-Free',        days: '90 days', cost: 'Free',   img: '/images/Morroco.jpg' },
  { country: 'Tanzania', type: 'Visa on Arrival',  days: '90 days', cost: '$50',    img: '/images/tanzania.jpg' },
  { country: 'Ethiopia', type: 'e-Visa Available', days: '30 days', cost: '$50',    img: '/images/ethiopia.jpg' },
]

const requiredDocs = [
  'Valid passport (6+ months validity)',
  'Return ticket',
  'Proof of accommodation',
  'Travel insurance (recommended)',
  'Vaccination certificates (if required)',
]

const VisaRequirements = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Visa%20&%20Entry%20Requirements.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Resources</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Visa & Entry Requirements</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Everything you need to know about visas and entry requirements for African destinations.</p>
        <a href="#visa-info" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          View Requirements <HiArrowRight size={16} />
        </a>
      </div>
    </section>

    {/* WARNING BANNER */}
    <div style={{ background: '#fef3c7', padding: '16px 24px', borderBottom: '1px solid #fde68a' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <HiExclamationCircle size={20} style={{ color: '#d97706', flexShrink: 0 }} />
        <p style={{ color: '#92400e', fontWeight: 600, margin: 0, fontSize: '0.9rem', fontFamily: FONT }}>Entry requirements can change. Always check with your embassy before travel.</p>
      </div>
    </div>

    {/* VISA CARDS */}
    <section id="visa-info" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>By Country</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Visa Requirements by Country</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Quick reference for visa types, duration, and costs.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {visaData.map((v, i) => (
            <div key={i} style={{ ...CARD, flexDirection: 'column', alignItems: 'flex-start', padding: 0, overflow: 'hidden' }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              <div style={{ height: '140px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                <img src={v.img} alt={v.country} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  onError={e => { e.currentTarget.style.display = 'none' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.4) 0%,transparent 60%)' }} />
                <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                  <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700 }}>{v.type}</span>
                </div>
              </div>
              <div style={{ padding: '20px 24px 24px', width: '100%' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>{v.country}</h3>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089' }}>
                    <HiClock size={13} style={{ color: '#0ea5e9' }} />{v.days}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089' }}>
                    <HiCurrencyDollar size={13} style={{ color: '#0ea5e9' }} />{v.cost}
                  </span>
                </div>
                <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
                  Get Help <HiArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* REQUIRED DOCUMENTS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(420px,1fr))', gap: '40px', alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>Documents</span>
          <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '20px' }}>Required Documents</h2>
          <p style={{ color: '#587089', lineHeight: 1.75, marginBottom: '24px', fontSize: '0.95rem' }}>Make sure you have all the necessary documents before your departure to avoid any issues at the border.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {requiredDocs.map((d, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <HiCheckCircle size={16} style={{ color: '#22c55e', flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 600, fontFamily: FONT }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', padding: '48px', borderRadius: '24px', textAlign: 'center', boxShadow: '0 20px 50px rgba(14,165,233,0.2)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <HiShieldCheck size={32} style={{ color: 'white' }} />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'white', marginBottom: '12px', fontFamily: FONT }}>Need Visa Assistance?</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: '24px', fontSize: '0.9rem' }}>Our team can guide you through the visa application process for any African destination, ensuring a smooth and stress-free experience.</p>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 24px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.88rem', textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
            Get Visa Assistance <HiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Start Your Journey?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Our team handles all the paperwork so you can focus on the adventure.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Get Visa Help <HiArrowRight size={15} />
          </Link>
          <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Browse Tours
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default VisaRequirements
