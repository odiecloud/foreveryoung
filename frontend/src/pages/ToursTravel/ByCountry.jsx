import React from 'react'
import { HiGlobe, HiFlag, HiMapPin, HiUsers, HiArrowRight, HiCalendar } from 'react-icons/hi2'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const COUNTRIES = [
  { name: 'Rwanda',     slug: 'rwanda',       img: '/images/Rwanda.jpg',      highlights: 'Gorillas, Volcanoes, Lakes',        path: '/subdomains/africa/rwanda' },
  { name: 'Kenya',      slug: 'kenya',         img: '/images/Kenya.jpg',       highlights: 'Safari, Wildlife, Beaches',          path: '/subdomains/africa/kenya'  },
  { name: 'Tanzania',   slug: 'tanzania',      img: '/images/Tanzania.jpg',    highlights: 'Kilimanjaro, Zanzibar, Safari',      path: '/tours'                    },
  { name: 'Ghana',      slug: 'ghana',         img: '/images/Ghana.jpg',       highlights: 'Culture, History, Heritage',          path: '/tours'                    },
  { name: 'Morocco',    slug: 'morocco',       img: '/images/Morroco.jpg',     highlights: 'Deserts, Mountains, Medinas',         path: '/tours'                    },
  { name: 'South Africa', slug: 'south-africa', img: '/images/Southafrica.jpg', highlights: 'Cape Town, Kruger, Wine Country',   path: '/tours'                    },
]

const ByCountry = () => {
  const allTours = useScopedTours('active') ?? []

  const tourCounts = useMemo(() => {
    const counts = {}
    COUNTRIES.forEach(c => { counts[c.slug] = 0 })
    allTours.forEach(t => {
      const dest = (t.destination || t.destinationCountry || '').toLowerCase()
      COUNTRIES.forEach(c => {
        if (dest.includes(c.slug.replace('-', ' ')) || dest.includes(c.name.toLowerCase())) {
          counts[c.slug]++
        }
      })
    })
    return counts
  }, [allTours])

  return (
    <div style={{ minHeight: '100vh', background: '#fff', fontFamily: FONT }}>
      {/* HERO */}
      <section style={{ paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
          <img src="/images/africa.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: 'white', marginBottom: '16px', fontFamily: FONT }}>Tours by Country</h1>
          <p style={{ fontSize: '1.2rem', color: '#bae6fd', fontWeight: 600, fontFamily: FONT }}>
            Explore dedicated destination experiences with local expertise and authentic insights
          </p>
        </div>
      </section>

      {/* COUNTRIES GRID */}
      <section style={{ padding: '64px 16px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {COUNTRIES.map(country => {
              const count = tourCounts[country.slug] || 0
              return (
                <div key={country.slug} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 16px rgba(14,165,233,0.08)', border: '1px solid #e0f2fe', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.18)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.08)' }}>

                  {/* Country Image */}
                  <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                    <img src={country.img} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => { e.currentTarget.style.display = 'none' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(12,74,110,0.5), transparent)' }} />
                    <div style={{ position: 'absolute', bottom: '12px', left: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} style={{ color: 'white' }} />
                      <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 700 }}>Africa</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', marginBottom: '6px', fontFamily: FONT }}>{country.name}</h3>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '14px', fontFamily: FONT }}>{country.highlights}</p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <span style={{ color: '#0369a1', fontWeight: 700, fontSize: '0.9rem' }}>
                        {count > 0 ? `${count} tour${count !== 1 ? 's' : ''} available` : 'Tours coming soon'}
                      </span>
                    </div>

                    <Link to={country.path}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '11px 16px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', fontFamily: FONT, transition: 'opacity 0.2s', boxSizing: 'border-box' }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                    >
                      Explore {country.name} <ArrowRight size={16} />
                    </Link>
                  </div>
                <div key={idx} className="card p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
                  <IconComponent size={36} style={{ color: '#000000', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0c1f32', marginBottom: '8px' }}>{country.name}</h3>
                  <p style={{ color: '#666', marginBottom: '12px', fontSize: '0.95rem' }}>{country.highlights}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <span style={{ color: '#0369a1', fontWeight: '600', fontSize: '0.9rem' }}>{country.tours} tours available</span>
                  </div>
                  <button 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      width: '100%',
                      padding: '10px 16px', 
                      background: '#0ea5e9', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      cursor: 'pointer', 
                      fontWeight: '600',
                      justifyContent: 'center',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#0369a1'}
                    onMouseLeave={e => e.currentTarget.style.background = '#0ea5e9'}
                  >
                    Explore <HiArrowRight size={16} style={{ color: '#ffffff' }} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(3,105,161,0.06))', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Ready to Explore?</h2>
          <p style={{ color: '#475569', marginBottom: '28px', fontFamily: FONT }}>Select a destination and customize your perfect itinerary today.</p>
          <Link to="/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 36px', borderRadius: '9999px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', fontWeight: 800, fontSize: '1rem', textDecoration: 'none', fontFamily: FONT, boxShadow: '0 4px 20px rgba(14,165,233,0.3)' }}>
            <Calendar size={20} /> View All Tours
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ByCountry
