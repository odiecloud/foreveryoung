import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, sans-serif"

const CareerSubPage = ({ title, tagline, description, highlights, requirements }) => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    <style>{`
      .cs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
      @media (max-width: 640px) { .cs-grid { grid-template-columns: 1fr 1fr; } }
      @media (max-width: 420px) { .cs-grid { grid-template-columns: 1fr; } }
    `}</style>
    <section style={{ position: 'relative', height: '55vh', minHeight: '420px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img src="/images/Career Opportunities.jpg" alt={title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.82) 0%, rgba(3,105,161,0.55) 60%, rgba(14,165,233,0.3) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', marginBottom: '20px' }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Forever Young Tours · Careers</span>
        </div>
        <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '20px', textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>{title}</h1>
        <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.68, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>{tagline}</p>
        <a href="#apply" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Apply Now <ArrowRight size={15} />
        </a>
      </div>
    </section>

    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>About {title}</h2>
            <p style={{ color: '#587089', lineHeight: 1.8, fontSize: '1rem' }}>{description}</p>
          </div>
          {requirements?.length > 0 && (
            <div style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.05))', borderRadius: '16px', padding: '28px', border: '2px solid rgba(14,165,233,0.15)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '16px' }}>Requirements</h3>
              {requirements.map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: i < requirements.length - 1 ? '12px' : 0 }}>
                  <span style={{ width: '8px', height: '8px', background: '#0ea5e9', borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ color: '#0c1f32', fontWeight: 600, fontSize: '0.9rem' }}>{r}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>

    {highlights?.length > 0 && (
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>What You Get</h2>
          </div>
          <div className="cs-grid">
            {highlights.map((h, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)', transition: 'all 0.25s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.14)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{h.emoji}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{h.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )}

    <div id="apply">
      <OpportunityForm type={title} title={`Apply for ${title}`} />
    </div>
  </div>
)

export default CareerSubPage
