import React from 'react'
import { HiUsers, HiCheckCircle, HiArrowRight, HiCalendar } from 'react-icons/hi2'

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
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img src="/images/World Landmarks & Travel Inspiration.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Group Travel</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Pre-packaged group tours and leader-led experiences for unforgettable journeys
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Pre-Packaged Group Tours</h2>
        <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '20px' }}>
          Enjoy the ease of pre-planned itineraries with group discounts and expert guidance. Perfect for families and friends.
        </p>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Leader-Led Experiences</h2>
        <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '20px' }}>
          Travel with expert leaders who provide insights, cultural context, and seamless logistics.
        </p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '40px' }}>
        <div style={{ padding: '20px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #b3e5fc' }}>
          <h3 style={{ fontWeight: 'bold', marginBottom: '15px' }}>Why Choose Group Travel?</h3>
          <ul style={{ color: '#555', lineHeight: '2' }}>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Cost-effective pricing</li>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Expert tour leaders</li>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Pre-arranged logistics</li>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Social connections</li>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={18} style={{ color: '#22c55e', flexShrink: 0 }} /> Hassle-free travel</li>
          </ul>
        </div>
        <div style={{ padding: '20px', background: '#fef3f2', borderRadius: '8px', border: '1px solid #fed7d4' }}>
          <h3 style={{ fontWeight: 'bold', marginBottom: '15px' }}>Current Group Departures</h3>
          <div style={{ marginBottom: '15px' }}>
            <p style={{ color: '#555', fontWeight: 600 }}>Rwanda Explorer - March 15-22, 2024</p>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>8 spots available</p>
          </div>
          <div>
            <p style={{ color: '#555', fontWeight: 600 }}>Kenya Safari - April 5-12, 2024</p>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>12 spots available</p>
          </div>
        </div>
      </div>

      <button style={{ padding: '15px 30px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', marginTop: '40px' }}>
        Browse All Group Tours
      </button>
      </div>
    </div>
  )
}

export default GroupTravel