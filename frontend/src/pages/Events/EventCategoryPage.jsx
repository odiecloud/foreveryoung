import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, sans-serif"

const EventCategoryPage = ({ title, tagline, heroImage, description, highlights }) => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    <style>{`
      .ec-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
      @media (max-width: 640px) { .ec-grid { grid-template-columns: 1fr 1fr; } }
      @media (max-width: 420px) { .ec-grid { grid-template-columns: 1fr; } }
    `}</style>
    <section style={{ position: 'relative', height: '60vh', minHeight: '440px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img src={heroImage} alt={title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.82) 0%, rgba(3,105,161,0.55) 60%, rgba(14,165,233,0.3) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', marginBottom: '20px' }}>
          <Calendar size={12} style={{ color: '#7dd3fc' }} />
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Forever Young Tours · Events</span>
        </div>
        <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '20px', textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>{title}</h1>
        <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.68, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>{tagline}</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Register Interest <ArrowRight size={15} />
        </Link>
      </div>
    </section>
    <section style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>About {title}</h2>
        <p style={{ color: '#587089', lineHeight: 1.8, fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto' }}>{description}</p>
      </div>
    </section>
    {highlights?.length > 0 && (
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>What We Offer</h2>
          </div>
          <div className="ec-grid">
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
    <OpportunityForm type={title} title={`Register Your Interest in ${title}`} />
  </div>
)

export default EventCategoryPage
