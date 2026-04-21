import React from 'react'
import { HiSparkles, HiMapPin, HiCurrencyDollar, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CustomTours = () => {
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Custom Tours</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Design your perfect itinerary with our form-based builder or AI assistance
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>Build Your Own Adventure</h2>
        <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '20px' }}>
          Start with our interactive itinerary builder to craft a tour that perfectly matches your interests, budget, and schedule.
        </p>
      </section>

      <div style={{ marginBottom: '40px', padding: '25px', background: '#f0f9ff', borderRadius: '10px', border: '2px solid #0ea5e9' }}>
        <h3 style={{ fontWeight: 'bold', marginBottom: '20px' }}>Itinerary Builder</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Select Destination</label>
            <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
              <option>Choose a country...</option>
              <option>Rwanda</option>
              <option>Kenya</option>
              <option>Ghana</option>
              <option>Morocco</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Trip Duration</label>
            <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
              <option>Select duration...</option>
              <option>3-5 days</option>
              <option>6-10 days</option>
              <option>10-14 days</option>
              <option>14+ days</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Travel Style</label>
            <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
              <option>Select style...</option>
              <option>Adventure</option>
              <option>Cultural</option>
              <option>Luxury</option>
              <option>Budget</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Budget Range</label>
            <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
              <option>Select budget...</option>
              <option>$1,000 - $2,500</option>
              <option>$2,500 - $5,000</option>
              <option>$5,000+</option>
            </select>
          </div>
        </div>
        <button style={{ padding: '12px 25px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>
          Build My Itinerary
        </button>
      </div>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px' }}>AI-Assisted Planning</h2>
        <p style={{ color: '#555', lineHeight: '1.8' }}>
          Get personalized recommendations powered by AI. Tell us your preferences and let our technology craft the perfect journey.
        </p>
      </section>
      </div>
    </div>
  )
}

export default CustomTours
