import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Users, BookOpen, Globe, Heart, Zap, ArrowRight, CheckCircle, MapPin, Clock, Send } from 'lucide-react'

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
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section id="roles" style={{ padding: '72px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>NOW HIRING</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em' }}>Open Positions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {ROLES.map(r => (
              <div key={r.title} style={{ background: 'white', borderRadius: '14px', padding: '20px 24px', border: '1.5px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: r.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0f172a' }}>{r.title}</div>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '4px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Briefcase size={11} /> {r.dept}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={11} /> {r.location}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={11} /> {r.type}</span>
                    </div>
                  </div>
                </div>
                <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: `${r.color}15`, color: r.color, borderRadius: '8px', fontWeight: 700, fontSize: '0.8rem', textDecoration: 'none', border: `1px solid ${r.color}30` }}>
                  Apply <ArrowRight size={12} />
                </Link>
              </div>
            ))}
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
