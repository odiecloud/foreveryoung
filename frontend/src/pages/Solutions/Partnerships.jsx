import React from 'react'
import { HiUsers, HiSparkles, HiGlobe } from 'react-icons/hi'
import { HiCodeBracketSquare, HiBuildingLibrary} from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Partnerships = () => {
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Strategic Partnerships</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Collaborate with us to expand reach and create lasting value
          </p>
        </div>
      </section>

      {/* PARTNERSHIP CATEGORIES SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiBuildingLibrary size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Tourism Partnerships</h2>
            <p className="text-gray-600">Hotels, airlines, tour operators and travel service providers</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiCodeBracketSquare size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Tech Partnerships</h2>
            <p className="text-gray-600">ODIETECH integration and digital innovation development</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiUsers size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>NGO & Government</h2>
            <p className="text-gray-600">Community and sustainable development initiatives</p>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10" style={{ fontFamily: FONT }}>Why Partner With Us</h2>
          <div className="card p-8 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
            <HiGlobe size={32} style={{ color: '#000000', marginBottom: '16px' }} />
            <p className="text-gray-700 text-lg">Access to a growing network of travelers, entrepreneurs, and businesses. Mutual growth through shared values and vision.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>
            Ready to Collaborate?
          </h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>
            Tell us about your organization and vision. Let's explore how we can build lasting partnerships together.
          </p>
          <a
            href="#apply-partnership"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <HiUsers size={22} style={{ color: '#ffffff' }} /> Apply for Partnership
          </a>
        </div>
      </section>
    </div>
  )
}

export default Partnerships
