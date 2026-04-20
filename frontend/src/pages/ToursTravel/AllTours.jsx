import React from 'react'
import { HiMagnifyingGlass, HiCompass, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const AllTours = () => {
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>All Tours</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Explore our complete collection of curated travel experiences across Africa
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>

      <div style={{ marginBottom: '40px', padding: '20px', background: '#f0f9ff', borderRadius: '8px' }}>
        <h2 style={{ marginBottom: '15px', fontWeight: 'bold' }}>Filter Tours</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
          <select style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option>All Countries</option>
            <option>Rwanda</option>
            <option>Kenya</option>
            <option>Ghana</option>
            <option>Morocco</option>
          </select>
          <select style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option>Duration</option>
            <option>3-5 days</option>
            <option>6-10 days</option>
            <option>10+ days</option>
          </select>
          <select style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option>Price Range</option>
            <option>Budget</option>
            <option>Standard</option>
            <option>Premium</option>
          </select>
          <select style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option>Category</option>
            <option>Adventure</option>
            <option>Cultural</option>
            <option>Luxury</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} style={{ borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <div style={{ background: '#9ca3af', height: '200px' }}></div>
            <div style={{ padding: '15px' }}>
              <h3 style={{ fontWeight: 'bold', marginBottom: '10px' }}>Sample Tour {i}</h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>Discover amazing experiences</p>
              <button style={{ padding: '10px 15px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>      </div>    </div>
  )
}

export default AllTours