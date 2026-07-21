import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle, HiGlobeAlt } from 'react-icons/hi2'
import { HiUsers, HiSparkles } from 'react-icons/hi'
import { HiCodeBracketSquare, HiBuildingLibrary } from 'react-icons/hi2'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const partnerTypes = [
  {
    icon: HiBuildingLibrary,
    title: 'Tourism Partnerships',
    desc: 'Hotels, airlines, tour operators and travel service providers who share our commitment to exceptional experiences.',
    benefits: ['Co-branded tour packages', 'Revenue sharing model', 'Joint marketing campaigns', 'Preferred supplier status'],
  },
  {
    icon: HiCodeBracketSquare,
    title: 'Tech Partnerships',
    desc: 'ODIETECH integration and digital innovation development to power the future of African travel.',
    benefits: ['API integration access', 'Co-development opportunities', 'Tech ecosystem access', 'Innovation lab participation'],
  },
  {
    icon: HiUsers,
    title: 'NGO & Government',
    desc: 'Community and sustainable development initiatives that create lasting positive impact across Africa.',
    benefits: ['Community tourism programs', 'Sustainable development', 'Cultural preservation', 'Economic empowerment'],
  },
]

const whyPartner = [
  { icon: HiGlobeAlt,  title: 'Global Network',      desc: 'Access a growing network of travelers, entrepreneurs, and businesses across Africa and the diaspora.' },
  { icon: HiSparkles,  title: 'Shared Vision',        desc: 'Mutual growth through shared values — we partner with organizations that believe in Africa\'s potential.' },
  { icon: HiCheckCircle, title: 'Proven Platform',    desc: 'Leverage our established brand, technology, and customer base to amplify your reach.' },
  { icon: HiArrowRight,  title: 'Scalable Growth',    desc: 'Structured partnership tiers that grow with your organization and ambitions.' },
]

const Partnerships = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{
      paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
      backgroundImage: 'url(/images/Strategic%20Partnerships.jpg)',
      backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
          Forever Young Tours
        </span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Strategic Partnerships</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>
          Collaborate with us to expand reach, create lasting value, and build the future of African travel together.
        </p>
        <a href="#partner-types" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Explore Partnerships <HiArrowRight size={16} />
        </a>
      </div>
    </section>

    {/* PARTNER TYPES */}
    <section id="partner-types" style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Partnership Types</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>How We Partner</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Three distinct partnership models designed for different organizations and goals.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '28px' }}>
          {partnerTypes.map((pt, i) => {
            const Icon = pt.icon
            return (
              <div key={i} style={{ background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 100%)', borderRadius: '24px', padding: '36px', boxShadow: '0 10px 40px rgba(14,165,233,0.2)', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(14,165,233,0.3)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(14,165,233,0.2)' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '15px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Icon size={26} style={{ color: 'white' }} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: 'white', marginBottom: '10px', fontFamily: FONT }}>{pt.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: '20px', fontSize: '0.9rem' }}>{pt.desc}</p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '16px' }}>
                  {pt.benefits.map((b, j) => (
                    <div key={j} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                      <HiCheckCircle size={14} style={{ color: '#7dd3fc', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.88)', fontFamily: FONT }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* WHY PARTNER */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Why Us</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Partner With Us</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Access to a growing network of travelers, entrepreneurs, and businesses.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '20px' }}>
          {whyPartner.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} style={{ background: 'white', borderRadius: '24px', padding: '28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: '#0369a1' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{item.title}</h3>
                  <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.62 }}>{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Collaborate?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>
          Tell us about your organization and vision. Let's explore how we can build lasting partnerships together.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Apply for Partnership <HiArrowRight size={15} />
          </Link>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Contact Us
          </Link>
        </div>
      </div>
    </section>

    <OpportunityForm type="Partnership" title="Apply for a Strategic Partnership" />
  </div>
)

export default Partnerships
