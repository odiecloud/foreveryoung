import React from 'react'
import { HiSparkles, HiBriefcase, HiTruck, HiUsers } from 'react-icons/hi2'
import { HiGlobe, HiLightBulb } from 'react-icons/hi'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Manufacturing = () => {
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
          backgroundImage: 'url(/images/Manufacturing%20&%20Production.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(12, 74, 110, 0.5)' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Manufacturing & Production</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Integrate tourism with production economy for sustainable growth
          </p>
        </div>
      </section>

      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiSparkles size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Apparel</h2>
            <p className="text-gray-600">Branded travel wear and cultural fashion</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiLightBulb size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Cultural Goods</h2>
            <p className="text-gray-600">Authentic local crafts and souvenirs</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiBriefcase size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Travel Accessories</h2>
            <p className="text-gray-600">High-quality travel products</p>
          </div>
        </div>
      </section>

      {/* SUPPLY CHAIN SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card p-8 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
            <HiTruck size={32} style={{ color: '#000000', marginBottom: '8px' }} />
            <div className="font-bold text-lg mb-1">Supply Chain Integration</div>
            <div className="text-gray-700 text-sm">Seamless integration with our tourism operations ensures quality and sustainability across the supply chain.</div>
          </div>
          <div className="card p-8 bg-sky-50 rounded-2xl shadow hover:shadow-lg transition-all flex flex-col items-center text-center">
            <HiGlobe size={32} style={{ color: '#000000', marginBottom: '8px' }} />
            <div className="font-bold text-lg mb-1">Export Pipeline via ODIECLOUD</div>
            <div className="text-gray-700 text-sm">Leverage ODIECLOUD²π to reach global markets and scale your manufacturing operations.</div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>
            Ready to Partner?
          </h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>
            Explore partnership opportunities and join our production ecosystem.
          </p>
          <a
            href="#partnership"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <HiUsers size={22} style={{ color: '#ffffff' }} /> Partnership Opportunities
          </a>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Manufacturing" title="Partner With Us in Manufacturing" />
    </div>
  )
}

export default Manufacturing
