import React from 'react'
import { HiMapPin, HiPaperAirplane, HiHeart, HiMusicalNote, HiCreditCard, HiGlobeAlt, HiArrowRight } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const TravelServices = () => {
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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Travel Services</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Comprehensive support to enhance your travel experience
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginTop: '40px' }}>
        {[
          {
            icon: HiMapPin,
            title: 'Visa Assistance',
            desc: 'Expert guidance on visa applications and requirements for all destinations.',
            cta: 'Get Visa Help'
          },
          {
            icon: HiPaperAirplane,
            title: 'Airport Transfers',
            desc: 'Seamless pickup and drop-off services with professional drivers.',
            cta: 'Book Transfer'
          },
          {
            icon: HiHeart,
            title: 'Travel Insurance',
            desc: 'Comprehensive coverage for medical, lost luggage, and trip cancellation.',
            cta: 'Get Insured'
          },
          {
            icon: HiMusicalNote,
            title: 'Concierge Services',
            desc: 'VIP support for restaurant reservations, entertainment, and special requests.',
            cta: 'Contact Concierge'
          },
          {
            icon: HiCreditCard,
            title: 'Payment Solutions',
            desc: 'Flexible payment plans and currency exchange assistance.',
            cta: 'Learn More'
          },
          {
            icon: HiGlobeAlt,
            title: 'Travel Guides',
            desc: 'Comprehensive guides for each destination with local tips and recommendations.',
            cta: 'Explore Guides'
          },
        ].map(service => {
          const ServiceIcon = service.icon
          return (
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
    </div>
      </div>
  )
}

export default TravelServices
