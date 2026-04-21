import React from 'react'
import { HiUsers, HiCheckCircle, HiArrowRight, HiCalendar, HiStar } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const GroupTravel = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundImage: 'url(/images/Motorcoach%20Tours.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(12,31,50,0.72) 0%,rgba(3,105,161,0.55) 100%)' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Group Travel</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Pre-packaged group tours and leader-led experiences for unforgettable journeys
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px 80px' }}>

        {/* Intro cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '52px' }}>
          {[
            { icon: HiUsers, title: 'Pre-Packaged Group Tours', desc: 'Enjoy the ease of pre-planned itineraries with group discounts and expert guidance. Perfect for families, friends, and community groups.' },
            { icon: HiStar,  title: 'Leader-Led Experiences',  desc: 'Travel with expert tour leaders who provide deep insights, cultural context, and seamless end-to-end logistics at every step.' },
            { icon: HiCalendar, title: 'Scheduled Departures', desc: 'Join fixed-date group departures throughout the year. Browse upcoming slots and secure your spot with a simple reservation.' },
          ].map(card => {
            const Icon = card.icon
            return (
              <div key={card.title} style={{ background: 'white', borderRadius: '20px', padding: '28px', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={24} style={{ color: 'white' }} />
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0c1f32', marginBottom: '10px', fontFamily: FONT }}>{card.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#587089', lineHeight: 1.65, fontFamily: FONT }}>{card.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Why + Departures */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          <div style={{ background: '#f0f9ff', borderRadius: '16px', padding: '28px', border: '1px solid #bae6fd' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '18px', fontFamily: FONT }}>Why Choose Group Travel?</h3>
            {['Cost-effective group pricing','Expert certified tour leaders','Pre-arranged logistics & permits','Social connections with fellow travellers','Fully hassle-free planning'].map(item => (
              <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                <HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} />
                <span style={{ fontSize: '0.88rem', color: '#374151', fontFamily: FONT }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: '16px', padding: '28px', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '18px', fontFamily: FONT }}>Upcoming Group Departures</h3>
            {[
              { tour: 'Rwanda Explorer', dates: 'Available on request', spots: 'Limited spots' },
              { tour: 'East Africa Safari', dates: 'Available on request', spots: 'Limited spots' },
              { tour: 'Morocco Desert Trail', dates: 'Available on request', spots: 'Limited spots' },
            ].map(dep => (
              <div key={dep.tour} style={{ marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid #e0f2fe' }}>
                <p style={{ fontWeight: 700, color: '#0c1f32', fontSize: '0.9rem', fontFamily: FONT }}>{dep.tour}</p>
                <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT }}>{dep.dates} &middot; {dep.spots}</p>
              </div>
            ))}
            <a href="/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 22px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: FONT }}>
              Browse All Group Tours <HiArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GroupTravel