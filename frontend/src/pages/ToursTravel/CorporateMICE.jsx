import React from 'react'
import { HiMicrophone, HiTarget, HiSparkles, HiGlobe, HiArrowRight, HiCheckCircle } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const EVENTS = [
  { icon: Mic,       title: 'Conferences',       desc: 'International and regional conferences with world-class venues, AV support, and full logistics.',        color: '#0ea5e9', bg: '#e0f2fe' },
  { icon: Target,    title: 'Incentive Travel',  desc: 'Bespoke reward programmes that motivate your top performers with extraordinary African experiences.',    color: '#10b981', bg: '#dcfce7' },
  { icon: Users,     title: 'Business Retreats', desc: 'Strategy sessions and team-building experiences in inspiring natural settings across the continent.',      color: '#8b5cf6', bg: '#ede9fe' },
  { icon: Globe,     title: 'Exhibitions',       desc: 'Trade shows and product launches with full event management, booth design, and delegate handling.',        color: '#d97706', bg: '#fef3c7' },
  { icon: Building2, title: 'Board Retreats',    desc: 'Private, high-end retreats for C-suite teams with luxury accommodation and curated experiences.',          color: '#ec4899', bg: '#fce7f3' },
  { icon: Award,     title: 'Gala Dinners',      desc: 'Black-tie events, awards ceremonies, and cultural showcases with exceptional entertainment.',             color: '#0369a1', bg: '#dbeafe' },
]

const SERVICES = [
  'Venue sourcing & full site management',
  'Accommodation blocks & VIP suites',
  'Ground transportation & airport transfers',
  'Catering, dining & themed dinners',
  'Team-building & cultural activities',
  'AV, tech & hybrid event support',
  'Guest management & delegate registration',
  'Post-event reporting & analytics',
]

const WHY = [
  { icon: MapPin,      title: '15+ Destinations',  desc: 'Pan-Africa coverage from Kigali to Cape Town, Nairobi to Marrakech.' },
  { icon: Headphones,  title: 'Dedicated Manager',  desc: 'A single point of contact from first brief to final debrief.' },
  { icon: Utensils,    title: 'End-to-End Service', desc: 'Everything handled in-house — no third-party contractors.' },
  { icon: Calendar,    title: 'Flexible Dates',     desc: 'We work around your schedule, including short-lead bookings.' },
]

const CorporateMICE = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'url(/images/Global Curated Experiences.jpg) center/cover', opacity: 0.12 }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
          <Building2 size={12} /> MEETINGS · INCENTIVES · CONFERENCES · EXHIBITIONS
        </div>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Corporate & MICE<br /><span style={{ color: '#7dd3fc' }}>Events in Africa</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
          Transform your business events into unforgettable experiences. Full-service MICE planning across 15+ African destinations.
        </p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
          Request a Proposal <ArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* STATS */}
    <div style={{ background: '#0f172a', padding: '24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '20px', textAlign: 'center' }}>
        {[{ v: '200+', l: 'Events Managed' }, { v: '15+', l: 'African Venues' }, { v: '5,000+', l: 'Delegates Hosted' }, { v: '48hrs', l: 'Proposal Turnaround' }].map(s => (
          <div key={s.l}><div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>{s.v}</div><div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontWeight: 600 }}>{s.l}</div></div>
        ))}
      </div>
    </div>

    {/* EVENT TYPES */}
    <section style={{ padding: '72px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>WHAT WE DO</div>
          <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Event Categories</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '20px' }}>
          {EVENTS.map(e => {
            const Icon = e.icon
            return (
              <div key={e.title} style={{ background: '#f8fafc', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: e.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} style={{ color: e.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0f172a', marginBottom: '6px' }}>{e.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.6 }}>{e.desc}</div>
                </div>
              <div key={event.title} style={{ padding: '20px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #b3e5fc' }}>
                <EventIcon size={32} style={{ color: '#000000', marginBottom: '10px' }} />
                <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>{event.title}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{event.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    {/* SERVICES + WHY */}
    <section style={{ padding: '72px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>FULL SERVICE</div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '24px' }}>Everything Included</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SERVICES.map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>WHY CHOOSE FYT</div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '24px' }}>The FYT Difference</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {WHY.map(w => {
              const Icon = w.icon
              return (
                <div key={w.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} style={{ color: '#0369a1' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '3px' }}>{w.title}</div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{w.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '72px 24px', background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0ea5e9)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '580px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: '14px' }}>Ready to Plan Your Event?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '32px' }}>
          Our MICE specialists will have a customised proposal in your inbox within 48 hours. No commitment required.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none' }}>
            Request Proposal <ArrowRight size={15} />
          </Link>
          <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 24px', background: 'rgba(255,255,255,0.12)', color: 'white', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', border: '1.5px solid rgba(255,255,255,0.25)' }}>
            Browse Venues
          </Link>
        </div>
      </div>
    </section>

  </div>
)

export default CorporateMICE
