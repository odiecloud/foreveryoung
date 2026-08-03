import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import useReveal from '../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

const ExperiencePage = ({ title, tagline, heroImage, description, highlights, destinations, activities, relatedTours }) => {
  useReveal()
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <style>{`
        .exp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
        .exp-highlight { background: white; border-radius: 16px; padding: 24px; border: 2px solid rgba(14,165,233,0.1); box-shadow: 0 4px 16px rgba(14,165,233,0.07); transition: all 0.25s; }
        .exp-highlight:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(14,165,233,0.14); }
        @media (max-width: 640px) { .exp-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 420px) { .exp-grid { grid-template-columns: 1fr; } }
      `}</style>

      {/* HERO */}
      <section style={{ position: 'relative', height: '65vh', minHeight: '480px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={heroImage} alt={title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.78) 0%, rgba(3,105,161,0.5) 60%, rgba(14,165,233,0.28) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px' }}>
          <span style={{ display: 'inline-block', padding: '6px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '20px' }}>
            Forever Young Tours · Experiences
          </span>
          <h1 style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '20px', textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
            {title}
          </h1>
          <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.68, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>
            {tagline}
          </p>
          <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
            Browse Tours <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section className="reveal-section" style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
            <div>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>About This Experience</span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '16px', letterSpacing: '-0.02em' }}>{title}</h2>
              <p style={{ color: '#587089', lineHeight: 1.8, fontSize: '1rem', marginBottom: '20px' }}>{description}</p>
              {activities?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {activities.map((a, i) => (
                    <span key={i} style={{ padding: '6px 14px', borderRadius: '9999px', background: '#fef3c7', color: '#92400e', fontSize: '0.8rem', fontWeight: 600 }}>{a}</span>
                  ))}
                </div>
              )}
            </div>
            <div style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.05))', borderRadius: '16px', padding: '32px', border: '2px solid rgba(14,165,233,0.15)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '16px' }}>Top Destinations</h3>
              {destinations?.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: i < destinations.length - 1 ? '12px' : 0 }}>
                  <span style={{ width: '8px', height: '8px', background: '#0ea5e9', borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ color: '#0c1f32', fontWeight: 600, fontSize: '0.95rem' }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      {highlights?.length > 0 && (
        <section className="reveal-section" style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>What to Expect</h2>
              <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Handpicked experiences designed to immerse you fully.</p>
            </div>
            <div className="exp-grid">
              {highlights.map((h, i) => (
                <div key={i} className="reveal-item exp-highlight">
                  <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{h.emoji}</div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{h.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62 }}>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Ready to Experience {title}?</h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Browse our curated tours or create a custom itinerary tailored to you.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/tours/all" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
              Browse Tours <ArrowRight size={15} />
            </Link>
            <Link to="/create-your-own-tour" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)', color: 'white', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Custom Tour
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ExperiencePage
