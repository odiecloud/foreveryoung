import React from 'react'
import { HiBriefcase, HiUsers, HiChartBar, HiDocument } from 'react-icons/hi2'
import { HiGlobe } from 'react-icons/hi'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Investment = () => {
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
          backgroundImage: 'url(/images/Investment%20Opportunities.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(12, 74, 110, 0.5)' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Investment Opportunities</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Invest in the future of African tourism and the digital economy
          </p>
        </div>
      </section>

      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiChartBar size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Investment Thesis</h2>
            <p className="text-gray-600">Tourism + Infrastructure + Digital Innovation = Exponential Growth</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiGlobe size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Market Opportunity</h2>
            <p className="text-gray-600">Africa's tourism market is growing at 5.5% annually. The digital transformation of travel creates unprecedented opportunities for early investors.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiUsers size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Investment Vehicles</h2>
            <ul className="text-gray-600 text-left" style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}><HiBriefcase size={18} style={{ color: '#000000' }} /> <strong>Equity Investment</strong> - Direct stake in Forever Young Tours</li>
              <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}><HiUsers size={18} style={{ color: '#000000' }} /> <strong>Joint Ventures</strong> - Co-develop regional expansion</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><HiGlobe size={18} style={{ color: '#000000' }} /> <strong>Strategic Partnerships</strong> - ODIECLOUD ecosystem integration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center grid grid-cols-1 md:grid-cols-2 gap-8">
          <a
            href="#contact-investor"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <HiDocument size={22} style={{ color: '#ffffff' }} /> Investor Contact Form
          </a>
          <a
            href="#download-brief"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <HiDocument size={22} style={{ color: '#ffffff' }} /> Download Investor Brief
          </a>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Investment" title="Connect With Our Investment Team" />
    </div>
  )
}

export default Investment
