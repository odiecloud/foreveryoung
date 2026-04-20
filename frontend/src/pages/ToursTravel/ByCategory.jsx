import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Mountain, Music, Leaf, Anchor, Train, Crown, ArrowRight } from 'lucide-react'
import { useScopedTours } from '../../hooks/useConvex'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CATEGORY_META = [
  { key: 'adventure',   icon: Mountain, title: 'Adventure',    desc: 'Mountain climbing, hiking, wildlife safari',      color: '#0ea5e9', bg: '#e0f2fe', img: '/images/adventure tours 1.jpg' },
  { key: 'cultural',    icon: Music,    title: 'Cultural',     desc: 'Heritage sites, local communities, traditions',   color: '#8b5cf6', bg: '#ede9fe', img: '/images/cultural exchange.jpg' },
  { key: 'agro',        icon: Leaf,     title: 'Agro-tourism', desc: 'Farms, gardens, agricultural experiences',         color: '#22c55e', bg: '#dcfce7', img: '/images/agro tours.jpg' },
  { key: 'cruise',      icon: Anchor,   title: 'Cruises',      desc: 'Lake and ocean cruise experiences',                color: '#0369a1', bg: '#dbeafe', img: '/images/Cruises.jpg' },
  { key: 'rail',        icon: Train,    title: 'Rail',         desc: 'Scenic train journeys across regions',             color: '#d97706', bg: '#fef3c7', img: '/images/Rail Tours.jpg' },
  { key: 'luxury',      icon: Crown,    title: 'Luxury',       desc: 'High-end, exclusive premium experiences',          color: '#ec4899', bg: '#fce7f3', img: '/images/Premium Travel Planning.jpg' },
]

const ByCategory = () => {
  const allTours = useScopedTours('active') ?? []

  const counts = useMemo(() => {
    const result = {}
    CATEGORY_META.forEach(c => { result[c.key] = 0 })
    allTours.forEach(t => {
      const cat = (t.category || '').toLowerCase()
      CATEGORY_META.forEach(c => {
        if (cat.includes(c.key) || cat.includes(c.title.toLowerCase())) {
          result[c.key]++
        }
      })
    })
    return result
  }, [allTours])

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
          <img src="/images/Global Curated Experiences.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: 'white', marginBottom: '16px', fontFamily: FONT }}>Tours by Category</h1>
          <p style={{ fontSize: '1.2rem', color: '#bae6fd', fontWeight: 600, fontFamily: FONT }}>
            Find the perfect tour experience that matches your interests and travel style
          </p>
        </div>
      </section>

      {/* CATEGORIES GRID */}
      <section style={{ padding: '64px 16px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {CATEGORY_META.map(cat => {
              const Icon = cat.icon
              const count = counts[cat.key] || 0
              return (
                <div key={cat.key} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(14,165,233,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.06)' }}>

                  {/* Category image strip */}
                  <div style={{ height: '140px', overflow: 'hidden', position: 'relative', background: cat.bg }}>
                    <img src={cat.img} alt={cat.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} onError={e => e.currentTarget.style.display = 'none'} />
                    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${cat.color}33, transparent)` }} />
                    <div style={{ position: 'absolute', bottom: '12px', left: '16px', width: '40px', height: '40px', borderRadius: '10px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                      <Icon size={22} style={{ color: cat.color }} />
                    </div>
                  </div>

                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{cat.title}</h3>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '12px', flex: 1 }}>{cat.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: cat.color, fontWeight: 700, fontSize: '0.85rem' }}>
                        {count > 0 ? `${count} tour${count !== 1 ? 's' : ''}` : 'Coming soon'}
                      </span>
                      <Link to="/tours" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: cat.color, color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}>
                        Explore <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.06))', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Find Your Perfect Adventure</h2>
          <p style={{ color: '#475569', marginBottom: '28px' }}>Browse all available tours and book your next journey across Africa.</p>
          <Link to="/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 36px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 800, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(14,165,233,0.3)', fontFamily: FONT }}>
            Browse All Tours <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ByCategory
