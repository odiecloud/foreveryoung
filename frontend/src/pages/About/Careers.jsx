import React from 'react'
import { HiBriefcase, HiUsers, HiAcademicCap, HiPaperAirplane, HiArrowRight, HiSparkles, HiBolt } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const Careers = () => {
  const whyJoin = [
    { title: 'Global Impact', desc: 'Help shape tourism across Africa and beyond', icon: HiSparkles },
    { title: 'Growth Opportunities', desc: 'Career development with industry leaders', icon: HiBolt },
    { title: 'Inclusive Culture', desc: 'Diverse team with shared mission', icon: HiUsers },
    { title: 'Competitive Benefits', desc: 'Competitive salaries and comprehensive benefits', icon: HiBriefcase },
  ]

  const openPositions = [
    { title: 'Tour Operations Manager', location: 'Nairobi, Kenya', dept: 'Operations' },
    { title: 'Customer Experience Specialist', location: 'Accra, Ghana', dept: 'Support' },
    { title: 'Senior Software Engineer', location: 'Remote', dept: 'Technology' },
    { title: 'Head of Marketing', location: 'Johannesburg, SA', dept: 'Marketing' },
    { title: 'Community Relations Officer', location: 'Lusaka, Zambia', dept: 'Community' },
    { title: 'Data Analytics Manager', location: 'Remote', dept: 'Analytics' },
  ]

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
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Join Our Team</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Help us transform African travel and create meaningful impact
          </p>
        </div>
      </section>

      {/* WHY JOIN US */}
      <section className="py-20 px-4 animate-fade-in-up">
        <div className="max-w-5xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Why Join Forever Young</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {whyJoin.map((reason, idx) => {
              const IconComponent = reason.icon
              return (
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all" style={{ textAlign: 'center' }}>
                  <IconComponent size={32} style={{ color: '#000000', margin: '0 auto 16px', display: 'block' }} />
                  <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#0c1f32' }}>{reason.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>{reason.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="py-20 px-4" style={{ background: '#f8fafc' }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#0c1f32' }}>Open Positions</h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            {openPositions.map((pos, idx) => (
              <a
                key={idx}
                href="#apply"
                className="card p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
                style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '16px' }}
              >
                <div>
                  <h3 style={{ fontWeight: 'bold', color: '#0c1f32', margin: '0 0 4px' }}>{pos.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>
                    {pos.location} • {pos.dept}
                  </p>
                </div>
                <HiArrowRight size={20} style={{ color: '#0369a1', flexShrink: 0 }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNSHIP PROGRAM */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card p-8 bg-sky-50 rounded-2xl shadow-lg">
            <HiUsers size={40} style={{ color: '#0369a1', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32' }}>10,000 Interns Program</h3>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '0.95rem', marginBottom: '16px' }}>
              Our commitment to develop 10,000 interns across Africa, providing hands-on experience in tourism, technology, and community development.
            </p>
            <button style={{ padding: '10px 20px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#0369a1'} onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}>
              Learn More
            </button>
          </div>

          <div className="card p-8 bg-orange-50 rounded-2xl shadow-lg">
            <HiBriefcase size={40} style={{ color: '#f97316', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '12px', color: '#0c1f32' }}>Applications Open</h3>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '0.95rem', marginBottom: '16px' }}>
              We're actively recruiting talented individuals passionate about travel, technology, and making a difference in African communities.
            </p>
            <button style={{ padding: '10px 20px', background: '#f97316', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#ea580c'} onMouseLeave={e => e.currentTarget.style.background = '#f97316'}>
              Apply Now
            </button>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>Ready to Make an Impact?</h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>Submit your application and join a team transforming African travel.</p>
          <a href="#apply-form" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 justify-center" style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
          }}>
            <HiPaperAirplane size={22} style={{ color: '#ffffff' }} /> Submit Application
          </a>
        </div>
      </section>
    </div>
  )
}

export default Careers
