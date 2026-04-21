import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Users, Globe, ArrowRight, Search } from 'lucide-react'
import { useTours } from '../../hooks/useConvex'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CATEGORIES = [
  { label: 'All Categories', value: '' },
  { label: 'Adventure', value: 'adventure_tours' },
  { label: 'Cultural', value: 'cultural_tours' },
  { label: 'City Breaks', value: 'city_break_tours' },
  { label: 'Agro Tours', value: 'agro_tours' },
  { label: 'Cruises', value: 'cruises_tours' },
  { label: 'Rail Tours', value: 'rail_tours' },
  { label: 'Conferences', value: 'conference_tours' },
  { label: 'Sports', value: 'sports_tours' },
  { label: 'Motorcoach', value: 'motorcoach_tours' },
]

const DURATIONS = [
  { label: 'Any Duration', value: '' },
  { label: '1 – 3 Days', value: '1-3' },
  { label: '4 – 7 Days', value: '4-7' },
  { label: '8 – 14 Days', value: '8-14' },
  { label: '14+ Days', value: '14+' },
]

const PRICES = [
  { label: 'Any Price', value: '' },
  { label: 'Under $500', value: '0-500' },
  { label: '$500 – $1,000', value: '500-1000' },
  { label: '$1,000 – $2,500', value: '1000-2500' },
  { label: '$2,500+', value: '2500+' },
]

const getImageSrc = (url) => {
  if (!url) return null
  if (url.startsWith('data:') || url.startsWith('http') || url.startsWith('/')) return url
  return `data:image/jpeg;base64,${url}`
}

const TourSkeleton = () => (
  <>
    <style>{`@keyframes at-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '26px' }}>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.08)' }}>
          <div style={{ height: '185px', background: 'linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)', backgroundSize: '200% 100%', animation: 'at-shimmer 1.4s infinite' }} />
          <div style={{ padding: '20px 22px 22px' }}>
            <div style={{ height: '16px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '10px' }} />
            <div style={{ height: '11px', background: '#f1f5f9', borderRadius: '4px', width: '65%', marginBottom: '16px' }} />
            <div style={{ height: '11px', background: '#f1f5f9', borderRadius: '4px', width: '45%' }} />
          </div>
        </div>
      ))}
    </div>
  </>
)

const sel = {
  padding: '10px 14px', borderRadius: '10px', fontFamily: FONT,
  fontSize: '0.85rem', fontWeight: 500, color: '#374151',
  border: '1.5px solid #e2e8f0', background: 'white',
  cursor: 'pointer', outline: 'none', minWidth: '150px',
}

const AllTours = () => {
  const toursRaw = useTours('active')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [duration, setDuration] = useState('')
  const [price, setPrice] = useState('')

  const tours = useMemo(() => {
    if (!toursRaw) return []
    return toursRaw.filter(tour => {
      if (search) {
        const q = search.toLowerCase()
        if (
          !tour.name?.toLowerCase().includes(q) &&
          !tour.destination?.toLowerCase().includes(q) &&
          !tour.destinationCountry?.toLowerCase().includes(q) &&
          !tour.description?.toLowerCase().includes(q)
        ) return false
      }
      if (category && tour.category !== category) return false
      if (duration) {
        const d = tour.durationDays || 0
        if (duration === '1-3'  && !(d >= 1  && d <= 3))  return false
        if (duration === '4-7'  && !(d >= 4  && d <= 7))  return false
        if (duration === '8-14' && !(d >= 8  && d <= 14)) return false
        if (duration === '14+' && d <= 14) return false
      }
      if (price) {
        const p = tour.price || 0
        if (price === '0-500'     && !(p >= 0    && p < 500))   return false
        if (price === '500-1000'  && !(p >= 500  && p < 1000))  return false
        if (price === '1000-2500' && !(p >= 1000 && p < 2500))  return false
        if (price === '2500+'     && p < 2500)                   return false
      }
      return true
    })
  }, [toursRaw, search, category, duration, price])

  const isLoading = toursRaw === undefined
  const activeFilters = [search, category, duration, price].filter(Boolean).length

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>

      {/* ── HERO ── */}
      <section style={{
        paddingTop: 'calc(7rem + 48px)', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px',
        backgroundImage: 'url(/images/World%20Landmarks%20%26%20Travel%20Inspiration.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(12,31,50,0.72) 0%,rgba(3,105,161,0.55) 100%)' }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', color: 'rgba(255,255,255,0.9)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '18px' }}>
            Forever Young Tours
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem,5vw,3.8rem)', fontWeight: 900, color: 'white', lineHeight: 0.98, letterSpacing: '-0.03em', marginBottom: '18px', textShadow: '0 4px 20px rgba(0,0,0,0.35)' }}>
            All Tours
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.65, maxWidth: '520px', margin: '0 auto' }}>
            Explore our complete collection of curated travel experiences across the world.
          </p>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <div style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '20px 24px', position: 'sticky', top: '64px', zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>

          {/* Search */}
          <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
            <input
              type="text"
              placeholder="Search tours, destinations…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ ...sel, width: '100%', paddingLeft: '36px', boxSizing: 'border-box' }}
            />
          </div>

          <select value={category} onChange={e => setCategory(e.target.value)} style={sel}>
            {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          <select value={duration} onChange={e => setDuration(e.target.value)} style={sel}>
            {DURATIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
          <select value={price} onChange={e => setPrice(e.target.value)} style={sel}>
            {PRICES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>

          {activeFilters > 0 && (
            <button
              onClick={() => { setSearch(''); setCategory(''); setDuration(''); setPrice('') }}
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '0.82rem', fontWeight: 600, color: '#0369a1', border: '1.5px solid #bae6fd', background: '#f0f9ff', cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: FONT }}
            >
              Clear filters ({activeFilters})
            </button>
          )}
        </div>
      </div>

      {/* ── TOURS GRID ── */}
      <section style={{ padding: '52px 24px 80px', maxWidth: '1240px', margin: '0 auto' }}>

        {/* Result count */}
        {!isLoading && (
          <p style={{ fontSize: '0.88rem', color: '#587089', fontWeight: 600, marginBottom: '28px', fontFamily: FONT }}>
            {tours.length} tour{tours.length !== 1 ? 's' : ''} found
            {activeFilters > 0 ? ' · filters applied' : ''}
          </p>
        )}

        {isLoading ? (
          <TourSkeleton />
        ) : tours.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '26px' }}>
            {tours.map(tour => {
              const imgSrc = getImageSrc(tour.imageUrl)
              return (
                <div
                  key={tour._id}
                  style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 22px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 44px rgba(14,165,233,0.16)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(14,165,233,0.07)' }}
                >
                  {/* Image */}
                  <div style={{ height: '185px', background: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)', position: 'relative', overflow: 'hidden' }}>
                    {imgSrc && (
                      <img src={imgSrc} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                    )}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.35) 0%,transparent 60%)' }} />
                    {tour.category && (
                      <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 10px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                        <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
                      </div>
                    )}
                    {tour.featured && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(245,158,11,0.95)', padding: '3px 10px', borderRadius: '9999px' }}>
                        <span style={{ color: 'white', fontSize: '0.68rem', fontWeight: 700 }}>⭐ Featured</span>
                      </div>
                    )}
                  </div>

                  {/* Card body */}
                  <div style={{ padding: '20px 22px 22px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', marginBottom: '8px', lineHeight: 1.35, fontFamily: FONT }}>{tour.name}</h3>
                    {tour.description && (
                      <p style={{ fontSize: '0.82rem', color: '#587089', lineHeight: 1.58, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: FONT }}>
                        {tour.description}
                      </p>
                    )}
                    <div style={{ display: 'flex', gap: '14px', marginBottom: '16px' }}>
                      {tour.durationDays && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>
                          <Clock size={12} style={{ color: '#0ea5e9' }} />{tour.durationDays} days
                        </span>
                      )}
                      {tour.maxParticipants && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>
                          <Users size={12} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}
                        </span>
                      )}
                      {tour.destinationCountry && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#587089', fontFamily: FONT }}>
                          <Globe size={12} style={{ color: '#0ea5e9' }} />{tour.destinationCountry}
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>${tour.price}</span>
                      <Link
                        to={`/tour/${tour._id}`}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 18px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)', fontFamily: FONT }}
                      >
                        View <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 24px', background: 'white', borderRadius: '20px', border: '2px solid rgba(14,165,233,0.1)' }}>
            <Globe size={52} style={{ color: '#bae6fd', marginBottom: '18px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0c1f32', marginBottom: '10px', fontFamily: FONT }}>No tours found</h3>
            <p style={{ fontSize: '0.9rem', color: '#587089', marginBottom: '20px', fontFamily: FONT }}>
              {activeFilters > 0 ? 'Try adjusting your filters.' : 'No tours are available right now.'}
            </p>
            {activeFilters > 0 && (
              <button
                onClick={() => { setSearch(''); setCategory(''); setDuration(''); setPrice('') }}
                style={{ padding: '10px 24px', borderRadius: '9999px', background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', border: 'none', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', fontFamily: FONT }}
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

export default AllTours