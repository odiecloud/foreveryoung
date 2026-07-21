import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { HiBriefcase, HiBookOpen, HiAcademicCap, HiStar, HiArrowTrendingUp, HiGlobeAlt, HiCheckCircle, HiLightBulb, HiUsers } from 'react-icons/hi2'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CARD = {
  background: 'white', borderRadius: '24px', padding: '28px',
  border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)',
  display: 'flex', gap: '16px', alignItems: 'flex-start', transition: 'all 0.25s',
}
const ICON_BOX = {
  width: '48px', height: '48px', borderRadius: '14px',
  background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
}
const hover = {
  enter: e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' },
  leave: e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' },
}

const opportunities = [
  { icon: HiBriefcase,   title: 'Full-Time Positions', desc: 'Explore current opportunities and apply directly through our careers portal.' },
  { icon: HiBookOpen,    title: 'Internship Program',  desc: 'Join our growing internship program as part of our 10,000 interns vision.' },
  { icon: HiAcademicCap, title: 'Channel Partner',     desc: 'Ready to become a partner? Learn about our onboarding process and requirements.' },
]

const benefits = [
  { icon: HiStar,          title: 'Competitive Salary',      desc: 'Industry-leading compensation packages.' },
  { icon: HiArrowTrendingUp,title: 'Growth Opportunities',   desc: 'Clear career advancement and skill development paths.' },
  { icon: HiGlobeAlt,      title: 'Global Exposure',         desc: 'Work across Africa and international markets.' },
  { icon: HiCheckCircle,   title: 'Comprehensive Benefits',  desc: 'Health, wellness, and professional development support.' },
  { icon: HiLightBulb,     title: 'Innovation Culture',      desc: 'Collaborate on cutting-edge solutions and initiatives.' },
  { icon: HiUsers,         title: 'Diverse Team',            desc: 'Work with talented professionals from across the continent.' },
]

const departments = [
  { name: 'Tourism & Experiences',       openings: '15+' },
  { name: 'Technology & Digital',        openings: '22+' },
  { name: 'Operations',                  openings: '8+' },
  { name: 'Marketing & Communications',  openings: '12+' },
  { name: 'Finance & Business',          openings: '10+' },
  { name: 'HR & Talent',                 openings: '6+' },
]

const CareerOpportunities = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

    {/* HERO */}
    <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px', backgroundImage: 'url(/images/Career%20Opportunities.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(12,74,110,0.4),rgba(12,74,110,0.72))' }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
        <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>Forever Young Tours</span>
        <h1 style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.05 }}>Career Opportunities</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', maxWidth: '560px', margin: '0 auto 32px', lineHeight: 1.65 }}>Build your career with Forever Young Tours and the ODIECLOUD ecosystem.</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Explore Careers <HiArrowRight size={16} />
        </Link>
      </div>
    </section>

    {/* CAREER PATHS */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Join Us</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Career Paths</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Multiple ways to join our team and grow with Forever Young Tours.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px' }}>
          {opportunities.map((o, i) => { const Icon = o.icon; return (
            <div key={i} style={CARD} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{o.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{o.desc}</p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* BENEFITS */}
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Perks</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Join Forever Young Tours</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Comprehensive benefits and growth opportunities for all team members.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '24px' }}>
          {benefits.map((b, i) => { const Icon = b.icon; return (
            <div key={i} style={CARD} onMouseEnter={hover.enter} onMouseLeave={hover.leave}>
              <div style={ICON_BOX}><Icon size={22} style={{ color: '#0369a1' }} /></div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{b.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{b.desc}</p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>

    {/* DEPARTMENTS */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Open Roles</span>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Departments Hiring Now</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.65 }}>Browse open positions across our growing organization.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '20px' }}>
          {departments.map((d, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '24px', padding: '24px 28px', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.14)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32', marginBottom: '3px', fontFamily: FONT }}>{d.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#587089' }}>Multiple positions</div>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0ea5e9', background: 'linear-gradient(135deg,rgba(14,165,233,0.1),rgba(3,105,161,0.08))', padding: '10px 14px', borderRadius: '12px', minWidth: '48px', textAlign: 'center' }}>
                {d.openings}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.6rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Build Your Career?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Join a team that's shaping the future of African travel and the global diaspora economy.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Apply Now <HiArrowRight size={15} />
          </Link>
          <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Become a Member
          </Link>
        </div>
      </div>
    </section>

    <OpportunityForm type="Career" title="Apply For A Career With Us" />
  </div>
)

export default CareerOpportunities
