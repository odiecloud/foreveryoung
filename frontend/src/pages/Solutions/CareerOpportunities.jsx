import React from 'react'
import { HiBriefcase, HiUsers, HiBookOpen, HiDocumentText as HiDocument, HiAcademicCap, HiArrowRight } from 'react-icons/hi'
import { HiStar, HiCheckCircle, HiTrendingUp, HiLightBulb, HiGlobeAlt } from 'react-icons/hi'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CareerOpportunities = () => {
  const opportunities = [
    { icon: HiBriefcase, title: 'Full-Time Positions', desc: 'Explore current opportunities and apply directly through our careers portal.' },
    { icon: HiBookOpen, title: 'Internship Program', desc: 'Join our growing internship program as part of our 10,000 interns vision.' },
    { icon: HiAcademicCap, title: 'Channel Partner', desc: 'Ready to become a partner? Learn about our onboarding process and requirements.' }
  ]

  const benefits = [
    { icon: HiStar, title: 'Competitive Salary', desc: 'Industry-leading compensation packages' },
    { icon: HiTrendingUp, title: 'Growth Opportunities', desc: 'Clear career advancement and skill development paths' },
    { icon: HiGlobeAlt, title: 'Global Exposure', desc: 'Work across Africa and international markets' },
    { icon: HiCheckCircle, title: 'Comprehensive Benefits', desc: 'Health, wellness, and professional development support' },
    { icon: HiLightBulb, title: 'Innovation Culture', desc: 'Collaborate on cutting-edge solutions and initiatives' },
    { icon: HiUsers, title: 'Diverse Team', desc: 'Work with talented professionals from across the continent' }
  ]

  const departments = [
    { name: 'Tourism & Experiences', openings: '15+' },
    { name: 'Technology & Digital', openings: '22+' },
    { name: 'Operations', openings: '8+' },
    { name: 'Marketing & Communications', openings: '12+' },
    { name: 'Finance & Business', openings: '10+' },
    { name: 'HR & Talent', openings: '6+' }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: FONT }}>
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
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Career Opportunities</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Build your career with Forever Young Tours and the ODIECLOUD ecosystem
          </p>
          <button
            style={{
              marginTop: '32px',
              padding: '14px 32px',
              background: 'white',
              color: '#0369a1',
              border: 'none',
              borderRadius: '9999px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,0,0,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)' }}
          >
            <span>Explore Careers</span>
            <HiArrowRight style={{ width: '20px', height: '20px', color: '#0369a1' }} />
          </button>
        </div>
      </section>

      {/* OPPORTUNITY TYPES SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Career Paths
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Multiple ways to join our team and grow with Forever Young Tours
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px'
          }}>
            {opportunities.map((opp, idx) => {
              const Icon = opp.icon
              return (
                <div key={idx} style={{
                  background: 'white',
                  padding: '32px',
                  borderRadius: '12px',
                  border: '1px solid rgba(14,165,233,0.15)',
                  boxShadow: '0 2px 12px rgba(14,165,233,0.08)',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(14,165,233,0.15)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(14,165,233,0.08)' }}
                >
                  <Icon style={{ width: '44px', height: '44px', color: '#0ea5e9', marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>
                    {opp.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem' }}>
                    {opp.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Why Join Forever Young Tours
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Comprehensive benefits and growth opportunities for all team members
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px'
          }}>
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div key={idx} style={{
                  background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.04) 100%)',
                  padding: '28px',
                  borderRadius: '12px',
                  border: '1px solid rgba(14,165,233,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <Icon style={{ width: '40px', height: '40px', color: '#0369a1', marginBottom: '16px', margin: '0 auto 16px' }} />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '10px' }}>
                    {benefit.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.9rem' }}>
                    {benefit.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* OPEN DEPARTMENTS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.05) 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Departments Hiring Now
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Browse open positions across our growing organization
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px'
          }}>
            {departments.map((dept, idx) => (
              <div key={idx} style={{
                background: 'white',
                padding: '24px',
                borderRadius: '12px',
                border: '2px solid rgba(14,165,233,0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#0ea5e9'; e.currentTarget.style.boxShadow = '0 8px 16px rgba(14,165,233,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(14,165,233,0.2)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '4px' }}>
                    {dept.name}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#587089' }}>Multiple positions</div>
                </div>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: '#0ea5e9',
                  background: 'linear-gradient(135deg, rgba(14,165,233,0.1) 0%, rgba(3,105,161,0.08) 100%)',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  minWidth: '50px',
                  textAlign: 'center'
                }}>
                  {dept.openings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '10px', fontFamily: "'Inter', system-ui, sans-serif" }}>Get in Touch</h2>
          <p style={{ fontSize: '1rem', color: '#587089', marginBottom: '40px', fontFamily: "'Inter', system-ui, sans-serif" }}>
            Have questions about career opportunities? Reach out to us directly.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '32px' }}>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'Inter', system-ui, sans-serif" }}>Email</div>
              <a href="mailto:info@iforeveryoungtours.com" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>
                info@iforeveryoungtours.com
              </a>
            </div>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'Inter', system-ui, sans-serif" }}>Phone</div>
              <a href="tel:+16787017785" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>
                +1 (678) 701-7785
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Career" title="Apply For A Career With Us" />
    </div>
  )
}

export default CareerOpportunities
