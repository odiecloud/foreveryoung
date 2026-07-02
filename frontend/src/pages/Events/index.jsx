import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const eventCategories = [
  { title: 'Conferences', slug: 'conferences', emoji: '🎤', desc: 'International business and industry conferences across Africa and globally.', img: '/images/Conferences & Expos.jpg', to: '/events/conferences' },
  { title: 'Expos', slug: 'expos', emoji: '🏭', desc: 'Trade exhibitions connecting African producers with global markets.', img: '/images/Conferences & Expos.jpg', to: '/events/expos' },
  { title: 'Festivals', slug: 'festivals', emoji: '🎭', desc: 'Cultural festivals celebrating Africa\'s rich heritage, music, and traditions.', img: '/images/Cultural Exchanges.jpg', to: '/events/festivals' },
  { title: 'Trade Shows', slug: 'trade-shows', emoji: '🤝', desc: 'Sector-specific trade shows for agriculture, technology, manufacturing, and more.', img: '/images/trade and commerce.jpg', to: '/events/trade-shows' },
  { title: 'Cultural Events', slug: 'cultural-events', emoji: '🎨', desc: 'Art exhibitions, heritage celebrations, and community cultural gatherings.', img: '/images/cultural exchange.jpg', to: '/events/cultural-events' },
  { title: 'Sporting Events', slug: 'sporting-events', emoji: '🏆', desc: 'Major sporting events, marathons, and athletic competitions across the continent.', img: '/images/Sports Tourism.jpg', to: '/events/sporting-events' },
]

const Events = () => (
  <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
    {/* HERO */}
    <section style={{ position: 'relative', height: '65vh', minHeight: '480px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img src="/images/Conferences & Expos.jpg" alt="Events" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.82) 0%, rgba(3,105,161,0.55) 60%, rgba(14,165,233,0.3) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', marginBottom: '20px' }}>
          <Calendar size={12} style={{ color: '#7dd3fc' }} />
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Forever Young Tours · Events</span>
        </div>
        <h1 style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '20px', textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
          Events & Experiences
        </h1>
        <p style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.68, marginBottom: '32px', maxWidth: '560px', margin: '0 auto 32px' }}>
          Conferences, expos, festivals, trade shows, cultural events, and sporting experiences — we connect you to the world's most impactful gatherings.
        </p>
        <a href="#categories" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Browse Events <ArrowRight size={15} />
        </a>
      </div>
    </section>

    {/* CATEGORIES */}
    <section id="categories" style={{ padding: '80px 24px', background: '#ffffff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Event Categories</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>Find Your Event</h2>
          <p style={{ color: '#587089', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>From international trade shows to cultural festivals — we handle all logistics so you can focus on the experience.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {eventCategories.map((cat, i) => (
            <Link key={i} to={cat.to} style={{ textDecoration: 'none', display: 'block', borderRadius: '20px', overflow: 'hidden', background: 'white', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 24px rgba(14,165,233,0.07)', transition: 'all 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 44px rgba(14,165,233,0.18)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(14,165,233,0.07)' }}
            >
              <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                <img src={cat.img} alt={cat.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '2rem' }}>{cat.emoji}</div>
              </div>
              <div style={{ padding: '20px 24px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px' }}>{cat.title}</h3>
                <p style={{ fontSize: '0.875rem', color: '#587089', lineHeight: 1.62, marginBottom: '16px' }}>{cat.desc}</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0369a1', fontWeight: 700, fontSize: '0.82rem', padding: '6px 14px', borderRadius: '9999px', background: '#eff6ff', border: '1.5px solid #bfdbfe' }}>
                  Explore {cat.title} <ArrowRight size={13} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>Host or Attend an Event</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.65 }}>Whether you're organizing or attending, we handle all logistics end-to-end.</p>
        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '13px 30px', borderRadius: '9999px', background: 'white', color: '#0369a1', fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)' }}>
          Get in Touch <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  </div>
)

export default Events
