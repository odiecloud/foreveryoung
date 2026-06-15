import React from 'react'
import { HiBriefcase, HiUsers, HiBookOpen, HiDocument, HiAcademicCap } from 'react-icons/hi2'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CareerOpportunities = () => {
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
          backgroundImage: 'url(/images/Career%20Opportunities.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(12, 74, 110, 0.5)' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Career Opportunities</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Build your career with Forever Young Tours and the ODIECLOUD ecosystem
          </p>
        </div>
      </section>

      {/* INFO CARDS SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiBriefcase size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Open Positions</h2>
            <p className="text-gray-600">Explore current opportunities and apply directly through our careers portal.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiBookOpen size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Internship Program</h2>
            <p className="text-gray-600">Join our growing internship program as part of our 10,000 interns vision.</p>
          </div>
          <div className="card p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <HiAcademicCap size={36} style={{ color: '#000000', marginBottom: '16px' }} />
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: FONT }}>Channel Partner</h2>
            <p className="text-gray-600">Ready to become a partner? Learn about our onboarding process and requirements.</p>
          </div>
        </div>
      </section>

      {/* APPLICATION SECTION */}
      <section className="py-16 px-4 animate-fade-in-up" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ padding: '40px', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(3, 105, 161, 0.08) 100%)', borderRadius: '16px', border: '2px solid rgba(14, 165, 233, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <HiDocument size={32} style={{ color: '#000000' }} />
              <h3 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#0c1f32', margin: 0 }}>Submit Your Application</h3>
            </div>
            <p style={{ color: '#555', marginBottom: '24px', lineHeight: '1.6' }}>Upload your CV and certifications to apply for positions or the internship program.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <input type="file" accept=".pdf,.doc,.docx" style={{ padding: '12px', border: '2px solid rgba(14, 165, 233, 0.3)', borderRadius: '8px', fontFamily: FONT }} placeholder="Upload CV" />
              <input type="file" accept=".pdf,.doc,.docx" style={{ padding: '12px', border: '2px solid rgba(14, 165, 233, 0.3)', borderRadius: '8px', fontFamily: FONT }} placeholder="Upload Certifications" />
            </div>
            <button style={{ width: '100%', padding: '14px 20px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 700, fontSize: '1rem', transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(14, 165, 233, 0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14, 165, 233, 0.3)' }}
            >
              Submit Application
            </button>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 animate-fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(3, 105, 161, 0.06) 100%)'
      }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: FONT }}>
            Don't See Your Fit Yet?
          </h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: FONT }}>
            Send us your resume and tell us what role you'd like to create.
          </p>
          <a
            href="#contact-careers"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            <HiUsers size={22} style={{ color: '#ffffff' }} /> Get in Touch
          </a>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Career" title="Apply For A Career With Us" />
    </div>
  )
}

export default CareerOpportunities
