import React from 'react'
import { HiBriefcase, HiUsers, HiBookOpen, HiDocument, HiAcademicCap } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const ROLES = [
  { title: 'Tour Operations Manager', dept: 'Operations', type: 'Full-time', location: 'Kigali, Rwanda', color: '#0ea5e9' },
  { title: 'Digital Marketing Specialist', dept: 'Marketing', type: 'Full-time', location: 'Remote', color: '#8b5cf6' },
  { title: 'Sales Advisor — East Africa', dept: 'Sales', type: 'Full-time', location: 'Nairobi, Kenya', color: '#10b981' },
  { title: 'UX/UI Designer', dept: 'Technology', type: 'Contract', location: 'Remote', color: '#d97706' },
  { title: 'Internship — Travel & Tourism', dept: 'Graduate Programme', type: 'Internship', location: 'Various', color: '#0369a1' },
  { title: 'Content Creator — Africa Travel', dept: 'Marketing', type: 'Freelance', location: 'Remote', color: '#ec4899' },
]

const PERKS = [
  { icon: Globe,    title: 'Travel Perks',       desc: 'Explore Africa with subsidised familiarisation trips on FYT tours.' },
  { icon: BookOpen, title: 'Learning Budget',     desc: 'Annual training and development budget for every team member.' },
  { icon: Heart,    title: 'Flexible Working',    desc: 'Remote-first culture with flexible hours across our global team.' },
  { icon: Zap,      title: 'Fast Growth',         desc: 'Small team, big impact — your work ships fast and is seen by thousands.' },
]

const CareerOpportunities = () => {
  const [applied, setApplied] = useState(false)

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

      {/* HERO */}
      <section style={{ paddingTop: 'calc(64px + 56px)', paddingBottom: '72px', background: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 55%,#0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '360px', height: '360px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '6px 18px', marginBottom: '20px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.9)', fontWeight: 700, letterSpacing: '0.1em' }}>
            <Briefcase size={12} /> CAREERS · FYT & ODIECLOUD ECOSYSTEM
          </div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            Build Your Career<br /><span style={{ color: '#7dd3fc' }}>in African Tourism</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
            Join a passionate team shaping Africa's travel future. Remote-first, growth-focused, and purpose-driven.
          </p>
          <a href="#roles" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
            See Open Roles <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* PERKS */}
      <section style={{ padding: '72px 24px', background: 'white' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>WHY JOIN US</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Life at FYT</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '20px' }}>
            {PERKS.map(p => {
              const Icon = p.icon
              return (
                <div key={p.title} style={{ background: '#f8fafc', borderRadius: '16px', padding: '24px', border: '1.5px solid #e2e8f0', textAlign: 'center' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                    <Icon size={20} style={{ color: 'white' }} />
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '6px' }}>{p.title}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              )
            })}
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

      {/* CTA */}
      <section style={{ padding: '72px 24px', background: 'linear-gradient(135deg,#0c4a6e,#0369a1,#0ea5e9)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '540px', margin: '0 auto' }}>
          <Users size={40} style={{ color: '#7dd3fc', marginBottom: '18px' }} />
          <h2 style={{ fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: '12px' }}>Don't See Your Role?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '28px' }}>
            We're always open to exceptional people. Send your CV and tell us what you'd bring to the team.
          </p>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 28px', background: 'white', color: '#0369a1', borderRadius: '12px', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.2)' }}>
            <Send size={15} /> Send a Speculative Application
          </Link>
        </div>
      </section>

    </div>
  )
}

export default CareerOpportunities
