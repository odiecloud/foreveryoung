import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Users, BookOpen, Lightbulb, Code, TrendingUp } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const careerPaths = [
  { title: 'Employment', icon: Briefcase, desc: 'Full-time and part-time positions across all departments.', to: '/careers/employment' },
  { title: 'Internships', icon: BookOpen, desc: 'Our 10,000 interns vision — structured programs for students and graduates.', to: '/careers/internships' },
  { title: 'Apprenticeships', icon: TrendingUp, desc: 'Earn while you learn in tourism, technology, and business.', to: '/careers/apprenticeships' },
  { title: 'Entrepreneurship', icon: Lightbulb, desc: 'Build your own business within the ODIECLOUD ecosystem.', to: '/careers/entrepreneurship' },
  { title: 'Developer Network', icon: Code, desc: 'Join our global developer community building African travel tech.', to: '/careers/developer-network' },
  { title: 'Channel Partners', icon: Users, desc: 'Become an AAL Channel Partner and build a thriving business.', to: '/solutions/business-opportunities' },
]

const Careers = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    <section style={{ position: 'relative', height: '65vh', minHeight: '480px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img src="/images/Career Opportunities.jpg" alt="Careers" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.82) 0%, rgba(3,105,161,0.55) 60%, rgba(14,165,233,0.3) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', marginBottom: '20px' }}>
          <Briefcase size={12} style={{ color: '#7dd3fc' }} />
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Forever Young Tours · Careers</span>
        </div>
        <h1 style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '20px', textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>Build Your Career With Us</h1>
        <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.68, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>
          Join a global team building the future of African travel, commerce, and opportunity.
        </p>
        <a href="#paths" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Explore Opportunities <ArrowRight size={15} />
        </a>
      </div>
    </section>

    <div style={{ background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', padding: '28px 24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', textAlign: 'center' }}>
        {[{ value: '5,000+', label: 'Team Members' }, { value: '10,000', label: 'Interns Target' }, { value: '50+', label: 'Countries' }, { value: '95%', label: 'Internal Promotion' }].map((s, i) => (
          <div key={i}>
            <div style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1 }}>{s.value}</div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>

    <section id="paths" style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Career Pathways</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Find Your Path</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Multiple ways to grow with Forever Young Tours and the ODIECLOUD ecosystem.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {careerPaths.map((path, i) => {
            const Icon = path.icon
            return (
              <Link key={i} to={path.to} style={{ textDecoration: 'none', display: 'block', background: 'white', borderRadius: '20px', padding: '32px', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 24px rgba(14,165,233,0.07)', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 44px rgba(14,165,233,0.18)'; e.currentTarget.style.borderColor = '#0ea5e9' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(14,165,233,0.07)'; e.currentTarget.style.borderColor = 'rgba(14,165,233,0.1)' }}
              >
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Icon size={24} style={{ color: '#0369a1' }} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', marginBottom: '10px' }}>{path.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#587089', lineHeight: 1.65, marginBottom: '20px' }}>{path.desc}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontWeight: 700, fontSize: '0.85rem' }}>
                  Learn More <ArrowRight size={14} />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>

    <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Why Join Forever Young Tours</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {[
            { emoji: '🌍', title: 'Global Exposure', desc: 'Work across Africa and international markets with a truly global team.' },
            { emoji: '📈', title: 'Growth Opportunities', desc: 'Clear career advancement paths with 95% internal promotion rate.' },
            { emoji: '💡', title: 'Innovation Culture', desc: 'Collaborate on cutting-edge solutions at the intersection of travel and technology.' },
            { emoji: '🤝', title: 'Diverse Team', desc: 'Work with talented professionals from 50+ countries across the continent.' },
            { emoji: '💰', title: 'Competitive Compensation', desc: 'Industry-leading packages with performance bonuses and equity options.' },
            { emoji: '🎓', title: 'Learning & Development', desc: 'Continuous learning programs, mentorship, and professional certifications.' },
          ].map((item, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{item.emoji}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section style={{ background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Join Us?</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Send us your CV and tell us how you want to contribute to the future of African travel.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/careers/employment" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            View Open Positions <ArrowRight size={15} />
          </Link>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
            Send Your CV
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default Careers
