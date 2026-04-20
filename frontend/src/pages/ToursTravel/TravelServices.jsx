import React from 'react'
import { HiMapPin, HiPaperAirplane, HiHeart, HiMusic, HiCreditCard, HiGlobe, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const SERVICES = [
  { icon: MapPin,      color: '#0ea5e9', bg: '#e0f2fe', title: 'Visa Assistance',      desc: 'Expert guidance on visa requirements, application support, and document preparation for every African destination.' },
  { icon: Plane,       color: '#10b981', bg: '#dcfce7', title: 'Airport Transfers',    desc: 'Seamless pickup and drop-off with professional, English-speaking drivers. Available 24/7 at all major airports.' },
  { icon: Heart,       color: '#ec4899', bg: '#fce7f3', title: 'Travel Insurance',     desc: 'Comprehensive coverage for medical emergencies, trip cancellation, lost luggage, and adventure activities.' },
  { icon: Music,       color: '#8b5cf6', bg: '#ede9fe', title: 'Concierge Services',   desc: 'Personal VIP support for restaurant bookings, cultural experiences, private guides, and special requests.' },
  { icon: CreditCard,  color: '#d97706', bg: '#fef3c7', title: 'Flexible Payments',    desc: 'Pay in instalments, use mobile money, or pay by card. We support 15+ payment methods across 12 currencies.' },
  { icon: Globe,       color: '#0369a1', bg: '#dbeafe', title: 'Destination Guides',   desc: 'In-depth PDF and digital guides for every destination — local tips, maps, safety, cultural dos and don\'ts.' },
]

const TravelServices = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '360px', height: '360px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
          <Shield size={12} /> FULL-SERVICE TRAVEL SUPPORT
        </div>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Every Service You Need<br /><span style={{ color: '#7dd3fc' }}>Before, During & After</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
          From visa paperwork to airport pickups and VIP concierge — we take care of every detail so you can focus on the experience.
        </p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
          Talk to Our Team <ArrowRight size={15} />
        </Link>
      </div>
    </section>

    {/* TRUST STRIP */}
    <div style={{ background: '#0f172a', padding: '24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '20px', textAlign: 'center' }}>
        {[{ v: '6', l: 'Core Services' }, { v: '24/7', l: 'Support Available' }, { v: '15+', l: 'Payment Methods' }, { v: '100%', l: 'Client Satisfaction' }].map(s => (
          <div key={s.l}><div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>{s.v}</div><div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 600 }}>{s.l}</div></div>
        ))}
      </div>
    </div>

    {/* SERVICES GRID */}
    <section style={{ padding: '80px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>WHAT WE OFFER</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Travel Services</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '20px' }}>
          {SERVICES.map(s => {
            const Icon = s.icon
            return (
              <div key={s.title} style={{ background: '#f8fafc', borderRadius: '18px', padding: '28px', border: '1.5px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} style={{ color: s.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', marginBottom: '8px' }}>{s.title}</div>
                  <div style={{ fontSize: '0.83rem', color: '#64748b', lineHeight: 1.7 }}>{s.desc}</div>
                </div>
                <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: s.color, fontWeight: 700, fontSize: '0.8rem', textDecoration: 'none', marginTop: 'auto' }}>
                  Learn More <ArrowRight size={12} />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* 24/7 SUPPORT BANNER */}
    <section style={{ padding: '52px 24px', background: '#f0f9ff', borderTop: '1px solid #bae6fd', borderBottom: '1px solid #bae6fd' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', textAlign: 'center' }}>
        {[
          { icon: Phone, title: 'WhatsApp Support',   desc: 'Reach our team instantly on WhatsApp for any query.' },
          { icon: Clock, title: '24/7 Availability',  desc: 'We\'re available around the clock for emergencies.' },
          { icon: Shield, title: 'Fully Covered',      desc: 'All services are backed by our satisfaction guarantee.' },
        ].map(b => {
          const Icon = b.icon
          return (
            <div key={b.title} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: '1 1 200px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={22} style={{ color: '#0369a1' }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a' }}>{b.title}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{b.desc}</div>
            </div>
          <div key={service.title} style={{ padding: '25px', background: '#f0f9ff', borderRadius: '10px', border: '2px solid #b3e5fc', display: 'flex', flexDirection: 'column' }}>
            <ServiceIcon size={40} style={{ color: '#000000', marginBottom: '15px' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '10px' }}>{service.title}</h3>
            <p style={{ color: '#555', marginBottom: '20px', flex: 1, lineHeight: '1.6' }}>{service.desc}</p>
            <button style={{ padding: '10px 20px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>
              {service.cta}
            </button>
          </div>
          )
        })}
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '72px 24px', background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0ea5e9)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '540px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: '12px' }}>Need Help Planning Your Trip?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '28px' }}>
          Our travel specialists are ready to handle every detail — from first query to final check-out.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}>
            Contact Our Team <ArrowRight size={15} />
          </Link>
          <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 24px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
            Browse Tours
          </Link>
        </div>
      </div>
    </section>

  </div>
)

export default TravelServices
