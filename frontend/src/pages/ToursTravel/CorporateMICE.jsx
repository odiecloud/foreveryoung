import React from 'react'
import { HiMicrophone, HiSparkles, HiGlobeAlt, HiArrowRight, HiCheckCircle, HiUsers } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CorporateMICE = () => {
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
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Corporate & MICE</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Transform your business events into unforgettable experiences
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Event Categories</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {[
            { icon: HiMicrophone, title: 'Conferences', desc: 'Professional gatherings with world-class venues' },
            { icon: HiSparkles, title: 'Incentive Travel', desc: 'Reward programs that inspire and motivate' },
            { icon: HiUsers, title: 'Business Retreats', desc: 'Team building and strategic planning' },
            { icon: HiGlobeAlt, title: 'Product Launches', desc: 'Memorable global launch events' },
          ].map(event => {
            const EventIcon = event.icon
            return (
              <div key={event.title} style={{ padding: '20px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #b3e5fc' }}>
                <EventIcon size={32} style={{ color: '#000000', marginBottom: '10px' }} />
                <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>{event.title}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{event.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Full-Service Support</h2>
        <ul style={{ color: '#555', lineHeight: '2', fontSize: '1.1rem' }}>
          <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Venue selection and management</li>
          <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Accommodation and transportation</li>
          <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Catering and dining experiences</li>
          <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Team-building activities</li>
          <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><HiCheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Post-event analysis and reporting</li>
        </ul>
      </section>

      <section style={{ marginBottom: '40px', padding: '25px', background: '#fef3f2', borderRadius: '8px', border: '1px solid #fed7d4' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '15px' }}>Ready to Plan Your Event?</h2>
        <p style={{ color: '#555', marginBottom: '15px' }}>
          Let our MICE specialists create a customized proposal tailored to your organization's goals.
        </p>
        <button style={{ padding: '15px 30px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer' }}>
          Request Proposal
        </button>
      </section>
      </div>
    </div>
  )
}

export default CorporateMICE
